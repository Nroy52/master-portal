import express from 'express'
import cors from 'cors'
import multer from 'multer'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { v4 as uuid } from 'uuid'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()
app.use(cors())
app.use(express.json())
const upload = multer({ dest: path.join(__dirname, 'storage/uploads') })

const DB = path.join(__dirname, 'db.json')
if (!fs.existsSync(DB)) fs.writeFileSync(DB, JSON.stringify({ files: [], items: [] }, null, 2))
const read = ()=>JSON.parse(fs.readFileSync(DB,'utf-8'))
const write = (d)=>fs.writeFileSync(DB, JSON.stringify(d, null, 2))

app.post('/api/vault/upload', upload.single('file'), (req,res)=>{
  const db=read()
  const id=uuid()
  const f=req.file
  const entry={ id, filename:f.originalname, mimeType:f.mimetype, sizeBytes:f.size, storagePath:f.path, status:'stored', createdAt:new Date().toISOString() }
  db.files.unshift(entry); write(db)
  setTimeout(()=>extract(entry.id), 250)
  res.json({ ok:true, fileId:id })
})
app.get('/api/vault/files', (req,res)=>{ res.json({ files: read().files }) })
app.get('/api/vault/pending', (req,res)=>{ const db=read(); res.json({ items: db.items.filter(x=>x.status==='pending') }) })
app.post('/api/vault/review', (req,res)=>{
  const { itemId, action } = req.body||{}
  const db=read()
  const i=db.items.findIndex(x=>x.id===itemId)
  if(i===-1) return res.status(404).json({ok:false,error:'not found'})
  db.items[i].status = action==='confirm' ? 'confirmed' : 'ignored'
  db.items[i].decidedAt = new Date().toISOString()
  write(db); res.json({ok:true})
})

function extract(fileId){
  const db=read()
  const file=db.files.find(f=>f.id===fileId); if(!file) return
  file.status='extracting'; write(db)
  const topics=['Leadership','Innovation','Health','Wealth','Relationships','Spirituality','Education','Community','Legacy','Global Impact']
  const pick=a=>a[Math.floor(Math.random()*a.length)]
  const make=()=>({ id:uuid(), status:'pending', topic:pick(topics), pillar:'Auto Pillar', metricKey:'auto_metric_'+Math.floor(Math.random()*100), value:Math.round(50+Math.random()*50), collectedAt:new Date().toISOString(), confidence:+(0.6+Math.random()*0.35).toFixed(2), fileId:fileId, createdAt:new Date().toISOString() })
  for(let i=0;i<3+Math.floor(Math.random()*4);i++) db.items.unshift(make())
  file.status='extracted'; file.extractedAt=new Date().toISOString(); write(db)
}

app.listen(4000, ()=>console.log('Vault server running on http://localhost:4000'))