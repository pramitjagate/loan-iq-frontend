import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { fmt, riskColor } from '../utils/risk';
const TT = { contentStyle: { background: 'var(--surface-3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' } };
export default function Analytics({ apps, serverData }) {
  const total = apps.length;
  const approved = apps.filter(a => a.status === 'Approved').length;
  const pending = apps.filter(a => a.status === 'Under Review').length;
  const volume = apps.filter(a => a.status === 'Approved').reduce((s,a) => s+a.loanAmount, 0);
  const rate = total ? ((approved/total)*100).toFixed(1) : 0;
  const riskData = [
    { name:'Low', value: apps.filter(a=>a.riskTier==='Low').length, color:'var(--green)' },
    { name:'Medium', value: apps.filter(a=>a.riskTier==='Medium').length, color:'var(--amber)' },
    { name:'High', value: apps.filter(a=>a.riskTier==='High').length, color:'var(--red)' },
  ];
  const weekly = serverData?.weeklyVolume || [0,1,2,3].map(w => ({
    week: 'W'+(4-w),
    count: apps.filter(a => { const d=new Date(a.appliedAt),s=new Date(Date.now()-(w+1)*7*864e5),e=new Date(Date.now()-w*7*864e5); return d>=s&&d<e; }).length,
  })).reverse();
  const purposeData = ['Home Improvement','Debt Consolidation','Business','Education','Vehicle','Medical']
    .map(p => ({ name: p.split(' ')[0], count: apps.filter(a=>a.loanPurpose===p).length })).filter(d=>d.count>0);
  return (
    <div>
      <div className="page-header"><div className="page-title">Analytics</div><div className="page-sub">Portfolio overview - {total} applications</div></div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-label">Total</div><div className="stat-value stat-blue">{total}</div></div>
        <div className="stat-card"><div className="stat-label">Approval Rate</div><div className="stat-value stat-green">{rate}%</div><div className="stat-sub">{approved} approved</div></div>
        <div className="stat-card"><div className="stat-label">Pending</div><div className="stat-value stat-amber">{pending}</div></div>
        <div className="stat-card"><div className="stat-label">Approved Volume</div><div className="stat-value stat-green" style={{fontSize:20}}>{fmt(volume)}</div></div>
      </div>
      <div className="charts-grid">
        <div className="card">
          <div className="card-title">Weekly Volume</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekly}><XAxis dataKey="week" tick={{fill:'var(--text-dim)',fontSize:12}}/><YAxis tick={{fill:'var(--text-dim)',fontSize:12}}/><Tooltip {...TT}/><Bar dataKey="count" fill="var(--accent)" radius={[4,4,0,0]}/></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Risk Distribution</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart><Pie data={riskData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({name,value})=>name+': '+value} labelLine={false}>{riskData.map((d,i)=><Cell key={i} fill={d.color}/>)}</Pie><Tooltip {...TT}/></PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{gridColumn:'1/-1'}}>
          <div className="card-title">Applications by Purpose</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={purposeData} layout="vertical"><XAxis type="number" tick={{fill:'var(--text-dim)',fontSize:12}}/><YAxis dataKey="name" type="category" tick={{fill:'var(--text-dim)',fontSize:12}} width={80}/><Tooltip {...TT}/><Bar dataKey="count" fill="var(--accent)" radius={[0,4,4,0]}/></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
