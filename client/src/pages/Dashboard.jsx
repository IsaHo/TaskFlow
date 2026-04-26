import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import DeadlineBanner from '../components/DeadlineBanner';
import KanbanBoard from '../components/KanbanBoard';

const INIT_FILTERS = {
  search: '', status: 'all', priority: 'all', category: 'all', deadline: 'all', sort: '-createdAt',
};

const STAT_ICONS = {
  total: '✦', done: '✓', pending: '○', inProgress: '◑', overdue: '⚠',
};

export default function Dashboard() {
  const [tasks, setTasks]     = useState([]);
  const [stats, setStats]     = useState({ total: 0, done: 0, pending: 0, inProgress: 0, overdue: 0, categories: [] });
  const [upcoming, setUpcoming] = useState([]);
  const [filters, setFilters] = useState(INIT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [view, setView]       = useState('list');

  const buildQuery = (f) => {
    const p = new URLSearchParams();
    if (f.search)            p.set('search',   f.search);
    if (f.status   !== 'all') p.set('status',   f.status);
    if (f.priority !== 'all') p.set('priority', f.priority);
    if (f.category !== 'all') p.set('category', f.category);
    if (f.deadline !== 'all') p.set('deadline', f.deadline);
    p.set('sort', f.sort);
    return p.toString();
  };

  const fetchTasks = useCallback(async () => {
    try {
      const [tasksRes, statsRes, upcomingRes] = await Promise.all([
        api.get(`/tasks?${buildQuery(filters)}`),
        api.get('/tasks/stats'),
        api.get('/tasks/upcoming'),
      ]);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
      setUpcoming(upcomingRes.data);
    } catch {
      toast.error('خطا در بارگذاری تسک‌ها');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(fetchTasks, filters.search ? 350 : 0);
    return () => clearTimeout(t);
  }, [fetchTasks]);

  const handleSave = async (data) => {
    try {
      if (editTask) {
        await api.put(`/tasks/${editTask._id}`, data);
        toast.success('تسک ویرایش شد');
      } else {
        await api.post('/tasks', data);
        toast.success('تسک ایجاد شد ✦');
      }
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در ذخیره‌سازی');
      throw err;
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('آیا مطمئنید؟')) return;
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('تسک حذف شد');
      fetchTasks();
    } catch {
      toast.error('خطا در حذف');
    }
  };

  const handleToggle = async (id) => {
    try {
      await api.patch(`/tasks/${id}/toggle`);
      fetchTasks();
    } catch {
      toast.error('خطا');
    }
  };

  const handleMove = async (task, newStatus) => {
    try {
      await api.put(`/tasks/${task._id}`, { ...task, status: newStatus });
      fetchTasks();
    } catch {
      toast.error('خطا در جابجایی');
    }
  };

  const openAdd  = () => { setEditTask(null);  setShowForm(true); };
  const openEdit = (task) => { setEditTask(task); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditTask(null); };

  const completePct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <>
      <Navbar onAdd={openAdd} view={view} onViewChange={setView} />
      <main className="dashboard">
        <div className="container">

          {/* Header */}
          <div className="dashboard-header">
            <div>
              <div className="dashboard-title">داشبورد تسک‌ها</div>
              <div className="dashboard-subtitle">
                {stats.total} تسک ثبت شده — {stats.done} انجام شده، {stats.overdue > 0 ? `${stats.overdue} ددلاین گذشته` : 'همه به‌موقع'}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {[
              { key: 'total',      label: 'کل تسک‌ها',      val: stats.total,      icon: '✦', cls: 'stat-total' },
              { key: 'done',       label: 'انجام شده',       val: stats.done,       icon: '✓', cls: 'stat-done' },
              { key: 'pending',    label: 'در انتظار',        val: stats.pending,    icon: '○', cls: 'stat-pending' },
              { key: 'inProgress', label: 'در حال انجام',    val: stats.inProgress, icon: '◑', cls: 'stat-progress' },
              { key: 'overdue',    label: 'ددلاین گذشته',    val: stats.overdue,    icon: '⚠', cls: 'stat-overdue' },
            ].map(({ key, label, val, icon, cls }) => (
              <div key={key} className={`stat-card ${cls}`}>
                <span className="stat-icon">{icon}</span>
                <div className="stat-number">{val}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          {stats.total > 0 && (
            <div className="progress-bar-wrap">
              <div className="progress-bar-header">
                <span className="progress-bar-label">پیشرفت کلی</span>
                <span className="progress-bar-pct">{completePct}٪ تکمیل شده</span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${completePct}%` }} />
              </div>
            </div>
          )}

          {/* Deadline banner */}
          <DeadlineBanner tasks={upcoming} />

          {/* Filters (only in list view) */}
          {view === 'list' && (
            <TaskFilters filters={filters} setFilters={setFilters} categories={stats.categories || []} />
          )}

          {/* Content */}
          {loading ? (
            <div className="spinner" />
          ) : view === 'kanban' ? (
            <>
              <div className="tasks-header">
                <span className="tasks-title">نمای کانبان</span>
                <span className="tasks-count">{tasks.length} مورد</span>
              </div>
              <KanbanBoard
                tasks={tasks}
                onEdit={openEdit}
                onDelete={handleDelete}
                onMove={handleMove}
              />
            </>
          ) : tasks.length === 0 ? (
            <div className="card empty-state">
              <span className="empty-icon">📋</span>
              <div className="empty-title">تسکی یافت نشد</div>
              <div className="empty-desc">تسک جدید اضافه کنید یا فیلترها را تغییر دهید</div>
            </div>
          ) : (
            <>
              <div className="tasks-header">
                <span className="tasks-title">تسک‌ها</span>
                <span className="tasks-count">{tasks.length} مورد</span>
              </div>
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                  />
                ))}
              </div>
            </>
          )}

        </div>
      </main>

      {showForm && (
        <TaskForm
          task={editTask}
          categories={stats.categories || []}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}
    </>
  );
}
