const scoringBands = [
  { min: 0, max: 39, range: '0–39', label: 'Emerging curiosity', color: '#c88a50' },
  { min: 40, max: 69, range: '40–69', label: 'Growing curiosity', color: '#628bb5' },
  { min: 70, max: 84, range: '70–84', label: 'Strong curiosity', color: '#318668' },
  { min: 85, max: 100, range: '85–100', label: 'Exceptional curiosity', color: '#751b35' },
];

function ScoringGuide({ score = 0 }) {
  return (
    <section className="card" aria-labelledby="scoring-guide-heading">
      <div className="card-heading">
        <div className="section-heading-group">
          <span className="section-icon" aria-hidden="true">≋</span>
          <h2 id="scoring-guide-heading">Scoring Guide</h2>
        </div>
      </div>

      <ul className="guide-list">
        {scoringBands.map((band) => (
          <li
            className="guide-item"
            key={band.range}
            aria-current={
              score >= band.min && score <= band.max
                ? 'true'
                : undefined
            }
          >
            <span
              className="guide-swatch"
              style={{ backgroundColor: band.color }}
            />
            <span className="guide-range">{band.range}</span>
            <span>{band.label}</span>
            {score >= band.min && score <= band.max && (
              <strong>Current score</strong>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ScoringGuide;