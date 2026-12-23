
function AIMentorInsight({ value = "", onChange }) {
  return (
    <section
      className="card insight-card"
      aria-labelledby="mentor-insight-heading"
    >
      <div className="card-heading">
        <div className="section-heading-group">
          <span className="section-icon" aria-hidden="true">✦</span>
          <h2 id="mentor-insight-heading">
            AI Mentor Learning Insight
          </h2>
        </div>
      </div>

      <p className="insight-copy">
        {value || "No learning insight added yet."}
      </p>

      <label className="feedback-label" htmlFor="mentor-feedback">
        Mentor feedback
      </label>

      <textarea
        className="feedback-input"
        id="mentor-feedback"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Write a learning insight or next step..."
        value={value}
      />
    </section>
  );
}

export default AIMentorInsight;
