import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ThreeBackground from './components/ThreeBackground';
import { useEffect } from 'react';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner" style={{ marginTop: '4rem' }} />;
  return user ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return !user ? children : <Navigate to="/" replace />;
}

function ThemeInit() {
  useEffect(() => {
    const saved = localStorage.getItem('tf_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  }, []);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeInit />
      <ThreeBackground />
      <BrowserRouter>
        <Routes>
          <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/"         element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="*"         element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: 'Vazirmatn, sans-serif',
            borderRadius: '12px',
            fontSize: '0.875rem',
            background: 'rgba(10, 8, 30, 0.92)',
            color: '#f1f5f9',
            border: '1px solid rgba(99,102,241,0.25)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          },
          duration: 3000,
        }}
      />
    </AuthProvider>
  );
}
