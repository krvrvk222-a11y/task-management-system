import { useEffect, useState } from 'react';
import { BarChart3, CheckSquare, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(() => localStorage.getItem('taskflow_theme') === 'dark');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('taskflow_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand"><span className="brand-mark">✓</span><span>TaskFlow</span></div>
        <nav>
          <NavLink to="/dashboard" onClick={() => setOpen(false)}><CheckSquare size={19} /> Tasks</NavLink>
          <NavLink to="/analytics" onClick={() => setOpen(false)}><BarChart3 size={19} /> Analytics</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-profile"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div><strong>{user?.name}</strong><small>{user?.email}</small></div></div>
          <button className="logout-button" onClick={logout}><LogOut size={18} /> Logout</button>
        </div>
      </aside>

      {open && <button className="overlay" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setOpen((value) => !value)} aria-label="Open menu">{open ? <X /> : <Menu />}</button>
          <div><p className="eyebrow">WORKSPACE</p><h1>Good to see you, {user?.name?.split(' ')[0]} 👋</h1></div>
          <button className="icon-button" onClick={() => setDark((value) => !value)} aria-label="Toggle dark mode">{dark ? <Sun /> : <Moon />}</button>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
