
import { useMemo, useRef, useState } from "react";
import "./App.css";

import ActivityStatistics from "./components/ActivityStatistics.jsx";
import AIMentorInsight from "./components/AIMentorInsight.jsx";
import CuriosityDimensions from "./components/CuriosityDimensions.jsx";
import Header from "./components/Header.jsx";
import OverallResult from "./components/OverallResult.jsx";
import ScoringGuide from "./components/ScoringGuide.jsx";
import StudentInformation from "./components/StudentInformation.jsx";

const initialStudent = {
  name: "",
  studentId: "",
  course: "",
  cohort: "",
};

const initialDimensions = [
  {
    id: "exploratory",
    name: "Exploratory",
    score: 0,
    description: "Explores unfamiliar ideas, tools, and perspectives.",
  },
  {
    id: "analytical",
    name: "Analytical",
    score: 0,
    description: "Examines evidence and works through questions methodically.",
  },
  {
    id: "problem-detection",
    name: "Problem Detection",
    score: 0,
    description: "Identifies risks, missing requirements, and potential failures.",
  },
  {
    id: "concept-connections",
    name: "Concept Connections",
    score: 0,
    description: "Connects ideas across topics and applies learning in new contexts.",
  },
  {
    id: "question-progression",
    name: "Question Progression",
    score: 0,
    description: "Builds on initial questions to investigate ideas more deeply.",
  },
  {
    id: "reflective",
    name: "Reflective",
    score: 0,
    description: "Reflects on learning and uses feedback to guide next steps.",
  },
];

const initialStatistics = [
  { value: 0, label: "Questions explored" },
  { value: 0, label: "Concept connections" },
  { value: 0, label: "Problem scenarios" },
  { value: 6, label: "Curiosity dimensions" },
];

function App() {
  const [student, setStudent] = useState({ ...initialStudent });
  const [dimensions, setDimensions] = useState(
    initialDimensions.map((dimension) => ({ ...dimension }))
  );
  const [statistics] = useState(initialStatistics);
  const [mentorFeedback, setMentorFeedback] = useState("");

  const [copyStatus, setCopyStatus] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const isSavingRef = useRef(false);

  const curiosityIndex = useMemo(() => {
    if (dimensions.length === 0) return 0;

    const total = dimensions.reduce(
      (sum, dimension) => sum + Number(dimension.score || 0),
      0
    );

    return Math.round(total / dimensions.length);
  }, [dimensions]);

  function updateStudent(field, value) {
    setStudent((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateDimension(id, score) {
    setDimensions((current) =>
      current.map((dimension) =>
        dimension.id === id
          ? { ...dimension, score: Number(score) }
          : dimension
      )
    );
  }

  async function saveAllData() {
    if (isSavingRef.current) return;

    isSavingRef.current = true;
    setIsSaving(true);
    setSaveStatus("Saving...");
    setCopyStatus("");

    const report = {
      student,
      curiosityIndex,
      dimensions,
      statistics,
      mentorFeedback,
    };

    try {
      const response = await fetch("/api/save-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(report),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || result.message || "Unable to save report."
        );
      }

      setSaveStatus(
        `Report saved successfully. Total reports: ${
          result.reportCount ?? "unknown"
        }`
      );
    } catch (error) {
      console.error("Save failed:", error);
      setSaveStatus(error.message || "Unable to save report.");
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  }

  async function copyReport() {
    const report = [
      "MY CURIOSITY JOURNEY",
      `Student: ${student.name}`,
      `Student ID: ${student.studentId}`,
      `Course: ${student.course}`,
      `Learning cohort: ${student.cohort}`,
      `Curiosity Index: ${curiosityIndex}/100`,
      "",
      "ACTIVITY STATISTICS",
      ...statistics.map((item) => `${item.label}: ${item.value}`),
      "",
      "CURIOSITY DIMENSIONS",
      ...dimensions.map(
        (dimension) => `${dimension.name}: ${dimension.score}/100`
      ),
      "",
      "AI MENTOR LEARNING INSIGHT",
      mentorFeedback,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(report);
      setCopyStatus("Report copied to clipboard.");
    } catch (error) {
      console.error("Copy failed:", error);
      setCopyStatus("Could not copy the report. Check clipboard permissions.");
    }
  }

  return (
    <div className="app">
      <Header />

      <main className="dashboard">
        <div className="dashboard-sections">
          <StudentInformation
            student={student}
            onChange={updateStudent}
          />

          <CuriosityDimensions
            dimensions={dimensions}
            onChange={updateDimension}
          />

          <OverallResult score={curiosityIndex} />

          <ActivityStatistics statistics={statistics} />

          <AIMentorInsight
            value={mentorFeedback}
            onChange={setMentorFeedback}
          />

          <ScoringGuide score={curiosityIndex} />
        </div>

        <div className="report-actions">
          <button
            className="button button-primary"
            onClick={saveAllData}
            type="button"
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save All Data"}
          </button>

          <button
            className="button"
            onClick={copyReport}
            type="button"
          >
            Copy Report
          </button>
        </div>

        <p className="copy-status" aria-live="polite">
          {saveStatus || copyStatus}
        </p>

        <footer className="footer">
          <span>Transflower Learning</span>
          <span className="footer-divider" aria-hidden="true">·</span>
          Learn deeply. Demonstrate clearly.
        </footer>
      </main>
    </div>
  );
}

export default App;
