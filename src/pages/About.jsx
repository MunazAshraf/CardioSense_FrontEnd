import "../assets/about.css";

const HeartIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const BrainIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path d="M9.5 2C7 2 5 4 5 6.5c0 .7.15 1.36.43 1.95C4.57 9.1 4 10.25 4 11.5 4 13.43 5.2 15.08 6.9 15.72A3.5 3.5 0 0010 19h4a3.5 3.5 0 003.1-3.28C18.8 15.08 20 13.43 20 11.5c0-1.25-.57-2.4-1.43-3.05C18.85 7.86 19 7.2 19 6.5 19 4 17 2 14.5 2c-.96 0-1.86.3-2.5.8-.64-.5-1.54-.8-2.5-.8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M12 2v17M9 8h-.5M15 8h.5M9 13h-.5M15 13h.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L4 5v6c0 5.25 3.5 10.15 8 11.35C16.5 21.15 20 16.25 20 11V5l-8-3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M8.5 12l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const GlobeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12 3c-2.5 3-4 5.5-4 9s1.5 6 4 9M12 3c2.5 3 4 5.5 4 9s-1.5 6-4 9M3 12h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path d="M4 20V14M9 20V8M14 20V12M19 20V4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const features = [
  {
    icon: <BrainIcon />,
    title: "ML & Deep Learning",
    desc: "Combines classical machine learning and deep learning techniques for superior predictive accuracy across diverse patient profiles.",
    accent: "ab-red",
  },
  {
    icon: <ClockIcon />,
    title: "Instant predictions",
    desc: "Real-time inference returns a complete risk assessment in under 3 seconds no waiting no lab delays.",
    accent: "ab-blue",
  },
  {
    icon: <ShieldIcon />,
    title: "Privacy-first design",
    desc: "All patient data is processed securely. No personally identifiable information is stored or shared.",
    accent: "ab-green",
  },
  {
    icon: <GlobeIcon />,
    title: "Web",
    desc: "Available as both a web application and making cardiovascular screening accessible anywhere.",
    accent: "ab-amber",
  },
  {
    icon: <ChartIcon />,
    title: "13 clinical markers",
    desc: "Analyzes age, cholesterol, BP, ECG results, thalassemia, ST depression and 8 more validated clinical features.",
    accent: "ab-purple",
  },
  {
    icon: <HeartIcon size={28} />,
    title: "Early intervention",
    desc: "Designed to flag high-risk individuals before symptoms worsen, enabling proactive clinical decisions.",
    accent: "ab-rose",
  },
];

const markers = [
  { code: "age", name: "Age" },
  { code: "sex", name: "Sex" },
  { code: "cp", name: "Chest pain type" },
  { code: "trtbps", name: "Resting BP" },
  { code: "chol", name: "Cholesterol" },
  { code: "fbs", name: "Fasting blood sugar" },
  { code: "restecg", name: "Resting ECG" },
  { code: "thalach", name: "Max heart rate" },
  { code: "exang", name: "Exercise angina" },
  { code: "oldpeak", name: "ST depression" },
  { code: "slope", name: "ST slope" },
  { code: "ca", name: "Major vessels" },
  { code: "thal", name: "Thalassemia" },
];

const stats = [
  { val: "94%", lbl: "Model accuracy" },
  { val: "13", lbl: "Clinical markers" },
  { val: "<3s", lbl: "Prediction time" },
  { val: "2", lbl: "Platforms supported" },
];

export default function About() {
  return (
    <div className="ab-root">

      {/* ── HERO — dark split layout, left text / right stats panel ── */}
      <section className="ab-hero">

        {/* Left column — text */}
        <div className="ab-hero-left">
          <div className="ab-hero-overline">
            <span className="ab-overline-line" />
            Cardiovascular AI research
          </div>

          <h1 className="ab-h1">
            Making<br />
            Heart Disease<br />
            <em>Prediction</em><br />
            Accessible
          </h1>

          <p className="ab-hero-sub">
            Cardiovascular diseases remain the leading cause of mortality worldwide.
            We built an intelligent prediction system using ML and Deep Learning to
            bring fast, cost-effective and accurate cardiac risk assessment
            to both clinical environments and everyday users.
          </p>

          <a href="/prediction" className="ab-hero-cta">
            Try the predictor →
          </a>
        </div>

        {/* Right column — dark panel with stats + ECG */}
        <div className="ab-hero-right">
          <div className="ab-hero-panel">

            <div className="ab-panel-label">System performance</div>

            <div className="ab-panel-stats">
              {stats.map((s) => (
                <div className="ab-panel-stat" key={s.lbl}>
                  <div className="ab-panel-stat-val">{s.val}</div>
                  <div className="ab-panel-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>

            <div className="ab-panel-divider" />

            {/* ECG inside dark panel */}
            <svg className="ab-panel-ecg" viewBox="0 0 400 44" xmlns="http://www.w3.org/2000/svg">
              <path
                className="ab-panel-ecg-path"
                d="M0,22 L40,22 L48,22 L54,6 L60,38 L66,1 L72,43 L78,22
                   L100,22 L118,22 L124,6 L130,38 L136,1 L142,43 L148,22
                   L170,22 L188,22 L194,6 L200,38 L206,1 L212,43 L218,22
                   L240,22 L258,22 L264,6 L270,38 L276,1 L282,43 L288,22
                   L310,22 L330,22 L336,6 L342,38 L348,1 L354,43 L360,22 L400,22"
                fill="none"
              />
            </svg>

            <div className="ab-panel-footer">
              <span className="ab-panel-dot" />
              Model active · Real-time inference
            </div>
          </div>
        </div>

      </section>

      {/* ── MISSION ── */}
      <section className="ab-section ab-mission">
        <div className="ab-section-inner ab-mission-grid">
          <div className="ab-mission-text">
            <p className="ab-eyebrow">Our mission</p>
            <h2 className="ab-h2">
              Clinical-grade insights,<br />without the clinic
            </h2>
            <p className="ab-body">
              Traditional cardiac assessment requires laboratory tests, specialist consultation,
              and clinical evaluation costly, time-consuming and inaccessible for millions.
              Our system changes that.
            </p>
            <p className="ab-body">
              By training on validated medical datasets and integrating 13 standard health
              parameters, we deliver probabilistic risk scores that rival clinical-grade
              assessments in seconds on any device.
            </p>
            <div className="ab-mission-pills">
              <span className="ab-pill ab-pill--red">Heart Attack Dataset</span>
              <span className="ab-pill ab-pill--blue">ML + Deep Learning</span>
              <span className="ab-pill ab-pill--green">Android &amp; Web</span>
            </div>
          </div>

          <div className="ab-mission-card">
            <div className="ab-mission-card-header">
              <HeartIcon size={16} />
              Risk assessment output
            </div>
            <div className="ab-mission-card-body">
              <div className="ab-mock-gauge">
                <svg viewBox="0 0 120 70" width="120" height="70">
                  <path d="M10,60 A50,50 0 0,1 110,60" fill="none" stroke="#f5dcdc" strokeWidth="10" strokeLinecap="round"/>
                  <path d="M10,60 A50,50 0 0,1 110,60" fill="none" stroke="#b91c1c" strokeWidth="10"
                    strokeLinecap="round" strokeDasharray="157" strokeDashoffset="60"/>
                  <text x="60" y="56" textAnchor="middle" fontSize="18" fill="#1a0a0a" fontFamily="Georgia,serif" fontWeight="400">62%</text>
                  <text x="60" y="67" textAnchor="middle" fontSize="7" fill="#8b6060" fontFamily="Helvetica Neue,sans-serif">risk score</text>
                </svg>
              </div>
              <div className="ab-mock-result ab-mock-result--high">
                <span className="ab-mock-dot" />
                Elevated cardiovascular risk detected
              </div>
              <div className="ab-mock-features">
                {["Age: 58", "Chol: 271 mg/dl", "Max HR: 112 bpm", "Oldpeak: 2.4"].map((f) => (
                  <div className="ab-mock-feature" key={f}>
                    <span className="ab-mock-feature-bar" />
                    {f}
                  </div>
                ))}
              </div>
              <div className="ab-mock-footer">
                Generated in 1.2s · ML model v3.1
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="ab-section ab-features-section">
        <div className="ab-section-inner">
          <p className="ab-eyebrow ab-center">System capabilities</p>
          <h2 className="ab-h2 ab-center">Built for real clinical value</h2>
          <div className="ab-features">
            {features.map((f) => (
              <div className={`ab-feat ab-feat--${f.accent}`} key={f.title}>
                <div className="ab-feat-icon">{f.icon}</div>
                <div className="ab-feat-title">{f.title}</div>
                <div className="ab-feat-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARKERS ── */}
      <section className="ab-section ab-markers-section">
        <div className="ab-section-inner ab-markers-inner">
          <div className="ab-markers-left">
            <p className="ab-eyebrow">Input parameters</p>
            <h2 className="ab-h2">13 validated<br />clinical markers</h2>
            <p className="ab-body">
              Every prediction draws on a carefully selected set of standard health
              parameters the same data used in landmark cardiovascular studies
              ensuring clinically meaningful outputs.
            </p>
          </div>
          <div className="ab-markers-grid">
            {markers.map((m, i) => (
              <div className="ab-marker" key={m.code} style={{ animationDelay: `${i * 0.04}s` }}>
                <span className="ab-marker-code">{m.code}</span>
                <span className="ab-marker-name">{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOAL ── */}
      <section className="ab-cta-section">
        <div className="ab-cta-inner">
          <div className="ab-cta-heart">
            <HeartIcon size={36} />
          </div>
          <h2 className="ab-cta-title">
            Our goal is to make cardiac care<br />
            <em>proactive, not reactive</em>
          </h2>
          <p className="ab-cta-sub">
            By surfacing risk before symptoms worsen, our system empowers patients and
            clinicians to act earlier reducing hospitalizations, improving outcomes
            and making preventive cardiology accessible to all.
          </p>
          <div className="ab-cta-btns">
            <a href="/prediction" className="ab-btn-primary">Try the predictor</a>
            <a href="/" className="ab-btn-outline">Back to home</a>
          </div>
          <p className="ab-cta-disclaimer">
            For informational purposes only. Not a substitute for professional medical advice, diagnosis or treatment.
          </p>
        </div>
      </section>

    </div>
  );
}