import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { calcRisk, riskColor, fmt } from '../utils/risk';
import { RiskBadge, RiskCircle, StatusBadge } from '../components/Badges';
import { applicationsAPI } from '../utils/api';

const PURPOSES = ['Home Improvement','Debt Consolidation','Business','Education','Vehicle','Medical','Other'];
const EMPLOYMENT = ['Full-time','Part-time','Self-employed','Contract','Unemployed'];
const CREDIT_SCORES = ['Excellent (750+)','Good (700-749)','Fair (650-699)','Poor (below 650)'];
const STEPS = ['Personal','Loan','Financial','Review','Done'];

export default function ApplicationForm({ onSuccess }) {
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ applicantName: user.name, loanAmount:'', loanPurpose:'', annualIncome:'', employmentStatus:'', monthlyDebt:'', creditScore:'' });
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const set = (k,v) => setForm(p => ({...p,[k]:v}));
  const risk = form.loanAmount && form.annualIncome && form.monthlyDebt && form.creditScore
    ? calcRisk(+form.loanAmount,+form.annualIncome,+form.monthlyDebt,form.creditScore) : null;
  const submit = async () => {
    setSubmitting(true); setError('');
    try { const app = await applicationsAPI.submit(form); setResult(app); setStep(4); onSuccess(app); }
    catch (err) { setError(err.message || 'Submission failed'); }
    finally { setSubmitting(false); }
  };
  return (
    <div>
      <div className="page-header"><div className="page-title">New Loan Application</div><div className="page-sub">Complete all steps to submit</div></div>
      <div className="step-indicator">
        {STEPS.map((s,i) => (
          <span key={i} style={{display:'contents'}}>
            <div className={'step-dot ' + (i<step?'done':i===step?'active':'future')}>{i<step?'done':i+1}</div>
            {i<STEPS.length-1 && <div className={'step-line'+(i<step?' done':'')}/>}
          </span>
        ))}
      </div>
      <div className="form-card">
        {step===0 && <>
          <div className="section-title">Personal Information</div>
          <div className="field"><label>Full Name</label><input value={form.applicantName} onChange={e=>set('applicantName',e.target.value)} placeholder="Your full name"/></div>
          <div className="form-nav"><div/><button className="btn btn-primary" onClick={()=>setStep(1)} disabled={!form.applicantName}>Continue</button></div>
        </>}
        {step===1 && <>
          <div className="section-title">Loan Details</div>
          <div className="form-grid">
            <div className="field"><label>Loan Amount ($)</label><input type="number" value={form.loanAmount} onChange={e=>set('loanAmount',e.target.value)} placeholder="25000"/></div>
            <div className="field"><label>Purpose</label><select value={form.loanPurpose} onChange={e=>set('loanPurpose',e.target.value)}><option value="">Select</option>{PURPOSES.map(p=><option key={p}>{p}</option>)}</select></div>
          </div>
          <div className="form-nav"><button className="btn btn-outline" onClick={()=>setStep(0)}>Back</button><button className="btn btn-primary" onClick={()=>setStep(2)} disabled={!form.loanAmount||!form.loanPurpose}>Continue</button></div>
        </>}
        {step===2 && <>
          <div className="section-title">Financial Information</div>
          <div className="form-grid">
            <div className="field"><label>Annual Income ($)</label><input type="number" value={form.annualIncome} onChange={e=>set('annualIncome',e.target.value)} placeholder="60000"/></div>
            <div className="field"><label>Employment</label><select value={form.employmentStatus} onChange={e=>set('employmentStatus',e.target.value)}><option value="">Select</option>{EMPLOYMENT.map(s=><option key={s}>{s}</option>)}</select></div>
            <div className="field"><label>Monthly Debt ($)</label><input type="number" value={form.monthlyDebt} onChange={e=>set('monthlyDebt',e.target.value)} placeholder="500"/></div>
            <div className="field"><label>Credit Score</label><select value={form.creditScore} onChange={e=>set('creditScore',e.target.value)}><option value="">Select</option>{CREDIT_SCORES.map(s=><option key={s}>{s}</option>)}</select></div>
          </div>
          {risk && <div style={{marginTop:16,padding:'14px 16px',background:'var(--surface-3)',borderRadius:10,border:'1px solid '+riskColor(risk.tier)+'40'}}>
            <div style={{fontSize:12,color:'var(--text-dim)',marginBottom:8}}>LIVE RISK PREVIEW</div>
            <div className="flex gap-3 items-center"><RiskCircle score={risk.score} tier={risk.tier}/><div><div style={{marginBottom:4}}><RiskBadge tier={risk.tier}/></div><div style={{fontSize:12,color:'var(--text-muted)'}}>DTI: <strong>{risk.dti}%</strong> LTI: <strong>{risk.lti}x</strong></div></div></div>
          </div>}
          <div className="form-nav"><button className="btn btn-outline" onClick={()=>setStep(1)}>Back</button><button className="btn btn-primary" onClick={()=>setStep(3)} disabled={!form.annualIncome||!form.monthlyDebt||!form.creditScore||!form.employmentStatus}>Continue</button></div>
        </>}
        {step===3 && <>
          <div className="section-title">Review and Submit</div>
          <div className="detail-grid">
            {[['Applicant',form.applicantName],['Loan Amount',fmt(form.loanAmount)],['Purpose',form.loanPurpose],['Annual Income',fmt(form.annualIncome)],['Employment',form.employmentStatus],['Monthly Debt',fmt(form.monthlyDebt)],['Credit Score',form.creditScore]].map(([l,v])=><div className="detail-item" key={l}><label>{l}</label><span>{v}</span></div>)}
          </div>
          {risk && <div style={{padding:14,background:'var(--surface-3)',borderRadius:10,marginTop:8}}><div className="flex gap-3 items-center"><RiskCircle score={risk.score} tier={risk.tier}/><div><RiskBadge tier={risk.tier}/><div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>DTI: <strong>{risk.dti}%</strong> LTI: <strong>{risk.lti}x</strong></div></div></div></div>}
          {error && <div className="alert alert-error" style={{marginTop:12}}>{error}</div>}
          <div className="form-nav"><button className="btn btn-outline" onClick={()=>setStep(2)}>Back</button><button className="btn btn-success" onClick={submit} disabled={submitting}>{submitting?'Submitting...':'Submit Application'}</button></div>
        </>}
        {step===4 && result && <div style={{textAlign:'center',padding:'20px 0'}}>
          <div style={{fontSize:48,marginBottom:12}}>Success!</div>
          <div style={{fontSize:20,fontWeight:700,marginBottom:6}}>Application Submitted!</div>
          <div style={{color:'var(--text-muted)',fontSize:14,marginBottom:20}}>ID: <span className="font-mono" style={{color:'var(--accent-bright)'}}>#{result.id}</span></div>
          <StatusBadge status={result.status}/>
          <div className="divider"/>
          <div style={{fontSize:13,color:'var(--text-muted)'}}>Track status in My Applications</div>
        </div>}
      </div>
    </div>
  );
}
