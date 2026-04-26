import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { faIR as fa } from 'date-fns/locale/fa-IR';

export default function DeadlineBanner({ tasks }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || !tasks.length) return null;

  return (
    <div className="deadline-banner">
      <span className="deadline-banner-icon">⏰</span>
      <div className="deadline-banner-content">
        <div className="deadline-banner-title">
          {tasks.length} تسک ددلاین نزدیک دارند!
        </div>
        <div className="deadline-banner-list">
          {tasks.map((t) => (
            <span key={t._id}>
              • <strong>{t.title}</strong> —{' '}
              {formatDistanceToNow(new Date(t.deadline), { locale: fa, addSuffix: true })}
            </span>
          ))}
        </div>
      </div>
      <button className="btn-icon deadline-banner-close" onClick={() => setDismissed(true)}>✕</button>
    </div>
  );
}
