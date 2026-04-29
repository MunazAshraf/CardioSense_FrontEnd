import { Link } from "react-router-dom";
import { useState } from "react";
import "../assets/home.css";
import heroBg from '../assets/hero.jpg'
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

const ChevronIcon = ({ open }) => (
  <svg
    width="18" height="18" viewBox="0 0 24 24" fill="none"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}
  >
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"/>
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

const diseases = [
  {
    id: 1,
    heading: "Coronary Artery Disease (CAD)",
    tag: "Most Common",
    text: "Coronary artery disease occurs when the major blood vessels supplying the heart become damaged or diseased. Cholesterol-containing deposits (plaque) in the arteries and inflammation are usually to blame. Over time, plaque buildup narrows the coronary arteries, decreasing blood flow to the heart. A reduced blood flow can cause chest pain (angina), shortness of breath, and other symptoms. A complete blockage can cause a heart attack. CAD is the most common form of heart disease and a leading cause of death worldwide.",
  },
  {
    id: 2,
    heading: "Heart Failure",
    tag: "Chronic Condition",
    text: "Heart failure, also known as congestive heart failure, occurs when the heart muscle doesn't pump blood as well as it should. When this happens, blood often backs up and fluid can build up in the lungs, causing shortness of breath. Certain heart conditions gradually leave the heart too weak or stiff to fill and pump efficiently. These conditions include narrowed arteries in the heart (coronary artery disease) and high blood pressure. Proper treatment can improve the signs and symptoms and may help some people live longer.",
  },
  {
    id: 3,
    heading: "Arrhythmia",
    tag: "Electrical Disorder",
    text: "A heart arrhythmia is an irregular heartbeat. Heart rhythm problems (arrhythmias) occur when the electrical signals that coordinate the heart's beats don't work properly. The faulty signaling causes the heart to beat too fast (tachycardia), too slow (bradycardia) or irregularly. Heart arrhythmias may feel like a fluttering or racing heart and may be harmless. However, some heart arrhythmias may cause bothersome — sometimes even life-threatening — signs and symptoms. Atrial fibrillation is one of the most common types of arrhythmia.",
  },
  {
    id: 4,
    heading: "Hypertension (High Blood Pressure)",
    tag: "Silent Killer",
    text: "Hypertension is a condition in which the force of the blood against the artery walls is too high. Usually hypertension is defined as blood pressure above 140/90, and is considered severe if the pressure is above 180/120. High blood pressure often has no symptoms. Over time, if untreated, it can cause health conditions, such as heart disease and stroke. Blood pressure is determined by the amount of blood your heart pumps and the amount of resistance to blood flow in your arteries. The more blood your heart pumps and the narrower your arteries, the higher your blood pressure.",
  },
  {
    id: 5,
    heading: "Valvular Heart Disease",
    tag: "Structural",
    text: "Valvular heart disease occurs when any of the four heart valves — mitral, aortic, tricuspid or pulmonary — aren't working properly. Heart valves have flaps (leaflets) that open and close with each heartbeat, guiding blood flow through the heart's four chambers and out to the body and lungs. Problems with valves include stenosis (narrowing), regurgitation (leaking), or prolapse (improper closing). It may be present at birth or caused by infection, disease or damage. Treatment depends on the type and severity, ranging from monitoring to surgery.",
  },
  {
    id: 6,
    heading: "Cardiomyopathy",
    tag: "Muscle Disease",
    text: "Cardiomyopathy is a disease of the heart muscle that makes it harder for the heart to pump blood to the rest of the body. Cardiomyopathy can lead to heart failure. The main types of cardiomyopathy include dilated, hypertrophic and restrictive cardiomyopathy. Treatment — which might include medications, surgically implanted devices or, in severe cases, a heart transplant — depends on which type of cardiomyopathy you have and how serious it is. Genetic factors, high blood pressure, infections, and certain medications can all contribute to its development.",
  },
  {
    id: 7,
    heading: "Atherosclerosis",
    tag: "Arterial Buildup",
    text: "Atherosclerosis is a disease in which plaque builds up inside the arteries. Arteries are blood vessels that carry oxygen-rich blood to the heart and other parts of the body. Plaque is made up of fat, cholesterol, calcium, and other substances found in the blood. Over time, plaque hardens and narrows the arteries, limiting the flow of oxygen-rich blood to the organs and other parts of the body. Atherosclerosis can affect any artery in the body, including arteries in the heart, brain, arms, legs, pelvis, and kidneys. As a result, different diseases may develop based on which arteries are affected.",
  },
  {
    id: 8,
    heading: "Peripheral Artery Disease (PAD)",
    tag: "Circulation",
    text: "Peripheral artery disease (also called peripheral arterial disease) is a common circulatory problem in which narrowed arteries reduce blood flow to the limbs. When you develop peripheral artery disease (PAD), your extremities — usually your legs — don't receive enough blood flow to keep up with demand. This causes symptoms, most notably leg pain when walking (claudication). Peripheral artery disease is also likely to be a sign of a more widespread accumulation of fatty deposits in the arteries (atherosclerosis). This condition may be reducing blood flow to your heart and brain, as well as your legs.",
  },
];

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className={`acc-item${isOpen ? " acc-item--open" : ""}`}>
      <button className="acc-trigger" onClick={onToggle} aria-expanded={isOpen}>
        <div className="acc-trigger-left">
          <span className="acc-number">{String(item.id).padStart(2, "0")}</span>
          <span className="acc-heading">{item.heading}</span>
        </div>
        <div className="acc-trigger-right">
          <span className="acc-tag">{item.tag}</span>
          <span className="acc-chevron"><ChevronIcon open={isOpen} /></span>
        </div>
      </button>
      <div className="acc-body" style={{ maxHeight: isOpen ? "400px" : "0px" }}>
        <div className="acc-body-inner">
          <p className="acc-text">{item.text}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="hp-root">

      {/* ── HERO ── */}
      <section className="hp-hero">
  <div
    className="hp-hero-bg"
    style={{ backgroundImage: `url(${heroBg})` }}
  />
 
  {/* pulse rings */}
  <div className="hp-pulse hp-pulse-1" />
  <div className="hp-pulse hp-pulse-2" />
  <div className="hp-pulse hp-pulse-3" />
 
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

      {/* ── STATS — dark strip ── */}
      <div className="hp-stats">
        {stats.map((s) => (
          <div className="hp-stat" key={s.label}>
            <div className="hp-stat-val">{s.value}</div>
            <div className="hp-stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── FEATURES — diagonal split bg ── */}
      <section className="hp-section hp-section--features">
        <div className="hp-section-inner">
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
        </div>
      </section>

      {/* ── HOW IT WORKS — dark bg, horizontal timeline ── */}
      <section className="hp-section hp-section--how">
        <div className="hp-section-inner">
          <p className="hp-section-eyebrow hp-eyebrow--light">How it works</p>
          <h2 className="hp-section-title hp-title--light">Three steps to your result</h2>

          <div className="hp-steps-row">
            {steps.map((s, i) => (
              <div className="hp-step-card" key={s.n}>
                <div className="hp-step-card-num">{s.n}</div>
                <div className="hp-step-card-title">{s.title}</div>
                <div className="hp-step-card-desc">{s.desc}</div>
                {i < steps.length - 1 && <div className="hp-step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISEASE ACCORDION — off-white, editorial ── */}
      <section className="hp-section hp-section--accordion">
        <div className="hp-section-inner hp-accordion-inner">
          <div className="hp-accordion-header">
            <p className="hp-section-eyebrow">Medical knowledge</p>
            <h2 className="hp-section-title">Understanding cardiovascular<br />conditions</h2>
            <p className="hp-accordion-sub">
              Learn about the major heart diseases our model is trained to detect — their
              causes, symptoms, and clinical significance.
            </p>
          </div>

          <div className="hp-accordion">
            {diseases.map((item) => (
              <AccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — full-bleed red ── */}
      <section className="hp-cta">
        <div className="hp-cta-inner">
          <div className="hp-cta-icon">
            <HeartIcon size={36} />
          </div>
          <h2 className="hp-cta-title">Start your heart risk assessment</h2>
          <p className="hp-cta-sub">Free, instant, and fully private. Takes under 2 minutes.</p>
          <Link to="/prediction" className="hp-btn-cta">
            Begin prediction
          </Link>
          <p className="hp-disclaimer">
            For informational purposes only. Not a substitute for professional medical advice,
            diagnosis, or treatment.
          </p>
        </div>
      </section>

    </div>
  );
}