function OverallResult({ score = 0 }) {
  return (
    <section className="result-card" aria-labelledby="overall-result-heading">
      <span className="result-badge">Learning Activity</span>
      <p className="result-label" id="overall-result-heading">
        My Curiosity Index
      </p>

      <div className="result-score-row">
        <span className="result-score" aria-live="polite">{score}</span>
        <span className="result-out-of">/ 100</span>
      </div>

      <div
        className="result-track"
        role="progressbar"
        aria-label="Overall curiosity index"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${score}%` }} />
      </div>

      <p className="result-caption">
        Average across all six curiosity dimensions
      </p>
    </section>
  );
}

export default OverallResult;