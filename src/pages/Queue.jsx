import { useState } from 'react';
import { StatusBadge, RiskBadge, RiskCircle } from '../components/Badges';
import { fmt, fmtDate, riskColor } from '../utils/risk';

function AppModal({ app, onClose, onSave }) {
  const [status, setStatus] = useState(app.status);
  const [notes, setNotes] = useState(app.notes || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const save = async () => {
    setSaving(true); setError('');
    try { await onSave(app.id, status, notes); onClose(); }
    catch (err) { setError(err.message || 'Save failed'); setSaving(false); }
  };
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>X</button>
        <div className="flex justify-between items-center" style={{marginBottom:4}}>
          <div style={{fontSize:20,fontWeight:700}}>{app.applicantName}</div>
          <StatusBadge status={app.status}/>
        </div>
        <div style={{color:'var(--text-dim)',fontSize:13,marginBottom:20}}>Applied {fmtDate(app.appliedAt)} - {app.loanPurpose}</div>
        <div style={{display:'flex',gap:20,alignItems:'center',padding:16,background:'var(--surface-3)',borderRadius:12,marginBottom:20,border:'1px solid '+riskColor(app.riskTier)+'30'}}>
          <RiskCircle score={app.riskScore} tier={app.riskTier}/>
          <div>
            <div style={{marginBottom:6}}><RiskBadge tier={app.riskTier}/></div>
            <div style={{fontSize:13,color:'var(--text-muted)'}}>DTI: <strong>{app.dti}%</strong>{app.dti > 40 ? <span style={{color:'var(--red)',fontSize:11}}> High</span> : ''}</div>
            <div style={{fontSize:13,color:'var(--text-muted)'}}>LTI: <strong>{app.lti}x</strong></div>
          </div>
        </div>
        <div className="detail-grid">
          {[['Loan Amount',fmt(app.loanAmount)],['Annual Income',fmt(app.annualIncome)],['Monthly Debt',fmt(app.monthlyDebt)],['Credit Score',app.creditScore],['Employment',app.employmentStatus],['Purpose',app.loanPurpose]].map(([l,v]) => (
            <div className="detail-item" key={l}><label>{l}</label><span>{v}</span></div>
          ))}
        </div>
        <div className="divider"/>
        <div className="section-title">Decision</div>
        <div className="flex gap-2 mb-4">
          {['Under Review','Approved','Rejected'].map(s => (
            <button key={s} className={'btn btn-sm ' + (status===s ? (s==='Approved'?'btn-success':s==='Rejected'?'btn-danger':'btn-primary') : 'btn-outline')} onClick={() => setStatus(s)}>{s}</button>
          ))}
        </div>
        <div className="field"><label>Notes</label><textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add decision rationale..."/></div>
        {error && <div className="alert alert-error" style={{marginTop:8}}>{error}</div>}
        <div className="flex justify-between items-center" style={{marginTop:16}}>
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save Decision'}</button>
        </div>
      </div>
    </div>
  );
}

export default function Queue({ apps, onSave }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const filtered = filter==='all' ? apps : filter==='risk-high' ? apps.filter(a=>a.riskTier==='High') : apps.filter(a=>a.status===filter);
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Application Queue</div>
        <div className="page-sub">{apps.filter(a=>a.status==='Under Review').length} pending review</div>
      </div>
      <div className="flex gap-2 mb-4">
        {[['all','All'],['Under Review','Pending'],['Approved','Approved'],['Rejected','Rejected'],['risk-high','High Risk']].map(([v,l]) => (
          <button key={v} className={'btn btn-sm ' + (filter===v?'btn-primary':'btn-outline')} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Applicant</th><th>Amount</th><th>Purpose</th><th>Risk</th><th>DTI</th><th>Status</th><th>Applied</th></tr></thead>
          <tbody>
            {filtered.map(app => (
              <tr key={app.id} className="clickable" onClick={() => setSelected(app)}>
                <td><strong>{app.applicantName}</strong></td>
                <td className="font-mono">{fmt(app.loanAmount)}</td>
                <td>{app.loanPurpose}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="risk-bar-wrap"><div className="risk-bar" style={{width:app.riskScore+'%',background:riskColor(app.riskTier)}}/></div>
                    <span className="font-mono" style={{fontSize:12}}>{app.riskScore}</span>
                    <RiskBadge tier={app.riskTier}/>
                  </div>
                </td>
                <td className="font-mono" style={{color:app.dti>40?'var(--red)':'var(--text)'}}>{app.dti}%</td>
                <td><StatusBadge status={app.status}/></td>
                <td style={{color:'var(--text-dim)'}}>{fmtDate(app.appliedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && <AppModal app={selected} onClose={() => setSelected(null)} onSave={onSave}/>}
    </div>
  );
}
