import { useAuth } from '../context/AuthContext';
export default function Sidebar({ page, setPage }) {
  const { user, logout } = useAuth();
  const nav = user?.role === 'applicant'
    ? [{id:'home',icon:'Home',label:'Home'},{id:'apply',icon:'Apply',label:'Apply Now'},{id:'myapps',icon:'Apps',label:'My Applications'}]
    : [{id:'home',icon:'Dash',label:'Dashboard'},{id:'queue',icon:'Queue',label:'Application Queue'},{id:'analytics',icon:'Chart',label:'Analytics'}];
  return (
    <div className="sidebar">
      <div className="sidebar-logo"><div className="logo-mark">LoanIQ</div><div className="logo-sub">Origination Portal</div></div>
      <div className="sidebar-nav">
        <div className="nav-label">Navigation</div>
        {nav.map(item => (
          <button key={item.id} className={'nav-item' + (page === item.id ? ' active' : '')} onClick={() => setPage(item.id)}>
            <span className="nav-icon">{item.icon}</span>{item.label}
          </button>
        ))}
      </div>
      <div className="sidebar-user">
        <div className="user-chip">
          <div className="user-avatar">{user?.name[0]}</div>
          <div><div className="user-name">{user?.name}</div><div className="user-role">{user?.role}</div></div>
        </div>
        <button className="logout-btn" onClick={logout}>Sign out</button>
      </div>
    </div>
  );
}
