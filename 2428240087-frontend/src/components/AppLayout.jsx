import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Boxes, BarChart3, FolderKanban, LogOut, Package, ShieldCheck } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function AppLayout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/dashboard" className="brand-lockup">
          <span className="brand-mark"><Boxes size={21} /></span>
          <span><strong>ProductDesk</strong><small>UTS PAW2 Workspace</small></span>
        </NavLink>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><BarChart3 size={18} /> Ringkasan</NavLink>
          <NavLink to="/produk" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><Package size={18} /> Data Produk</NavLink>
          <NavLink to="/kategori" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><FolderKanban size={18} /> Kategori</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="api-status"><span className="status-dot" /><span>API workspace</span><small>Connected via Axios</small></div>
          <div className="profile-row">
            <div className="avatar">{(user?.nama || user?.name || 'U').slice(0, 1).toUpperCase()}</div>
            <div className="profile-copy"><strong>{user?.nama || user?.name || 'Pengguna'}</strong><small>{isAdmin ? 'Administrator' : 'Pengguna'}</small></div>
            {isAdmin && <ShieldCheck size={17} className="admin-icon" />}
          </div>
          <button className="logout-button" onClick={handleLogout}><LogOut size={16} /> Keluar</button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div><span className="eyebrow">PAW2 / FRONTEND</span><strong>Manajemen data</strong></div>
          <div className="topbar-right"><span className="role-chip">{isAdmin ? 'ADMIN' : 'USER'}</span></div>
        </header>
        <div className="page-content"><Outlet /></div>
        <footer className="app-footer">ProductDesk <span>•</span> React + Vite + Axios + JWT</footer>
      </main>
    </div>
  );
}
