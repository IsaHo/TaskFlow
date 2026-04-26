import { formatDistanceToNow, isPast, isWithinInterval, addHours } from 'date-fns';
import { faIR as fa } from 'date-fns/locale/fa-IR';

const STATUS_LABEL   = { pending: 'در انتظار', 'in-progress': 'در حال انجام', done: 'انجام شده' };
const PRIORITY_LABEL = { low: 'کم', medium: 'متوسط', high: 'زیاد' };

function DeadlineTag({ deadline, status }) {
  if (!deadline || status === 'done') return null;
  const d = new Date(deadline);
  const overdue = isPast(d);
  const soon = !overdue && (d - new Date() < 24 * 60 * 60 * 1000);
  const cls = overdue ? 'overdue' : soon ? 'soon' : 'ok';
  const label = overdue
    ? `⚠️ ${formatDistanceToNow(d, { locale: fa, addSuffix: true })} گذشت`
    : `🕐 ${formatDistanceToNow(d, { locale: fa, addSuffix: true })}`;
  return <span className={`task-deadline ${cls}`}>{label}</span>;
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  const isOverdue = task.deadline && isPast(new Date(task.deadline)) && task.status !== 'done';
  const cardClass = [
    'task-card',
    task.status === 'done' ? 'is-done' : '',
    isOverdue ? 'is-overdue' : `priority-${task.priority}`,
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClass}>
      <button
        className={`task-checkbox ${task.status === 'done' ? 'checked' : ''}`}
        onClick={() => onToggle(task._id)}
        title={task.status === 'done' ? 'علامت‌گذاری نشده' : 'انجام شده'}
      >
        {task.status === 'done' && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className="task-body">
        <div className={`task-title ${task.status === 'done' ? 'done' : ''}`}>{task.title}</div>
        {task.description && <div className="task-desc">{task.description}</div>}
        <div className="task-meta">
          <span className={`badge badge-${task.status}`}>{STATUS_LABEL[task.status]}</span>
          <span className={`badge badge-${task.priority}`}>{PRIORITY_LABEL[task.priority]}</span>
          {task.category && (
            <span className="task-category">📁 {task.category}</span>
          )}
          <DeadlineTag deadline={task.deadline} status={task.status} />
        </div>
      </div>

      <div className="task-actions">
        <button className="btn-icon" title="ویرایش" onClick={() => onEdit(task)}>✏️</button>
        <button className="btn-icon" title="حذف"    onClick={() => onDelete(task._id)}>🗑️</button>
      </div>
    </div>
  );
}
