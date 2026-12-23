function CuriosityDimensions({ dimensions, onChange }) {
  return (
    <section className="card" aria-labelledby="curiosity-dimensions-heading">
      <div className="card-heading">
        <div className="section-heading-group">
          <span className="section-icon" aria-hidden="true">◉</span>
          <h2 id="curiosity-dimensions-heading">Curiosity Dimensions</h2>
        </div>
      </div>
      <p className="card-description">
        Adjust each dimension to explore how it contributes to your curiosity index.
      </p>
      <div className="dimensions-list">
        {dimensions.map((dimension) => (
          <div className="dimension" key={dimension.id}>
            <div className="dimension-header">
              <label className="dimension-name" htmlFor={`dimension-${dimension.id}`}>
                {dimension.name}
              </label>
              <span className="dimension-score">{dimension.score}/100</span>
            </div>
            <input
              className="dimension-slider"
              id={`dimension-${dimension.id}`}
              max="100"
              min="0"
              onChange={(event) => onChange(dimension.id, event.target.value)}
              step="1"
              style={{ '--score': `${dimension.score}%` }}
              type="range"
              value={dimension.score}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default CuriosityDimensions
