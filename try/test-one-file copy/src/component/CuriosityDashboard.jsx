
import React from "react";

const dimensions = [
  { name: "Exploratory", score: 85, color: "#16a34a" },
  { name: "Analytical", score: 76, color: "#3b82f6" },
  { name: "Problem Detection", score: 90, color: "#16a34a" },
  { name: "Concept Connections", score: 68, color: "#3b82f6" },
  { name: "Question Progression", score: 82, color: "#3b82f6" },
  { name: "Reflective", score: 65, color: "#3b82f6" },
];

const stats = [
  { value: 126, label: "Questions explored", icon: "messages" },
  { value: 18, label: "Concept connections", icon: "connections" },
  { value: 12, label: "Problem scenarios", icon: "search" },
  { value: 6, label: "Curiosity dimensions", icon: "brain" },
];

function Icon({ type, size = 19 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    messages: (
      <>
        <path d="M8 5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2l-4 3v-3H8a2 2 0 0 1-2-2v-2" />
        <path d="M3 3h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      </>
    ),
    connections: (
      <>
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <circle cx="12" cy="13" r="2" />
        <path d="m11 7-5 9m7-9 5 9m-11 2h10" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="7.5" />
        <path d="m16 16 5 5m-14-11 2 2 4-4" />
      </>
    ),
    brain: (
      <>
        <path d="M12 4a4 4 0 0 0-7 3 4 4 0 0 0-1 7 4 4 0 0 0 4 6h4Z" />
        <path d="M12 4a4 4 0 0 1 7 3 4 4 0 0 1 1 7 4 4 0 0 1-4 6h-4ZM8 8h4m-7 6h7m4-6h-4m7 6h-7m-1-10v16" />
      </>
    ),
    curiosity: (
      <>
        <path d="M12 3a8 8 0 0 0-4 14.9V21h8v-3.1A8 8 0 0 0 12 3Z" />
        <path d="M9 21h6m-5-11 2 2 4-4" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m6 9 6 6 6-6" />,
  };

  return <svg {...common}>{paths[type] || paths.curiosity}</svg>;
}

function ProgressBar({ score, color = "#3b82f6" }) {
  return (
    <div className="cj-progress-track">
      <div
        className="cj-progress-fill"
        style={{ width: `${score}%`, backgroundColor: color }}
      />
    </div>
  );
}

function StatCard({ value, label, icon }) {
  return (
    <div className="cj-stat-card">
      <div className="cj-stat-top">
        <span className="cj-stat-value">{value}</span>
        <span className="cj-stat-icon">
          <Icon type={icon} />
        </span>
      </div>
      <div className="cj-stat-label">{label}</div>
    </div>
  );
}

function DimensionRow({ name, score, color }) {
  return (
    <button
      type="button"
      className="cj-dimension-row"
      onClick={() => {}}
      aria-label={`${name}: ${score} out of 100`}
    >
      <div className="cj-dimension-heading">
        <span>{name}</span>
        <span className="cj-score">
          {score}/100 <Icon type="chevron" size={14} />
        </span>
      </div>
      <ProgressBar score={score} color={color} />
    </button>
  );
}

export default function MyCuriosityJourney() {
  const [expanded, setExpanded] = React.useState(true);

  return (
    <div className="cj-page">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .cj-page {
          width: 100%;
          min-height: 100%;
          padding: 20px;
          background: #ffffff;
          color: #171717;
          font-family: Inter, -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
        }

        .cj-container {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
        }

        .cj-panel {
          border: 1px solid #dedede;
          border-radius: 16px;
          padding: 20px;
          background: #fff;
        }

        .cj-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 26px;
        }

        .cj-title {
          margin: 0 0 5px;
          font-size: 23px;
          font-weight: 650;
          letter-spacing: -0.5px;
        }

        .cj-subtitle {
          margin: 0;
          color: #737373;
          font-size: 14px;
        }

        .cj-status {
          flex-shrink: 0;
          padding: 5px 10px;
          border-radius: 20px;
          background: #dcfce7;
          color: #15803d;
          font-size: 12px;
          font-weight: 600;
        }

        .cj-index-section {
          margin-bottom: 27px;
        }

        .cj-eyebrow {
          margin-bottom: 8px;
          color: #737373;
          font-size: 13px;
          letter-spacing: 0.3px;
        }

        .cj-index-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 7px;
        }

        .cj-index-value {
          color: #16a34a;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .cj-index-value span {
          margin-left: 5px;
          color: #737373;
          font-size: 19px;
          font-weight: 500;
        }

        .cj-brain-icon {
          display: flex;
          color: #16a34a;
        }

        .cj-index-track {
          height: 11px;
          overflow: hidden;
          border-radius: 20px;
          background: #f0f0f0;
        }

        .cj-index-fill {
          width: 78%;
          height: 100%;
          border-radius: inherit;
          background: #16a34a;
        }

        .cj-index-caption {
          margin-top: 7px;
          color: #737373;
          font-size: 13px;
        }

        .cj-stats-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
          margin-bottom: 24px;
        }

        .cj-stat-card {
          min-width: 0;
          min-height: 82px;
          padding: 14px;
          border: 1px solid #dedede;
          border-radius: 14px;
          background: #fff;
        }

        .cj-stat-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .cj-stat-value {
          font-size: 21px;
          font-weight: 600;
          letter-spacing: -0.4px;
        }

        .cj-stat-icon {
          display: flex;
          color: #737373;
        }

        .cj-stat-label {
          color: #737373;
          font-size: 14px;
        }

        .cj-section-divider {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 20px 0;
        }

        .cj-section-divider::before,
        .cj-section-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #e5e5e5;
        }

        .cj-down-button {
          display: grid;
          width: 36px;
          height: 36px;
          place-items: center;
          border: 1px solid #e5e5e5;
          border-radius: 50%;
          background: #fff;
          color: #171717;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .cj-down-button.cj-rotated {
          transform: rotate(180deg);
        }

        .cj-section-title {
          margin: 0 0 5px;
          font-size: 17px;
          font-weight: 650;
          letter-spacing: -0.2px;
        }

        .cj-section-description {
          margin: 0 0 14px;
          color: #737373;
          font-size: 13px;
        }

        .cj-dimensions {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .cj-dimension-row {
          display: block;
          width: 100%;
          padding: 11px 12px;
          border: 1px solid #ededed;
          border-radius: 10px;
          background: #f7f7f7;
          color: #171717;
          text-align: left;
          cursor: pointer;
        }

        .cj-dimension-row:hover {
          background: #f1f1f1;
        }

        .cj-dimension-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 9px;
          font-size: 13px;
          font-weight: 500;
        }

        .cj-score {
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          font-variant-numeric: tabular-nums;
        }

        .cj-progress-track {
          width: 100%;
          height: 6px;
          overflow: hidden;
          border-radius: 20px;
          background: #e9e9e9;
        }

        .cj-progress-fill {
          height: 100%;
          border-radius: inherit;
        }

        .cj-insight {
          margin-top: 17px;
          padding: 15px 0 0;
          border-top: 1px solid #ededed;
        }

        .cj-insight-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          font-size: 14px;
          font-weight: 600;
        }

        .cj-insight-icon {
          display: flex;
          color: #d97706;
        }

        .cj-insight-text {
          margin: 0 0 7px;
          font-size: 13px;
          line-height: 1.8;
        }

        .cj-disclaimer {
          margin: 0 0 18px;
          color: #888;
          font-size: 11px;
        }

        .cj-challenge-title {
          margin: 0 0 4px;
          font-size: 13px;
          font-weight: 650;
        }

        .cj-challenge-text {
          margin: 0 0 14px;
          font-size: 13px;
          line-height: 1.6;
        }

        .cj-mentor-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          min-height: 42px;
          padding: 11px 16px;
          border: none;
          border-radius: 24px;
          background: #111;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .cj-mentor-button:hover {
          background: #333;
        }

        @media (max-width: 520px) {
          .cj-page {
            padding: 10px;
          }

          .cj-panel {
            padding: 13px;
            border-radius: 13px;
          }

          .cj-title {
            font-size: 20px;
          }

          .cj-header {
            gap: 8px;
            margin-bottom: 23px;
          }

          .cj-status {
            padding: 5px 7px;
            font-size: 10px;
          }

          .cj-stat-card {
            min-height: 78px;
            padding: 11px;
          }

          .cj-stat-label {
            font-size: 12px;
          }

          .cj-dimension-row {
            padding: 10px;
          }

          .cj-dimension-heading {
            font-size: 12px;
          }
        }
      `}</style>

      <main className="cj-container">
        <section className="cj-panel">
          <header className="cj-header">
            <div>
              <h1 className="cj-title">My Curiosity Journey</h1>
              <p className="cj-subtitle">
                Transflower Learning · TFLCcoMentor
              </p>
            </div>
            <span className="cj-status">Learning actively</span>
          </header>

          <section className="cj-index-section">
            <div className="cj-eyebrow">MY CURIOSITY INDEX</div>
            <div className="cj-index-line">
              <div className="cj-index-value">
                78 <span>/100</span>
              </div>
              <div className="cj-brain-icon">
                <Icon type="brain" size={34} />
              </div>
            </div>
            <div
              className="cj-index-track"
              role="progressbar"
              aria-label="My Curiosity Index"
              aria-valuenow={78}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="cj-index-fill" />
            </div>
            <div className="cj-index-caption">
              Illustrative overall curiosity indicator
            </div>
          </section>

          <section className="cj-stats-grid" aria-label="Curiosity statistics">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </section>

          <div className="cj-section-divider">
            <button
              type="button"
              className={`cj-down-button ${expanded ? "" : "cj-rotated"}`}
              aria-label={expanded ? "Collapse dimensions" : "Expand dimensions"}
              aria-expanded={expanded}
              onClick={() => setExpanded((previous) => !previous)}
            >
              <Icon type="down" size={21} />
            </button>
          </div>

          <section>
            <h2 className="cj-section-title">Curiosity dimensions</h2>
            <p className="cj-section-description">
              Select a dimension to explore its meaning.
            </p>

            {expanded && (
              <div className="cj-dimensions">
                {dimensions.map((dimension) => (
                  <DimensionRow
                    key={dimension.name}
                    {...dimension}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="cj-insight">
            <div className="cj-insight-heading">
              <span className="cj-insight-icon">
                <Icon type="curiosity" size={17} />
              </span>
              <span>AI Mentor Learning Insight</span>
            </div>

            <p className="cj-insight-text">
              You are demonstrating strong problem-detection curiosity. Your
              next opportunity is to connect concepts across software
              architecture and automated testing.
            </p>

            <p className="cj-disclaimer">
              Illustrative insight, not a real student evaluation.
            </p>

            <h3 className="cj-challenge-title">
              Your next curiosity challenge
            </h3>
            <p className="cj-challenge-text">
              What could go wrong if two users update the same database record
              simultaneously?
            </p>

            <button
              type="button"
              className="cj-mentor-button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("open-ai-mentor", {
                    detail: {
                      prompt:
                        "What could go wrong if two users update the same database record simultaneously?",
                    },
                  })
                )
              }
            >
              Explore with AI Mentor
              <Icon type="arrow" size={16} />
            </button>
          </section>
        </section>
      </main>
    </div>
  );
}
