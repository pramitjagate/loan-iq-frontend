import { StatusBadge, RiskBadge } from '../components/Badges';
import { fmt, fmtDate } from '../utils/risk';
export default function MyApplications({ apps }) {
  if (!apps.length) return (
    <div><div className="page-header"><div className="page-title">My Applications</div></div>
    <div className="empty"><div className="empty-icon">No apps yet</div><div>Submit your first loan application.</div></div></div>
  );
  return (
    <div>
      <div className="page-header"><div className="page-title">My Applications</div><div className="page-sub">{apps.length} submitted</div></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {apps.map(app => (
          <div key={app.id} className="card">
            <div className="flex justify-between items-center mb-4">
              <div><div style={{ fontWeight: 600, fontSize: 16 }}>{app.loanPurpose} Loan</div><div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>Applied {fmtDate(app.appliedAt)}</div></div>
              <div className="flex gap-2 items-center"><RiskBadge tier={app.riskTier} /><StatusBadge status={app.status} /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
              {[['Amount',fmt(app.loanAmount)],['Annual Income',fmt(app.annualIncome)],['DTI',app.dti+'%'],['Risk Score',''+app.riskScore]].map(([l,v]) => (
                <div key={l}><div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 4 }}>{l}</div><div className="font-mono" style={{ fontSize: 15, fontWeight: 500 }}>{v}</div></div>
              ))}
            </div>
            <div className="divider"/>
            <div className="status-track">
              {['Submitted','Under Review','Decision'].map((s,i) => {
                const ci = app.status === 'Under Review' ? 1 : (app.status === 'Approved' || app.status === 'Rejected') ? 2 : 0;
                return <div className="status-step" key={s}><div className="status-step-dot" style={{ background: i<=ci?'var(--accent)':'var(--surface-3)', color: i<=ci?'white':'var(--text-dim)' }}>{i<=ci?'v':i+1}</div><div className="status-step-label">{s}</div></div>;
              })}
            </div>
            {app.notes && <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--surface-3)', borderRadius: 8, fontSize: 13, color: 'var(--text-muted)' }}>Note: {app.notes}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
