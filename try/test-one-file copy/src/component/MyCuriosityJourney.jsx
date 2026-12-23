import React from "react";

export default function MyCuriosityJourney() {
  const stats = [
    { value: 126, label: "Questions explored", icon: "messages" },
    { value: 18, label: "Concept connections", icon: "connections" },
    { value: 12, label: "Problem scenarios", icon: "search" },
    { value: 6, label: "Curiosity dimensions", icon: "brain" },
  ];

  const Icon = ({ type, size = 20 }) => {
    const common = {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };

    const icons = {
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
          <path d="M12 4a4 4 0 0 1 7 3 4 4 0 0 1 1 7 4 4 0 0 1-4 6h-4M12 4v16" />
        </>
      ),
    };

    return <svg {...common}>{icons[type]}</svg>;
  };

  return (
    <div className="my-curiosity">
      <style>{`
        .my-curiosity,
        .my-curiosity * {
          box-sizing: border-box;
        }

        .my-curiosity {
          width: 100%;
          padding: 10px;
          background: #fff;
          color: #171717;
          font-family: Inter, -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
        }

        .curiosity-container {
          width: 100%;
          max-width: 900px;
          margin: auto;
          padding: 20px;
          border: 1px solid #dedede;
          border-radius: 16px;
          background: #fff;
        }

        .curiosity-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 27px;
        }

        .curiosity-title {
          margin: 0 0 5px;
          font-size: 23px;
          font-weight: 650;
          letter-spacing: -0.5px;
        }

        .curiosity-subtitle {
          margin: 0;
          color: #737373;
          font-size: 14px;
        }

        .curiosity-status {
          flex-shrink: 0;
          padding: 5px 10px;
          border-radius: 20px;
          background: #dcfce7;
          color: #15803d;
          font-size: 12px;
          font-weight: 600;
        }

        .curiosity-index {
          margin-bottom: 27px;
        }

        .curiosity-eyebrow {
          margin-bottom: 8px;
          color: #737373;
          font-size: 13px;
        }

        .curiosity-index-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 7px;
        }

        .curiosity-index-value {
          color: #16a34a;
          font-size: 26px;
          font-weight: 700;
        }

        .curiosity-index-value span {
          margin-left: 4px;
          color: #737373;
          font-size: 19px;
          font-weight: 500;
        }

        .curiosity-brain {
          display: flex;
          color: #16a34a;
        }

        .curiosity-progress {
          height: 11px;
          overflow: hidden;
          border-radius: 20px;
          background: #f0f0f0;
        }

        .curiosity-progress-fill {
          width: 78%;
          height: 100%;
          border-radius: inherit;
          background: #16a34a;
        }

        .curiosity-caption {
          margin-top: 7px;
          color: #737373;
          font-size: 13px;
        }

        .curiosity-stats {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
        }

        .curiosity-stat-card {
          min-width: 0;
          min-height: 82px;
          padding: 14px;
          border: 1px solid #dedede;
          border-radius: 14px;
          background: #fff;
        }

        .curiosity-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .curiosity-stat-value {
          font-size: 21px;
          font-weight: 600;
          letter-spacing: -0.4px;
        }

        .curiosity-stat-icon {
          display: flex;
          color: #737373;
        }

        .curiosity-stat-label {
          color: #737373;
          font-size: 14px;
        }

        @media (max-width: 520px) {
          .curiosity-container {
            padding: 13px;
            border-radius: 13px;
          }

          .curiosity-title {
            font-size: 20px;
          }

          .curiosity-header {
            gap: 8px;
          }

          .curiosity-status {
            padding: 5px 7px;
            font-size: 10px;
          }

          .curiosity-stat-card {
            min-height: 78px;
            padding: 11px;
          }

          .curiosity-stat-label {
            font-size: 12px;
          }
        }
      `}</style>

      <div className="curiosity-container">
        <header className="curiosity-header">
          <div>
            <h1 className="curiosity-title">My Curiosity Journey</h1>
            <p className="curiosity-subtitle">
              Transflower Learning · TFLCcoMentor
            </p>
          </div>

          <span className="curiosity-status">Learning actively</span>
        </header>

        <section className="curiosity-index">
          <div className="curiosity-eyebrow">MY CURIOSITY INDEX</div>

          <div className="curiosity-index-line">
            <div className="curiosity-index-value">
              78 <span>/100</span>
            </div>

            <div className="curiosity-brain">
              <Icon type="brain" size={34} />
            </div>
          </div>

          <div
            className="curiosity-progress"
            role="progressbar"
            aria-label="My Curiosity Index"
            aria-valuenow={78}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="curiosity-progress-fill" />
          </div>

          <div className="curiosity-caption">
            Illustrative overall curiosity indicator
          </div>
        </section>

        <section className="curiosity-stats">
          {stats.map((stat) => (
            <div className="curiosity-stat-card" key={stat.label}>
              <div className="curiosity-stat-top">
                <span className="curiosity-stat-value">{stat.value}</span>
                <span className="curiosity-stat-icon">
                  <Icon type={stat.icon} />
                </span>
              </div>

              <div className="curiosity-stat-label">{stat.label}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}