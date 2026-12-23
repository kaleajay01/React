
function ActivityStatistics({ statistics = [] }) {
  return (
    <section className="card" aria-labelledby="activity-statistics-heading">
      <div className="card-heading">
        <div className="section-heading-group">
          <span className="section-icon" aria-hidden="true">▦</span>
          <h2 id="activity-statistics-heading">Activity Statistics</h2>
        </div>
      </div>

      <div className="stats-grid">
        {statistics.map((statistic) => (
          <div className="stat-card" key={statistic.label}>
            <span className="stat-value">{statistic.value}</span>
            <span className="stat-label">{statistic.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ActivityStatistics;
