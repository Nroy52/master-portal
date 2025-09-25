// client/src/screens/TopicPage.jsx
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import TopBar from '../components/TopBar.jsx';
import { seedData } from '../lib/data.js';
import {
  ResponsiveContainer,
  BarChart, Bar,
  LineChart, Line,
  CartesianGrid, XAxis, YAxis, Tooltip, ReferenceLine,
} from 'recharts';
import { CheckCircle2, Upload, ChevronRight } from 'lucide-react';

const RANGES = [
  { key: '1M',  weeks: 4,  label: '1M' },
  { key: '3M',  weeks: 12, label: '3M' },
  { key: '6M',  weeks: 26, label: '6M' },
  { key: '1Y',  weeks: 52, label: '1Y' },
];

export default function TopicPage(){
  const { topicId } = useParams();
  const [context, setContext] = React.useState('Personal');
  const [topics] = React.useState(seedData());
  const [range, setRange] = React.useState('3M'); // default

  const topic = topics.find(t => t.id === topicId) || topics[0];

  // ----- mock objectives / actions just for this Topic -----
  const objectives = [
    { id:'o1', title:`Improve ${topic.name} Score to 85`, progress: 48, due: addDays(21) },
    { id:'o2', title:`Run 3 Pillar Experiments`,       progress: 22, due: addDays(28) },
    { id:'o3', title:`Review ${topic.name} KPIs`,       progress: 71, due: addDays(7)  },
  ];

  // decorate pillars like tiles
  const pillars = topic.pillars.map((p, i) => ({
    ...p,
    trend: Math.round((Math.random() * 10) - 5),
    updatedAt: new Date().toISOString(),
    label: `P${i+1}`,
  }));

  // spotlight (weakest 3 / strongest 2 among this topic’s 10 pillars)
  const weakest   = [...pillars].sort((a,b)=>a.score-b.score).slice(0,3);
  const strongest = [...pillars].sort((a,b)=>b.score-a.score).slice(0,2);

  // charts
  const contextBars = pillars.map(p => ({ label: p.label, score: p.score }));
  const weeklyTrend = buildTrendSeries(topic.score, range);

  // alerts (topic-specific mock)
  const alerts = [
    { text:`${topic.name}: Pillar ${weakest[0]?.label} dropped >5%`, level:'warn', due: addDays(2) },
    { text:`${topic.name}: KPI review due`, level:'info', due: addDays(5) },
    { text:`${topic.name}: Data freshness low on 2 metrics`, level:'info' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <TopBar context={context} setContext={setContext} />
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">

        {/* Breadcrumb + header */}
        <div className="text-sm">
          <Link to="/" className="text-slate-500 hover:underline">← Back</Link>
        </div>
        <div className="flex items-end justify-between">
          <h1 className="text-2xl font-semibold">{topic.name} — Overview</h1>
          <div className="text-xs text-slate-500">Work inside this topic</div>
        </div>

        {/* === Top Objectives + Next Actions === */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="card lg:col-span-2">
            <div className="card-header">
              <div className="card-title text-lg">Top Objectives</div>
              <div className="card-sub">3–5 priority objectives with progress (Topic: {topic.name})</div>
            </div>
            <div className="card-body grid sm:grid-cols-3 gap-3">
              {objectives.map(o => <ObjectiveCard key={o.id} obj={o} />)}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title text-lg">Next Actions</div>
              <div className="card-sub">Quick wins to move this topic</div>
            </div>
            <div className="card-body space-y-3">
              {[
                `Confirm latest ${topic.name} KPIs`,
                `Upload CSV for ${topic.name}`,
                `Schedule 30-min review`,
              ].map((t,i)=>(
                <div key={i} className="flex items-center gap-2">
                  <button className="btn btn-outline rounded-full">
                    <CheckCircle2 className="w-4 h-4"/>
                  </button>
                  <div className="text-sm">{t}</div>
                  <button className="btn btn-ghost ml-auto">Snooze</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* === Context Bars + Weekly Trend (with time filter) === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card">
            <div className="card-header">
              <div className="card-title text-lg">Context — Pillar Scores</div>
              <div className="card-sub">Bar per pillar (current score)</div>
            </div>
            <div className="card-body">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contextBars} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <ReferenceLine y={85} strokeDasharray="4 4" />
                    <Bar dataKey="score" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header flex items-center justify-between">
              <div>
                <div className="card-title text-lg">Topic Trend</div>
                <div className="card-sub">Score over selected period • target line 85</div>
              </div>
              <Segmented
                value={range}
                onChange={setRange}
                options={RANGES.map(r => r.key)}
              />
            </div>
            <div className="card-body">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyTrend} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <ReferenceLine y={85} strokeDasharray="4 4" />
                    <Line type="monotone" dataKey="score" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* === Pillar tiles === */}
        <div className="card">
          <div className="flex items-end justify-between mb-2 px-4 pt-4">
            <div>
              <h2 className="text-lg font-semibold">{topic.name} — Pillars</h2>
              <p className="text-xs text-slate-500">10 tiles • click to open each Pillar</p>
            </div>
            <button className="btn btn-outline text-sm"><Upload className="w-4 h-4"/> Import CSV</button>
          </div>
          <div className="card-body grid grid-cols-2 md:grid-cols-5 gap-3">
            {pillars.map(p => <PillarTile key={p.id} topicId={topic.id} pillar={p} />)}
          </div>
        </div>

        {/* === Priority Alerts + Pillar Spotlight === */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="card lg:col-span-2">
            <div className="card-header">
              <div className="card-title text-lg">Priority Alerts</div>
              <div className="card-sub">Due dates and warnings</div>
            </div>
            <div className="card-body space-y-2">
              {alerts.map((a,idx)=>(
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg border bg-white">
                  <span className={`w-2 h-2 rounded-full ${a.level==='warn'?'bg-amber-500':'bg-slate-400'}`} />
                  <div className="text-sm">{a.text}</div>
                  {a.due && <div className="text-xs text-slate-500 ml-auto">Due {new Date(a.due).toLocaleDateString()}</div>}
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title text-lg">Pillar Spotlight</div>
              <div className="card-sub">Weakest 3 · Strongest 2</div>
            </div>
            <div className="card-body space-y-3">
              <div className="text-xs uppercase text-slate-500">Weakest</div>
              <div className="space-y-2">{weakest.map(w => <MiniBar key={w.id} label={`${w.label} — ${w.name}`} value={w.score} />)}</div>
              <div className="text-xs uppercase text-slate-500 pt-2">Strongest</div>
              <div className="space-y-2">{strongest.map(s => <MiniBar key={s.id} label={`${s.label} — ${s.name}`} value={s.score} />)}</div>
            </div>
          </div>
        </div>

        {/* Optional: shortcuts */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {['Add Objective','Record KPI','Import CSV','Create Report','Open Contacts'].map(label=>(
            <div key={label} className="card group hover:shadow transition-shadow">
              <div className="card-body p-4 flex items-center justify-between">
                <div className="text-sm font-medium">{label}</div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600"/>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* ---------- Small components ---------- */
function ObjectiveCard({ obj }){
  const duePretty = new Date(obj.due).toLocaleDateString();
  return (
    <div className="card border-dashed">
      <div className="card-header">
        <div className="text-sm font-medium leading-snug">{obj.title}</div>
        <div className="card-sub">Due {duePretty}</div>
      </div>
      <div className="card-body">
        <div className="progress"><span style={{ width: `${obj.progress}%` }} /></div>
        <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
          <span>{obj.progress}%</span>
          <a className="btn btn-outline">Open</a>
        </div>
      </div>
    </div>
  );
}

function PillarTile({ topicId, pillar }) {
  const { id, name, score, trend, updatedAt } = pillar;
  const rag = score < 70 ? 'bg-red-500' : (score < 85 ? 'bg-amber-500' : 'bg-green-500');
  const up = trend >= 0;

  return (
    <a href={`/pillar/${topicId}/${id}`} className="card hover:shadow-sm transition-all block" title={name}>
      <div className="card-body p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`inline-block w-2 h-2 rounded-full ${rag}`} />
            <div className="text-sm font-medium truncate max-w-[10rem]">{name}</div>
          </div>
          <span className={`inline-flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded-md border
            ${up ? 'text-emerald-600 border-emerald-200' : 'text-rose-600 border-rose-200'}`}>
            {up ? '↗' : '↘'} {(trend > 0 ? '+' : '') + trend}%
          </span>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-semibold leading-none">{score}</div>
          <div className="text-xs text-slate-500">Updated {new Date(updatedAt).toLocaleTimeString()}</div>
        </div>
      </div>
    </a>
  );
}

function MiniBar({ label, value }){
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="truncate max-w-[17rem]">{label}</span>
        <span className="text-slate-500 text-xs">{value}</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-2 bg-slate-900" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */
function addDays(n){ const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString(); }
function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }

/* Segmented control */
function Segmented({ value, onChange, options }){
  return (
    <div className="inline-flex p-1 rounded-xl border bg-white">
      {options.map(opt => {
        const active = value === opt;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`px-3 py-1 rounded-lg text-sm ${active ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* Generate trend points based on selected range */
function buildTrendSeries(centerScore, rangeKey){
  const weeks = (RANGES.find(r => r.key === rangeKey) || RANGES[1]).weeks;
  const rows = [];
  let current = centerScore;
  for (let i=1; i<=weeks; i++){
    // random walk within bounds
    current = clamp(current + (Math.random()*4 - 2), 55, 95);
    rows.push({ label: `W${i}`, score: Math.round(current) });
  }
  return rows;
}
