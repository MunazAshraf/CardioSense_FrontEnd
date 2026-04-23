import { Link } from "react-router-dom";
import "../assets/home.css";

const EcgIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M3 12h3l2-7 4 14 3-10 2 3h4" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HeartIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L4 5v6c0 5.25 3.5 10.15 8 11.35C16.5 21.15 20 16.25 20 11V5l-8-3z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M8.5 12l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BoltIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BrainIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M9.5 2C7 2 5 4 5 6.5c0 .7.15 1.36.43 1.95C4.57 9.1 4 10.25 4 11.5 4 13.43 5.2 15.08 6.9 15.72A3.5 3.5 0 0010 19h4a3.5 3.5 0 003.1-3.28C18.8 15.08 20 13.43 20 11.5c0-1.25-.57-2.4-1.43-3.05C18.85 7.86 19 7.2 19 6.5 19 4 17 2 14.5 2c-.96 0-1.86.3-2.5.8-.64-.5-1.54-.8-2.5-.8z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M12 2v17M9 8h-.5M15 8h.5M9 13h-.5M15 13h.5" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M4 20V14M9 20V8M14 20V12M19 20V4" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round"/>
  </svg>
);

const features = [
  {
    icon: <ShieldIcon />,
    label: "Accurate predictions",
    desc: "Trained on clinical datasets, delivering high-precision cardiovascular risk scores from 13 standard health metrics.",
    accent: "accent-red",
  },
  {
    icon: <BoltIcon />,
    label: "Instant results",
    desc: "Real-time inference returns a complete risk assessment with feature attribution in under 3 seconds.",
    accent: "accent-blue",
  },
  {
    icon: <BrainIcon />,
    label: "Explainable AI",
    desc: "Every prediction shows feature importance so clinicians understand exactly what drives the risk score.",
    accent: "accent-green",
  },
  {
    icon: <ChartIcon />,
    label: "Privacy-first",
    desc: "No data stored or shared. All inference runs server-side with full end-to-end encryption.",
    accent: "accent-amber",
  },
];

const steps = [
  {
    n: "01",
    title: "Enter health data",
    desc: "Fill in 13 clinical features — age, blood pressure, cholesterol, ECG results, and more.",
  },
  {
    n: "02",
    title: "Model runs inference",
    desc: "Our trained classifier processes inputs and computes a probabilistic cardiovascular risk score.",
  },
  {
    n: "03",
    title: "Review your report",
    desc: "See your risk level, key contributing factors, and recommended next steps — instantly.",
  },
];

const stats = [
  { value: "94%", label: "Model accuracy" },
  { value: "<3s", label: "Response time" },
  { value: "13", label: "Clinical features" },
  { value: "100%", label: "Private & secure" },
];

export default function Home() {
  return (
    <div className="hp-root">

      {/* ── HERO ── */}
      <section className="hp-hero">
        <div className="hp-hero-bg">
          <div className="hp-pulse hp-pulse-1" />
          <div className="hp-pulse hp-pulse-2" />
          <div className="hp-pulse hp-pulse-3" />
        </div>

        <div className="hp-hero-inner">
          <div className="hp-badge">
            <EcgIcon />
            Powered by machine learning
          </div>

          <h1 className="hp-h1">
            AI-Based <span className="hp-h1-accent">Heart Disease</span>
            <br />Prediction System
          </h1>

          <p className="hp-hero-sub">
            Analyze patient health data to predict cardiovascular risk using advanced
            machine learning. Get clinical-grade insights in seconds.
          </p>

          <div className="hp-hero-btns">
            <Link to="/prediction" className="hp-btn-primary">
              <HeartIcon size={16} />
              Start prediction
            </Link>
            <Link to="/about" className="hp-btn-outline">
              Learn how it works
            </Link>
          </div>

          {/* Animated ECG line */}
          <svg className="hp-ecg" viewBox="0 0 640 56" xmlns="http://www.w3.org/2000/svg">
            <path
              className="hp-ecg-path"
              d="M0,28 L60,28 L70,28 L80,10 L90,46 L100,5 L110,50 L120,28 L140,28
                 L160,28 L170,28 L180,10 L190,46 L200,5 L210,50 L220,28 L240,28
                 L260,28 L270,28 L280,10 L290,46 L300,5 L310,50 L320,28 L340,28
                 L360,28 L370,28 L380,10 L390,46 L400,5 L410,50 L420,28 L440,28
                 L460,28 L470,28 L480,10 L490,46 L500,5 L510,50 L520,28 L540,28
                 L560,28 L570,28 L580,10 L590,46 L600,5 L610,50 L620,28 L640,28"
              fill="none"
            />
          </svg>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="hp-stats">
        {stats.map((s) => (
          <div className="hp-stat" key={s.label}>
            <div className="hp-stat-val">{s.value}</div>
            <div className="hp-stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── FEATURES ── */}
      <section className="hp-section">
        <p className="hp-section-eyebrow">Features</p>
        <h2 className="hp-section-title">Why use our system?</h2>

        <div className="hp-cards">
          {features.map((f) => (
            <div className={`hp-card hp-card--${f.accent}`} key={f.label}>
              <div className="hp-card-icon">{f.icon}</div>
              <div className="hp-card-title">{f.label}</div>
              <div className="hp-card-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="hp-section">
        <p className="hp-section-eyebrow">How it works</p>
        <h2 className="hp-section-title">Three steps to your result</h2>

        <div className="hp-steps">
          {steps.map((s, i) => (
            <div className="hp-step" key={s.n}>
              <div className="hp-step-num">{s.n}</div>
              <div className="hp-step-body">
                <div className="hp-step-title">{s.title}</div>
                <div className="hp-step-desc">{s.desc}</div>
              </div>
              {i < steps.length - 1 && <div className="hp-step-line" />}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="hp-cta">
        <h2 className="hp-cta-title">Start your heart risk assessment</h2>
        <p className="hp-cta-sub">Free, instant, and fully private. Takes under 2 minutes.</p>
        <Link to="/prediction" className="hp-btn-primary">
          Begin prediction
        </Link>
        <p className="hp-disclaimer">
          For informational purposes only. Not a substitute for professional medical advice,
          diagnosis, or treatment.
        </p>
      </section>

    </div>
  );
}