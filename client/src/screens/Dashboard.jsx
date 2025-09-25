import React from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar.jsx';
import SparkBar from '../components/SparkBar.jsx';
import TopicTile from '../components/TopicTile.jsx';
import MacroChart from '../components/MacroChart.jsx';
import { Upload, CheckCircle2, ChevronRight } from 'lucide-react';
import { seedData } from '../lib/data.js';

export default function Dashboard(){
  const [topics] = React.useState(seedData());
  const [context, setContext] = React.useState('Personal');

  // hero + mock data
  const hero = {
    netWorthToday: '£1,482,300',
    target12m: 2000000,
    progressPct: 42,
    note: 'Sleep down 8%; set Health as focus for this week.'
  };
  const objectives = [
    {id:'o1', title:'Ship MVP Dashboard', progress:68, due:addDays(7)},
    {id:'o2', title:'10k Steps Daily (30-day streak)', progress:54, due:addDays(30)},
    {id:'o3', title:'Add Dentally Integration', progress:32, due:addDays(21)},
  ];
  const weakest   = [...topics].sort((a,b)=>a.score-b.score).slice(0,3);
  const strongest = [...topics].sort((a,b)=>b.score-a.score).slice(0,2);
  const series = buildMacroSeries(topics);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <TopBar context={context} setContext={setContext} />
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">

        {/* Context crumb */}
        <div className="text-xs text-slate-500">
          Context: <span className="font-medium">{context}</span>
        </div>

        {/* TOP STRIP — three hero cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Net worth */}
          <div className="card">
            <div className="card-header">
              <div className="card-sub">Net Worth Today</div>
              <div className="card-title text-2xl">{hero.netWorthToday}</div>
            </div>
            <div className="card-body">
              <SparkBar/>
              <div className="text-xs text-slate-500 mt-1">
                vs last week: <span className="text-emerald-600 font-medium">+2.1%</span>
              </div>
            </div>
          </div>

          {/* 12m target */}
          <div className="card">
            <div className="card-header">
              <div className="card-sub">12-month Target</div>
              <div className="card-title text-2xl">
                £{Intl.NumberFormat().format(hero.target12m)}
              </div>
            </div>
            <div className="card-body">
              <div className="progress"><span style={{width:`${hero.progressPct}%`}}/></div>
              <div className="text-xs text-slate-500 mt-2">Progress: {hero.progressPct}%</div>
            </div>
          </div>

          {/* AI note */}
          <div className="card">
            <div className="card-header">
              <div className="card-sub">AI Note of the Day</div>
              <div className="card-title text-base font-normal leading-snug">
                {hero.note}
              </div>
            </div>
            <div className="card-body flex items-center gap-2">
              <span className="badge">Focus: Health</span>
              <Link to="/vault" className="btn btn-outline ml-auto">Open Vault</Link>
            </div>
          </div>
        </div>

        {/* OBJECTIVES + NEXT ACTIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Objectives (2/3) */}
          <div className="card lg:col-span-2">
            <div className="card-header">
              <div className="card-title text-lg">Top Objectives</div>
              <div className="card-sub">3–5 priority objectives with progress</div>
            </div>
            <div className="card-body grid sm:grid-cols-3 gap-3">
              {objectives.map(o => <ObjectiveCard key={o.id} obj={o} />)}
            </div>
          </div>

          {/* Next actions (1/3) */}
          <div className="card">
            <div className="card-header">
              <div className="card-title text-lg">Next Actions</div>
              <div className="card-sub">Quick wins to move your goals</div>
            </div>
            <div className="card-body space-y-3">
              {[
                'Schedule KPI review',
                'Upload September finance CSV',
                'Plan 3 cardio sessions'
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

        {/* CORE TOPICS — full width row (like v2) */}
        <div className="card">
          <div className="flex items-end justify-between mb-2 px-4 pt-4">
            <div>
              <h2 className="text-lg font-semibold">Core Topics</h2>
              <p className="text-xs text-slate-500">10 tiles • click to open each Topic</p>
            </div>
            <button className="btn btn-outline text-sm">
              <Upload className="w-4 h-4"/> Import CSV
            </button>
          </div>
          <div className="card-body grid grid-cols-2 md:grid-cols-5 gap-3">
            {topics.map(t => <TopicTile key={t.id} topic={t} />)}
          </div>
        </div>

        {/* NEW ROW — v2-style layout: Alerts (wide) + Spotlight (narrow) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Priority Alerts (span 2 columns) */}
          <div className="card lg:col-span-2">
            <div className="card-header">
              <div className="card-title text-lg">Priority Alerts</div>
              <div className="card-sub">Due dates and warnings</div>
            </div>
            <div className="card-body space-y-2">
              {[
                {text:'Re-consent Trading 212 API', due:addDays(2), level:'warn'},
                {text:'Milestone: Launch MVP Dashboard', due:addDays(5), level:'info'},
                {text:'Sleep score trending down (-8%)', level:'info'}
              ].map((a,idx)=>(
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg border bg-white">
                  <span className={`w-2 h-2 rounded-full ${a.level==='warn'?'bg-amber-500':'bg-slate-400'}`}/>
                  <div className="text-sm">{a.text}</div>
                  {a.due &&
                    <div className="text-xs text-slate-500 ml-auto">
                      Due {new Date(a.due).toLocaleDateString()}
                    </div>
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Pillar Spotlight (single column) */}
          <div className="card">
            <div className="card-header">
              <div className="card-title text-lg">Pillar Spotlight</div>
              <div className="card-sub">Weakest 3 · Strongest 2</div>
            </div>
            <div className="card-body space-y-3">
              <div className="text-xs uppercase text-slate-500">Weakest</div>
              <div className="space-y-2">
                {weakest.map(w => <MiniBar key={w.id} label={w.name} value={w.score} />)}
              </div>
              <div className="text-xs uppercase text-slate-500 pt-2">Strongest</div>
              <div className="space-y-2">
                {strongest.map(s => <MiniBar key={s.id} label={s.name} value={s.score} />)}
              </div>
            </div>
          </div>
        </div>

        {/* Trend (stays full width) */}
        <div className="card">
          <div className="card-header">
            <div className="card-title text-lg">Topic Scores – Weekly Trend (mock)</div>
            <div className="card-sub">Against target line 85</div>
          </div>
          <div className="card-body"><MacroChart series={series}/></div>
        </div>

        {/* Shortcuts */}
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

/* ========== small UI helpers ========== */
function addDays(n){ const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString(); }

function ObjectiveCard({ obj }){
  const duePretty=new Date(obj.due).toLocaleDateString();
  return (
    <div className="card border-dashed">
      <div className="card-header">
        <div className="text-sm font-medium leading-snug">{obj.title}</div>
        <div className="card-sub">Due {duePretty}</div>
      </div>
      <div className="card-body">
        <div className="progress"><span style={{width:`${obj.progress}%`}}/></div>
        <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
          <span>{obj.progress}%</span>
          <a className="btn btn-outline">Open</a>
        </div>
      </div>
    </div>
  );
}

function MiniBar({ label, value }){
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="truncate max-w-[10rem]">{label}</span>
        <span className="text-slate-500 text-xs">{value}</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-2 bg-slate-900" style={{ width: `${value}%` }}/>
      </div>
    </div>
  );
}

function buildMacroSeries(topics){
  const labels=Array.from({length:12}).map((_,i)=>`W${i+1}`);
  return labels.map(l=>{
    const row={label:l};
    topics.slice(0,4).forEach(t=>{
      row[t.name]=Math.max(50,Math.min(95,t.score+(Math.random()*6-3)));
    });
    return row;
  });
}

