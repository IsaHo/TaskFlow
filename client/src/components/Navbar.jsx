import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';

export default function Navbar({ onAdd, view, onViewChange }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => (localStorage.getItem('tf_theme') || 'dark') === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('tf_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    toast.success('خروج موفق');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-logo">
          <span style={{ fontSize: '1.1rem' }}>✦</span>
          TaskFlow
        </div>

        <div className="navbar-actions">
          <span className="navbar-user">سلام، {user?.name}</span>

          {onViewChange && (
            <div className="view-toggle">
              <button
                className={`view-toggle-btn ${view === 'list' ? 'active' : ''}`}
                onClick={() => onViewChange('list')}
                title="نمای لیست"
              >
                ☰ لیست
              </button>
              <button
                className={`view-toggle-btn ${view === 'kanban' ? 'active' : ''}`}
                onClick={() => onViewChange('kanban')}
                title="نمای کانبان"
              >
                ⊞ کانبان
              </button>
            </div>
          )}

          <button
            className="btn-icon"
            title={dark ? 'حالت روشن' : 'حالت تاریک'}
            onClick={() => setDark(!dark)}
            style={{ fontSize: '1.1rem' }}
          >
            {dark ? '☀️' : '🌙'}
          </button>

          <button className="btn btn-primary btn-sm" onClick={onAdd}>
            + تسک جدید
          </button>

          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
            خروج
          </button>
        </div>
      </div>
    </nav>
  );
}
