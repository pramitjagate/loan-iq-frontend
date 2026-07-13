import { useAuth } from '../context/AuthContext';
import { fmt } from '../utils/risk';
export default function Home({ apps, myApps, setPage }) {
  const { user } = useAuth();
  if (user.role === 'applicant') return (
    <div>
      <div className="page-header"><div className="page-title">Welcome, {user.name.split(' ')[0]}</div><div className="page-sub">Applicant Portal</div></div>
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        <div className="stat-card"><div className="stat-label">My Applications</div><div className="stat-value stat-blue">{myApps.length}</div></div>
        <div className="stat-card"><div className="stat-label">Under Review</div><div className="stat-value stat-amber">{myApps.filter(a => a.status === 'Under Review').length}</div></div>
        <div className="stat-card"><div className="stat-label">Approved</div><div className="stat-value stat-green">{myApps.filter(a => a.status === 'Approved').length}</div></div>
      </div>
      <button className="btn btn-primary" onClick={() => setPage('apply')}>+ Start New Application</button>
    </div>
  );
  const total = apps.length, approved = apps.filter(a => a.status === 'Approved').length;
  return (
    <div>
      <div className="page-header"><div className="page-title">Welcome, {user.name.split(' ')[0]}</div><div className="page-sub">Underwriter Portal</div></div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-label">Total</div><div className="stat-value stat-blue">{total}</div></div>
        <div className="stat-card"><div className="stat-label">Pending</div><div className="stat-value stat-amber">{apps.filter(a => a.status === 'Under Review').length}</div></div>
        <div className="stat-card"><div className="stat-label">Approved</div><div className="stat-value stat-green">{approved}</div></div>
        <div className="stat-card"><div className="stat-label">Approval Rate</div><div className="stat-value stat-green">{total ? ((approved/total)*100).toFixed(0) : 0}%</div></div>
      </div>
      <button className="btn btn-primary" onClick={() => setPage('queue')}>Review Queue</button>
    </div>
  );
}
