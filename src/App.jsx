import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Home from './pages/Home';
import ApplicationForm from './pages/ApplicationForm';
import MyApplications from './pages/MyApplications';
import Queue from './pages/Queue';
import Analytics from './pages/Analytics';
import { applicationsAPI, analyticsAPI } from './utils/api';

export default function App() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState('home');
  const [apps, setApps] = useState([]);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFetching(true);
    if (user.role === 'applicant') {
      applicationsAPI.mine().then(setApps).catch(console.error).finally(() => setFetching(false));
    } else {
      Promise.all([applicationsAPI.all(), analyticsAPI.summary()])
        .then(([a, s]) => { setApps(a); setAnalyticsData(s); })
        .catch(console.error).finally(() => setFetching(false));
    }
  }, [user]);

  const addApp = app => setApps(p => [app, ...p]);
  const updateApp = async (id, status, notes) => {
    const updated = await applicationsAPI.updateStatus(id, status, notes);
    setApps(p => p.map(a => a.id === id ? updated : a));
    if (user?.role === 'underwriter') analyticsAPI.summary().then(setAnalyticsData).catch(console.error);
  };

  if (loading) return <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-muted)',fontFamily:'var(--mono)'}}>Loading...</div>;
  if (!user) return <Login />;

  const myApps = user.role === 'applicant' ? apps : [];
  const renderPage = () => {
    switch (page) {
      case 'apply': return <ApplicationForm onSuccess={app => { addApp(app); setTimeout(() => setPage('myapps'), 1500); }} />;
      case 'myapps': return <MyApplications apps={myApps} />;
      case 'queue': return <Queue apps={apps} onSave={updateApp} />;
      case 'analytics': return <Analytics apps={apps} serverData={analyticsData} />;
      default: return <Home apps={apps} myApps={myApps} setPage={setPage} />;
    }
  };

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} />
      <div className="main">{fetching ? <div style={{color:'var(--text-muted)',fontFamily:'var(--mono)',marginTop:40}}>Loading data...</div> : renderPage()}</div>
    </div>
  );
}
