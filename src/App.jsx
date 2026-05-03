import { useState, useMemo } from 'react';
import { fetchUser, fetchRepos } from './services/github';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import RepoCard from './components/RepoCard';
import FilterBar from './components/FilterBar';
import ErrorMessage from './components/ErrorMessage';
import { UserSkeleton, RepoSkeleton } from './components/SkeletonLoader';
import './styles/global.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('updated');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (username) => {
    setLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);
    setFilter('All');
    setSort('updated');
    setSearched(true);

    try {
      const [userData, reposData] = await Promise.all([
        fetchUser(username),
        fetchRepos(username),
      ]);
      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredRepos = useMemo(() => {
    let result = filter === 'All' ? repos : repos.filter(r => r.language === filter);
    return [...result].sort((a, b) => {
      if (sort === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'forks') return b.forks_count - a.forks_count;
      return new Date(b.updated_at) - new Date(a.updated_at);
    });
  }, [repos, filter, sort]);

  return (
    <div className="app">
      <div className="noise" />

      <header className="header">
        <div className="logo">
          <span className="logo-hex">⬡</span>
          <span className="logo-text">GH<em>Explorer</em></span>
        </div>
        <p className="tagline">Explore any GitHub profile &amp; repositories</p>
        <SearchBar onSearch={handleSearch} loading={loading} />
      </header>

      <main className="main">
        {!searched && (
          <div className="empty-state">
            <div className="empty-icon">⬡</div>
            <p>Enter a GitHub username to get started</p>
          </div>
        )}

        {loading && (
          <>
            <UserSkeleton />
            <RepoSkeleton />
          </>
        )}

        {error && <ErrorMessage message={error} />}

        {!loading && user && (
          <>
            <UserCard user={user} />

            {repos.length > 0 && (
              <>
                <FilterBar
                  repos={repos}
                  filter={filter}
                  setFilter={setFilter}
                  sort={sort}
                  setSort={setSort}
                />
                <p className="repo-count">
                  Showing <strong>{filteredRepos.length}</strong> of <strong>{repos.length}</strong> repositories
                </p>
                <div className="repos-grid">
                  {filteredRepos.map((repo, i) => (
                    <RepoCard key={repo.id} repo={repo} index={i} />
                  ))}
                </div>
                {filteredRepos.length === 0 && (
                  <p className="no-results">No repositories match this filter.</p>
                )}
              </>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        Built with the <a href="https://docs.github.com/en/rest" target="_blank" rel="noreferrer">GitHub REST API</a>
      </footer>
    </div>
  );
}
