import { formatDistanceToNow, isPast } from 'date-fns';
import { faIR as fa } from 'date-fns/locale/fa-IR';

const STATUS_ORDER = ['pending', 'in-progress', 'done'];
const STATUS_NEXT  = { pending: 'in-progress', 'in-progress': 'done' };
const STATUS_PREV  = { 'in-progress': 'pending', done: 'in-progress' };

const COL_CONFIG = {
  pending:     { title: 'در انتظار',    icon: '○', cls: 'kanban-col-pending' },
  'in-progress': { title: 'در حال انجام', icon: '◑', cls: 'kanban-col-progress' },
  done:        { title: 'انجام شده',    icon: '●', cls: 'kanban-col-done' },
};

const PRIORITY_LABEL = { low: 'کم', medium: 'متوسط', high: 'زیاد' };

function DeadlineChip({ deadline, status }) {
  if (!deadline || status === 'done') return null;
  const d = new Date(deadline);
  const over = isPast(d);
  const label = formatDistanceToNow(d, { locale: fa, addSuffix: true });
  return (
    <span className={`task-deadline ${over ? 'overdue' : 'soon'}`} style={{ fontSize: '0.72rem' }}>
      {over ? '⚠️' : '🕐'} {label}
    </span>
  );
}

export default function KanbanBoard({ tasks, onEdit, onDelete, onMove }) {
  const columns = STATUS_ORDER.map((status) => ({
    status,
    tasks: tasks.filter((t) => t.status === status),
    ...COL_CONFIG[status],
  }));

  return (
    <div className="kanban-board">
      {columns.map(({ status, title, icon, cls, tasks: colTasks }) => (
        <div key={status} className={`kanban-col ${cls}`}>
          <div className="kanban-col-header">
            <span className="kanban-col-title">
              <span>{icon}</span>
              {title}
            </span>
            <span className="kanban-col-count">{colTasks.length}</span>
          </div>

          <div className="kanban-col-body">
            {colTasks.length === 0 ? (
              <div className="kanban-empty">— خالی —</div>
            ) : (
              colTasks.map((task) => (
                <div key={task._id} className="kanban-card">
                  <div className="kanban-card-title">{task.title}</div>
                  {task.description && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem', lineHeight: 1.4 }}>
                      {task.description.length > 80 ? task.description.slice(0, 80) + '...' : task.description}
                    </div>
                  )}
                  <div className="kanban-card-meta">
                    <span className={`badge badge-${task.priority}`}>{PRIORITY_LABEL[task.priority]}</span>
                    {task.category && (
                      <span className="task-category" style={{ fontSize: '0.7rem' }}>📁 {task.category}</span>
                    )}
                    <DeadlineChip deadline={task.deadline} status={task.status} />
                  </div>

                  <div className="kanban-card-actions">
                    {STATUS_PREV[status] && (
                      <button
                        className="kanban-move-btn btn-ghost"
                        onClick={() => onMove(task, STATUS_PREV[status])}
                        title="برگشت"
                        style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text-muted)' }}
                      >
                        ← برگشت
                      </button>
                    )}
                    <button
                      className="btn-icon"
                      onClick={() => onEdit(task)}
                      title="ویرایش"
                      style={{ fontSize: '0.82rem', padding: '0.2rem 0.45rem' }}
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => onDelete(task._id)}
                      title="حذف"
                      style={{ fontSize: '0.82rem', padding: '0.2rem 0.45rem' }}
                    >
                      🗑️
                    </button>
                    {STATUS_NEXT[status] && (
                      <button
                        className="kanban-move-btn btn-primary btn-sm"
                        onClick={() => onMove(task, STATUS_NEXT[status])}
                        title="جابجایی به مرحله بعد"
                        style={{ fontSize: '0.72rem', padding: '0.2rem 0.55rem', background: 'var(--gradient)', color: '#fff', border: 'none', borderRadius: 6 }}
                      >
                        جلو →
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
