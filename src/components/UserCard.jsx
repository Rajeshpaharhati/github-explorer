export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-avatar-wrap">
        <img className="user-avatar" src={user.avatar_url} alt={user.login} />
        <div className="avatar-ring" />
      </div>
      <div className="user-info">
        <h2 className="user-name">{user.name || user.login}</h2>
        <a className="user-login" href={user.html_url} target="_blank" rel="noreferrer">
          @{user.login}
        </a>
        {user.bio && <p className="user-bio">{user.bio}</p>}
        <div className="user-stats">
          <Stat label="Repos" value={user.public_repos} />
          <Stat label="Followers" value={user.followers} />
          <Stat label="Following" value={user.following} />
        </div>
        {user.location && (
          <p className="user-location">📍 {user.location}</p>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
