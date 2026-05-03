export default function FilterBar({ repos, filter, setFilter, sort, setSort }) {
  const languages = ['All', ...new Set(repos.map(r => r.language).filter(Boolean))];

  return (
    <div className="filter-bar">
      <div className="lang-filters">
        {languages.map(lang => (
          <button
            key={lang}
            className={`lang-btn ${filter === lang ? 'active' : ''}`}
            onClick={() => setFilter(lang)}
          >
            {lang}
          </button>
        ))}
      </div>
      <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="updated">Recently Updated</option>
        <option value="stars">Most Stars</option>
        <option value="name">Name A–Z</option>
        <option value="forks">Most Forks</option>
      </select>
    </div>
  );
}
