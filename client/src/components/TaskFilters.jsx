export default function TaskFilters({ filters, setFilters, categories }) {
  const update = (key, val) => setFilters((f) => ({ ...f, [key]: val }));
  const clear  = () => setFilters({ search: '', status: 'all', priority: 'all', category: 'all', deadline: 'all', sort: '-createdAt' });

  const activeCount = [
    filters.search,
    filters.status   !== 'all',
    filters.priority !== 'all',
    filters.category !== 'all',
    filters.deadline !== 'all',
  ].filter(Boolean).length;

  return (
    <div className="filters-bar">
      <div className="filters-top">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="form-input"
            placeholder="جستجوی تسک..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
          />
        </div>

        <select className="filter-select" value={filters.sort} onChange={(e) => update('sort', e.target.value)}>
          <option value="-createdAt">↓ جدیدترین</option>
          <option value="createdAt">↑ قدیمی‌ترین</option>
          <option value="deadline">⏰ ددلاین</option>
          <option value="-priority">🔴 اولویت بالا</option>
        </select>

        {activeCount > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={clear}>
            ✕ پاک کردن ({activeCount})
          </button>
        )}
      </div>

      <div className="filters-row">
        <select className="filter-select" value={filters.status} onChange={(e) => update('status', e.target.value)}>
          <option value="all">همه وضعیت‌ها</option>
          <option value="pending">○ در انتظار</option>
          <option value="in-progress">◑ در حال انجام</option>
          <option value="done">● انجام شده</option>
        </select>

        <select className="filter-select" value={filters.priority} onChange={(e) => update('priority', e.target.value)}>
          <option value="all">همه اولویت‌ها</option>
          <option value="high">🔴 زیاد</option>
          <option value="medium">🟡 متوسط</option>
          <option value="low">🟢 کم</option>
        </select>

        <select className="filter-select" value={filters.category} onChange={(e) => update('category', e.target.value)}>
          <option value="all">همه دسته‌ها</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <select className="filter-select" value={filters.deadline} onChange={(e) => update('deadline', e.target.value)}>
          <option value="all">همه ددلاین‌ها</option>
          <option value="today">امروز</option>
          <option value="week">این هفته</option>
          <option value="overdue">⚠️ گذشته</option>
        </select>
      </div>
    </div>
  );
}
