import { useAuth } from "../context/AuthContext";

const iconMap = {
  Home: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 11.5L12 4l9 7.5v8a1 1 0 0 1-1 1h-5v-5H9v5H4a1 1 0 0 1-1-1v-8Z" />
    </svg>
  ),
  Apply: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h9l7 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path d="M13 4v7h7" />
      <path d="M8 13h8M8 17h6" />
    </svg>
  ),
  Apps: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
    </svg>
  ),
  Dash: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 12l3-3" />
      <path d="M12 12v5" />
      <path d="M12 12H8" />
    </svg>
  ),
  Queue: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 6h14" />
      <path d="M5 12h14" />
      <path d="M5 18h10" />
      <path d="M4 6l2 2-2 2" />
      <path d="M4 12l2 2-2 2" />
      <path d="M4 18l2 2-2 2" />
    </svg>
  ),
  Chart: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20h16" />
      <path d="M8 16v-6" />
      <path d="M12 16V9" />
      <path d="M16 16v-3" />
    </svg>
  ),
};

export default function Sidebar({ page, setPage }) {
  const { user, logout } = useAuth();
  const nav =
    user?.role === "applicant"
      ? [
          { id: "home", icon: "Home", label: "Home" },
          { id: "apply", icon: "Apply", label: "Apply Now" },
          { id: "myapps", icon: "Apps", label: "My Applications" },
        ]
      : [
          { id: "home", icon: "Dash", label: "Dashboard" },
          { id: "queue", icon: "Queue", label: "Application Queue" },
          { id: "analytics", icon: "Chart", label: "Analytics" },
        ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">LoanIQ</div>
        <div className="logo-sub">Origination Portal</div>
      </div>
      <div className="sidebar-nav">
        <div className="nav-label">Navigation</div>
        {nav.map((item) => (
          <button
            key={item.id}
            className={"nav-item" + (page === item.id ? " active" : "")}
            onClick={() => setPage(item.id)}
          >
            <span className="nav-icon">{iconMap[item.icon]}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className="sidebar-user">
        <div className="user-chip">
          <div className="user-avatar">{user?.name[0]}</div>
          <div>
            <div className="user-name">{user?.name}</div>
            <div className="user-role">{user?.role}</div>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          Sign out
        </button>
      </div>
    </div>
  );
}
