import React from "react";
import "./CuriosityDashboard.css";

export default function CuriosityDashboard() {
  return (
    <main className="curiosity-page">
      <section className="curiosity-card">

        {/* Only Two Navigation Buttons */}
        <nav
          className="curiosity-downloads"
          aria-label="Dashboard navigation"
        >
          <a
            className="curiosity-download-button curiosity-download-button-primary"
            href="/assessmentcomponent"
          >
            AssessmentComponent.jsx
          </a>

          <a
            className="curiosity-download-button"
            href="/curiositydashboard"
          >
            CuriosityDashboard.jsx
          </a>
        </nav>

      </section>
    </main>
  );
}