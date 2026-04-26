import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('رمز عبور مطابقت ندارد');
    if (form.password.length < 6) return setError('رمز عبور باید حداقل ۶ کاراکتر باشد');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('ثبت‌نام موفق!');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ثبت‌نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <div className="auth-logo">
          <span style={{ fontSize: '1.6rem' }}>✦</span>
          TaskFlow
        </div>
        <p className="auth-subtitle">حساب جدید بسازید — رایگان و سریع</p>

        {error && <div className="auth-error" style={{ marginBottom: '1rem' }}>{error}</div>}

        <form className="auth-form" onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">نام</label>
            <input
              className="form-input"
              name="name"
              placeholder="نام شما"
              value={form.name}
              onChange={handle}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">ایمیل</label>
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="example@email.com"
              value={form.email}
              onChange={handle}
              required
              dir="ltr"
            />
          </div>
          <div className="form-group">
            <label className="form-label">رمز عبور</label>
            <input
              className="form-input"
              type="password"
              name="password"
              placeholder="حداقل ۶ کاراکتر"
              value={form.password}
              onChange={handle}
              required
              dir="ltr"
            />
          </div>
          <div className="form-group">
            <label className="form-label">تکرار رمز عبور</label>
            <input
              className="form-input"
              type="password"
              name="confirm"
              placeholder="••••••••"
              value={form.confirm}
              onChange={handle}
              required
              dir="ltr"
            />
          </div>
          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '0.95rem', marginTop: '0.5rem' }}
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                در حال ثبت‌نام...
              </span>
            ) : 'ایجاد حساب ✦'}
          </button>
        </form>

        <p className="auth-footer">
          قبلاً ثبت‌نام کرده‌اید؟ <Link to="/login">وارد شوید</Link>
        </p>
      </div>
    </div>
  );
}
