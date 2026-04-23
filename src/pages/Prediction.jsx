import { useState } from "react";
import "../assets/prediction.css";

const initialForm = {
  age: "", sex: "", cp: "", trtbps: "", chol: "", fbs: "",
  restecg: "", thalachh: "", exng: "", oldpeak: "", slp: "",
  caa: "", thall: "", target: "",
};

const HeartIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const EcgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M3 12h3l2-7 4 14 3-10 2 3h4" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const WarnIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const sections = [
  {
    id: "demo",
    label: "Demographics",
    fields: [
      { id: "age", label: "Age", type: "number", placeholder: "e.g. 52", min: 1, max: 120 },
      {
        id: "sex", label: "Sex", type: "select",
        options: [{ v: "1", l: "Male" }, { v: "0", l: "Female" }],
      },
    ],
  },
  {
    id: "cardiac",
    label: "Cardiac measurements",
    fields: [
      {
        id: "cp", label: "Chest pain type", type: "select",
        options: [
          { v: "1", l: "Typical angina" }, { v: "2", l: "Atypical angina" },
          { v: "3", l: "Non-anginal pain" }, { v: "4", l: "Asymptomatic" },
        ],
      },
      { id: "trtbps", label: "Resting BP (mm Hg)", type: "number", placeholder: "e.g. 120", min: 80, max: 220 },
      { id: "chol", label: "Cholesterol (mg/dl)", type: "number", placeholder: "e.g. 200", min: 100, max: 600 },
      { id: "fbs", label: "Fasting blood sugar (mg/dl)", type: "number", placeholder: "e.g. 100" },
      {
        id: "restecg", label: "Resting ECG result", type: "select",
        options: [
          { v: "0", l: "Normal" }, { v: "1", l: "ST-T wave abnormality" },
          { v: "2", l: "Left ventricular hypertrophy" },
        ],
      },
      { id: "thalachh", label: "Max heart rate (thalach)", type: "number", placeholder: "e.g. 150", min: 60, max: 220 },
    ],
  },
  {
    id: "exercise",
    label: "Exercise indicators",
    fields: [
      {
        id: "exng", label: "Exercise-induced angina", type: "select",
        options: [{ v: "1", l: "Yes" }, { v: "0", l: "No" }],
      },
      { id: "oldpeak", label: "Oldpeak — ST depression", type: "number", placeholder: "e.g. 1.0", min: 0, max: 10, step: "0.1" },
      {
        id: "slp", label: "Slope of peak ST segment", type: "select",
        options: [{ v: "0", l: "Upsloping" }, { v: "1", l: "Flat" }, { v: "2", l: "Downsloping" }],
      },
      {
        id: "caa", label: "Major vessels colored (0–3)", type: "select",
        options: [{ v: "0", l: "0" }, { v: "1", l: "1" }, { v: "2", l: "2" }, { v: "3", l: "3" }],
      },
      {
        id: "thall", label: "Thalassemia status", type: "select",
        options: [
          { v: "0", l: "Null" }, { v: "1", l: "Fixed defect" },
          { v: "2", l: "Normal" }, { v: "3", l: "Reversible defect" },
        ],
      },
      {
        id: "target", label: "Known outcome (optional)", type: "select",
        options: [{ v: "0", l: "Low risk" }, { v: "1", l: "High risk" }],
      },
    ],
  },
];

export default function Prediction() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [probability, setProbability] = useState(null);

  const handle = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
    setResult(null);
    setError("");
  };

  const filled = Object.entries(form)
    .filter(([k]) => k !== "target")
    .filter(([, v]) => v !== "").length;
  const total = 13;
  const progress = Math.round((filled / total) * 100);

  const validate = () => {
    const required = ["age","sex","cp","trtbps","chol","fbs","restecg","thalachh","exng","oldpeak","slp","caa","thall"];
    return required.every((k) => form[k] !== "");
  };

  const predict = async () => {
    if (!validate()) {
      setError("Please fill all required fields before predicting.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data.prediction);
      setProbability(data.probability);
    } catch (err) {
      setError("Could not connect to prediction server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm(initialForm);
    setResult(null);
    setError("");
  };

  return (
    <div className="pd-root">

      {/* Left panel */}
      <aside className="pd-sidebar">
        <div className="pd-sidebar-inner">
          <div className="pd-logo">
            <HeartIcon size={22} className="pd-logo-icon" />
            <span>CardioAI</span>
          </div>

          <div className="pd-sidebar-hero">
            <svg className="pd-ecg-svg" viewBox="0 0 260 60" xmlns="http://www.w3.org/2000/svg">
              <path
                className="pd-ecg-line"
                d="M0,30 L30,30 L38,30 L44,12 L50,48 L56,4 L62,52 L68,30 L84,30
                   L94,30 L100,12 L106,48 L112,4 L118,52 L124,30 L140,30
                   L150,30 L156,12 L162,48 L168,4 L174,52 L180,30 L200,30
                   L210,30 L216,12 L222,48 L228,4 L234,52 L240,30 L260,30"
                fill="none"
              />
            </svg>

            <p className="pd-sidebar-title">Heart Disease<br />Risk Assessment</p>
            <p className="pd-sidebar-sub">
              13 clinical markers analyzed by our machine learning model to estimate
              cardiovascular risk with 94% accuracy.
            </p>
          </div>

          {/* Progress */}
          <div className="pd-progress-block">
            <div className="pd-progress-row">
              <span className="pd-progress-label">Form completion</span>
              <span className="pd-progress-pct">{progress}%</span>
            </div>
            <div className="pd-progress-track">
              <div className="pd-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="pd-progress-sub">{filled} of {total} fields filled</div>
          </div>

          {/* Sections nav */}
          <nav className="pd-nav">
            {sections.map((s) => {
              const sectionFilled = s.fields.every((f) => f.id === "target" || form[f.id] !== "");
              return (
                <a key={s.id} href={`#${s.id}`} className="pd-nav-item">
                  <span className={`pd-nav-dot ${sectionFilled ? "pd-nav-dot--done" : ""}`} />
                  {s.label}
                </a>
              );
            })}
          </nav>

          <p className="pd-disclaimer">
            For informational use only. Not a substitute for medical advice.
          </p>
        </div>
      </aside>

      {/* Main form */}
      <main className="pd-main">
        <div className="pd-main-inner">

          <div className="pd-main-header">
            <div>
              <p className="pd-main-eyebrow">
                <EcgIcon /> Patient data entry
              </p>
              <h1 className="pd-main-title">Clinical Assessment Form</h1>
            </div>
            <button className="pd-reset-btn" onClick={reset}>Clear all</button>
          </div>

          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="pd-section">
              <div className="pd-section-header">
                <span className="pd-section-label">{sec.label}</span>
              </div>
              <div className="pd-fields">
                {sec.fields.map((field) => (
                  <div
                    key={field.id}
                    className={`pd-field ${
                      field.id === "restecg" || field.id === "thalachh" ? "pd-field--wide" : ""
                    }`}
                  >
                    <label className="pd-label" htmlFor={field.id}>
                      {field.label}
                      {field.id !== "target" && <span className="pd-req">*</span>}
                    </label>

                    {field.type === "select" ? (
                      <div className="pd-select-wrap">
                        <select
                          id={field.id}
                          value={form[field.id]}
                          onChange={handle}
                          className={`pd-select ${form[field.id] !== "" ? "pd-select--filled" : ""}`}
                        >
                          <option value="">Select…</option>
                          {field.options.map((o) => (
                            <option key={o.v} value={o.v}>{o.l}</option>
                          ))}
                        </select>
                        <span className="pd-select-arrow">▾</span>
                        {form[field.id] !== "" && (
                          <span className="pd-field-check"><CheckIcon /></span>
                        )}
                      </div>
                    ) : (
                      <div className="pd-input-wrap">
                        <input
                          id={field.id}
                          type={field.type}
                          min={field.min}
                          max={field.max}
                          step={field.step || undefined}
                          placeholder={field.placeholder}
                          value={form[field.id]}
                          onChange={handle}
                          className={`pd-input ${form[field.id] !== "" ? "pd-input--filled" : ""}`}
                        />
                        {form[field.id] !== "" && (
                          <span className="pd-field-check"><CheckIcon /></span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Error */}
          {error && (
            <div className="pd-error">
              <WarnIcon />
              {error}
            </div>
          )}

          {/* Result */}
          {result !== null && (
  <div className={`pd-result pd-result--${result === 1 ? "high" : "low"}`}>
    <div className="pd-result-icon">
      {result === 1 ? <HeartIcon size={28} /> : <CheckIcon />}
    </div>
    <div className="pd-result-body">
      <p className="pd-result-title">
        {result === 1 ? "Elevated cardiovascular risk" : "Lower cardiovascular risk"}
      </p>
      <p className="pd-result-sub">
        {result === 1
          ? "This profile shows elevated risk indicators. Further clinical evaluation and specialist consultation is strongly recommended."
          : "This profile shows lower-risk indicators. Continued healthy habits and routine monitoring are advised."}
      </p>
      {probability !== null && (
        <p className="pd-result-prob">
          Model confidence: <strong>{probability}%</strong>
        </p>
      )}
    </div>
    <div className="pd-result-badge">
      {result === 1 ? "High risk" : "Low risk"}
    </div>
  </div>
)}

          {/* Submit */}
          <div className="pd-submit-row">
            <button
              className={`pd-submit ${loading ? "pd-submit--loading" : ""}`}
              onClick={predict}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="pd-spinner" />
                  Analyzing…
                </>
              ) : (
                <>
                  Predict risk
                </>
              )}
            </button>
            <p className="pd-submit-note">
              Results are generated instantly using our trained ML classifier.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}