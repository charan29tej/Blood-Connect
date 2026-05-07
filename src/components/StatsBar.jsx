export default function StatsBar({ stats }) {
  // Find most registered blood group
  let topGroup = '—';
  if (stats.byGroup) {
    const groups = Object.entries(stats.byGroup);
    if (groups.length > 0) {
      topGroup = groups.reduce((max, curr) => curr[1] > max[1] ? curr : max, ['—', 0])[0];
    }
  }

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <div className="stat-num" id="stat-total">{stats.total ?? '—'}</div>
        <div className="stat-label">Total Donors</div>
      </div>
      <div className="stat-card">
        <div className="stat-num" id="stat-available" style={{ color: 'var(--green)' }}>
          {stats.available ?? '—'}
        </div>
        <div className="stat-label">Available Now</div>
      </div>
      <div className="stat-card urgent">
        <div className="stat-num" id="stat-inactive">{stats.unavailable ?? '—'}</div>
        <div className="stat-label">Inactive</div>
      </div>
      <div className="stat-card">
        <div className="stat-num" id="stat-needed" style={{ fontSize: '1.5rem' }}>
          {topGroup}
        </div>
        <div className="stat-label">Most Registered</div>
      </div>
    </div>
  );
}
