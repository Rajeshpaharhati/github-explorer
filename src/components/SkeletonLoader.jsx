export function UserSkeleton() {
  return (
    <div className="user-card skeleton-card">
      <div className="skeleton skeleton-avatar" />
      <div className="user-info">
        <div className="skeleton skeleton-line" style={{ width: '160px', height: '28px' }} />
        <div className="skeleton skeleton-line" style={{ width: '100px', height: '16px', marginTop: '8px' }} />
        <div className="skeleton skeleton-line" style={{ width: '240px', height: '14px', marginTop: '12px' }} />
        <div className="user-stats">
          {[1,2,3].map(i => (
            <div key={i} className="skeleton skeleton-stat" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RepoSkeleton() {
  return (
    <div className="repos-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="repo-card skeleton-card">
          <div className="skeleton skeleton-line" style={{ width: '60%', height: '18px' }} />
          <div className="skeleton skeleton-line" style={{ width: '90%', height: '13px', marginTop: '12px' }} />
          <div className="skeleton skeleton-line" style={{ width: '75%', height: '13px', marginTop: '6px' }} />
          <div className="skeleton skeleton-line" style={{ width: '40%', height: '12px', marginTop: '16px' }} />
        </div>
      ))}
    </div>
  );
}
