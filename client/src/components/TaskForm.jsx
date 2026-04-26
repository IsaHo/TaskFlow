import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const DEFAULT = { title: '', description: '', status: 'pending', priority: 'medium', category: '', deadline: '' };

export default function TaskForm({ task, categories, onSave, onClose }) {
  const [form, setForm] = useState(DEFAULT);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title:       task.title       || '',
        description: task.description || '',
        status:      task.status      || 'pending',
        priority:    task.priority    || 'medium',
        category:    task.category    || '',
        deadline:    task.deadline ? format(new Date(task.deadline), "yyyy-MM-dd'T'HH:mm") : '',
      });
    } else {
      setForm(DEFAULT);
    }
  }, [task]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);
    try {
      await onSave({
        ...form,
        deadline: form.deadline ? new Date(form.deadline).toISOString() : null,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{task ? '✏️ ویرایش تسک' : '✦ تسک جدید'}</h2>
          <button className="btn-icon" onClick={onClose} style={{ fontSize: '1.1rem' }}>✕</button>
        </div>

        <form className="modal-form" onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">عنوان *</label>
            <input
              className="form-input"
              name="title"
              value={form.title}
              onChange={handle}
              placeholder="عنوان تسک..."
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">توضیحات</label>
            <textarea
              className="form-input"
              name="description"
              value={form.description}
              onChange={handle}
              placeholder="توضیحات اختیاری..."
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="modal-row">
            <div className="form-group">
              <label className="form-label">وضعیت</label>
              <select className="form-input" name="status" value={form.status} onChange={handle}>
                <option value="pending">در انتظار</option>
                <option value="in-progress">در حال انجام</option>
                <option value="done">انجام شده</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">اولویت</label>
              <select className="form-input" name="priority" value={form.priority} onChange={handle}>
                <option value="low">🟢 کم</option>
                <option value="medium">🟡 متوسط</option>
                <option value="high">🔴 زیاد</option>
              </select>
            </div>
          </div>

          <div className="modal-row">
            <div className="form-group">
              <label className="form-label">دسته‌بندی</label>
              <input
                className="form-input"
                name="category"
                value={form.category}
                onChange={handle}
                placeholder="مثال: کار، شخصی..."
                list="cats"
              />
              <datalist id="cats">
                {categories.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div className="form-group">
              <label className="form-label">ددلاین</label>
              <input
                className="form-input"
                type="datetime-local"
                name="deadline"
                value={form.deadline}
                onChange={handle}
                dir="ltr"
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>انصراف</button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !form.title.trim()}
            >
              {loading ? 'در حال ذخیره...' : task ? 'ذخیره تغییرات' : '✦ ایجاد تسک'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
