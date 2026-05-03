function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr);
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'today';
  if (days === 1) return '1 day ago';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Shell: '#89e051',
};

export default function RepoCard({ repo, index }) {
  const langColor = LANG_COLORS[repo.language] || '#8b8b8b';

  return (
    <a
      className="repo-card"
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="repo-header">
        <span className="repo-icon">⬡</span>
        <h3 className="repo-name">{repo.name}</h3>
        {repo.fork && <span className="fork-badge">fork</span>}
      </div>

      {repo.description && (
        <p className="repo-desc">{repo.description}</p>
      )}

      <div className="repo-footer">
        {repo.language && (
          <span className="repo-lang">
            <span className="lang-dot" style={{ background: langColor }} />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="repo-stat">★ {repo.stargazers_count}</span>
        )}
        {repo.forks_count > 0 && (
          <span className="repo-stat">⑂ {repo.forks_count}</span>
        )}
        <span className="repo-updated">{timeAgo(repo.updated_at)}</span>
      </div>
    </a>
  );
}
