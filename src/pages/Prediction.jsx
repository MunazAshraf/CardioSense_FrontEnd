import { useState } from "react";
import "../assets/prediction.css";

const initialForm = {
  age: "", sex: "", cp: "", trtbps: "", chol: "", fbs: "",
  restecg: "", thalachh: "", exng: "", oldpeak: "", slp: "",
  caa: "", thall: "", target: "",
};

// Field-level validation rules
const fieldRules = {
  age:      { min: 1,   max: 117, label: "Age",                     msg: "Age must be between 1 and 117." },
  trtbps:   { min: 0,   max: 370, label: "Resting BP",              msg: "Resting BP must be between 0 and 370 mm Hg." },
  chol:     { min: 0,   max: 500, label: "Cholesterol",             msg: "Cholesterol must be between 0 and 500 mg/dl." },
  thalachh: { min: 0,   max: 600, label: "Max heart rate",          msg: "Max heart rate must be between 0 and 600 bpm." },
  oldpeak:  { min: 0.0, max: 8.0, label: "Oldpeak",                 msg: "Oldpeak must be between 0.0 and 8.0." },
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
      {
        id: "age", label: "Age", type: "number",
        placeholder: "e.g. 52", min: 1, max: 117,
      },
      {
        id: "sex", label: "Sex", type: "select",
        options: [
          { v: "1", l: "Male" },
          { v: "0", l: "Female" },
          { v: "1", l: "Trans man" },   // same value as Male
          { v: "0", l: "Trans woman" }, // same value as Female
        ],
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
      {
        id: "trtbps", label: "Resting BP (mm Hg)", type: "number",
        placeholder: "e.g. 120", min: 0, max: 370,
      },
      {
        id: "chol", label: "Cholesterol (mg/dl)", type: "number",
        placeholder: "e.g. 200", min: 0, max: 500,
      },
      {
        // Changed from number input to Yes/No dropdown
        id: "fbs", label: "Fasting blood sugar > 120 mg/dl", type: "select",
        options: [
          { v: "1", l: "Yes" },
          { v: "0", l: "No" },
        ],
      },
      {
        id: "restecg", label: "Resting ECG result", type: "select",
        options: [
          { v: "0", l: "Normal" }, { v: "1", l: "ST-T wave abnormality" },
          { v: "2", l: "Left ventricular hypertrophy" },
        ],
      },
      {
        id: "thalachh", label: "Max heart rate (thalach)", type: "number",
        placeholder: "e.g. 150", min: 0, max: 600,
      },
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
      {
        id: "oldpeak", label: "Oldpeak — ST depression", type: "number",
        placeholder: "e.g. 1.0", min: 0, max: 8.0, step: "0.1",
      },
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
  const [form, setForm]         = useState(initialForm);
  const [result, setResult]     = useState(null);
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [probability, setProbability] = useState(null);
  // Tracks which numeric fields have been blurred and have an error
  const [fieldErrors, setFieldErrors] = useState({});
  // Tracks which fields have been blurred — error MESSAGE only shows after blur
  const [touchedFields, setTouchedFields] = useState({});

  // Validate a single numeric field against its rule
  const validateField = (id, value) => {
    const rule = fieldRules[id];
    if (!rule || value === "") return "";
    const num = parseFloat(value);
    if (isNaN(num) || num < rule.min || num > rule.max) return rule.msg;
    return "";
  };

  const handle = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setResult(null);
    setError("");
    // Validate immediately on every keystroke so the tick never appears for invalid values.
    // Only surface the error message itself after blur (handled in handleBlur).
    const msg = validateField(id, value);
    setFieldErrors((prev) => ({ ...prev, [id]: msg }));
  };

  // Show inline error MESSAGE only when the field loses focus
  const handleBlur = (e) => {
    const { id } = e.target;
    setTouchedFields((prev) => ({ ...prev, [id]: true }));
  };

  const filled = Object.entries(form)
    .filter(([k]) => k !== "target")
    .filter(([, v]) => v !== "").length;
  const total = 13;
  const progress = Math.round((filled / total) * 100);

  const validate = () => {
    const required = ["age","sex","cp","trtbps","chol","fbs","restecg","thalachh","exng","oldpeak","slp","caa","thall"];
    if (!required.every((k) => form[k] !== "")) return false;
    // Also run range checks on all numeric fields
    return Object.keys(fieldRules).every((id) => validateField(id, form[id]) === "");
  };

  const predict = async () => {
    // Run all field validations and surface errors
    const newErrors = {};
    const newTouched = {};
    Object.keys(fieldRules).forEach((id) => {
      newErrors[id] = validateField(id, form[id]);
      newTouched[id] = true;
    });
    setFieldErrors(newErrors);
    setTouchedFields(newTouched);

    if (!validate()) {
      setError("Please fix the highlighted errors and fill all required fields before predicting.");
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
      console.log(data);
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
    setFieldErrors({});
    setTouchedFields({});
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
              <h1 className="pd-main-title">Cardiovascular Risk Evaluation</h1>
            </div>
            <button className="pd-reset-btn" onClick={reset}>Clear all</button>
          </div>

          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="pd-section">
              <div className="pd-section-header">
                <span className="pd-section-label">{sec.label}</span>
              </div>
              <div className="pd-fields">
                {sec.fields.map((field) => {
                  const hasError = !!fieldErrors[field.id];          // invalid value (hides tick immediately)
                  const showError = hasError && !!touchedFields[field.id]; // show message only after blur
                  const isFilled = form[field.id] !== "";

                  return (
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
                            className={`pd-select ${isFilled ? "pd-select--filled" : ""}`}
                          >
                            <option value="">Select…</option>
                            {field.options.map((o) => (
                              <option key={o.l} value={o.v}>{o.l}</option>
                            ))}
                          </select>
                          <span className="pd-select-arrow">▾</span>
                          {isFilled && (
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
                            onBlur={handleBlur}
                            className={`pd-input ${isFilled ? "pd-input--filled" : ""} ${showError ? "pd-input--error" : ""}`}
                          />
                          {isFilled && !hasError && (
                            <span className="pd-field-check"><CheckIcon /></span>
                          )}
                          {showError && (
                            <span className="pd-field-check pd-field-check--error"><WarnIcon /></span>
                          )}
                        </div>
                      )}

                      {/* Inline field error message — only after blur */}
                      {showError && (
                        <p className="pd-field-error">
                          <WarnIcon /> {fieldErrors[field.id]}
                        </p>
                      )}

                      {/* Allowed range hint when no error message is showing */}
                      {!showError && fieldRules[field.id] && (
                        <p className="pd-field-hint">
                          Allowed range: {fieldRules[field.id].min} – {fieldRules[field.id].max}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Global error */}
          {error && (
            <div className="pd-error">
              <WarnIcon />
              {error}
            </div>
          )}

          {/* Result */}
          {result !== null && (() => {
  const confidence = result === 1
    ? probability
    : (100 - probability).toFixed(1);
  const confidenceLabel = result === 1 ? "High Risk" : "Low Risk";

  return (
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
        <p>Model Confidence: <strong>{confidence}%</strong> {confidenceLabel}</p>
      </div>
      <div className="pd-result-badge">
        {result === 1 ? "High risk" : "Low risk"}
      </div>
    </div>
  );
})()}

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
                <>Predict risk</>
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