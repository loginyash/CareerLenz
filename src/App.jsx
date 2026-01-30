import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Layers,
  BarChart,
  Target,
  Grid,
  ChevronRight,
  Database,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Shared Components ---

const NavBar = ({ activeView, onNav }) => (
  <nav className="nav-bar container">
    <div className="logo" onClick={() => onNav('landing')} style={{ cursor: 'pointer' }}>
      <div className="logo-icon"><Layers size={18} /></div>
      <span>CAREERLENZ</span>
    </div>
    <div className="nav-links">
      <span className="u-mono" style={{ color: '#a1a1aa' }}>v4.2.0</span>
      <a href="#" className="link-item">Methodology</a>
      <a href="#" className="link-item">Data Sources</a>
      <button className="btn btn-secondary" style={{ height: '36px', fontSize: '13px', padding: '0 16px' }} onClick={() => onNav('progress')}>
        Dashboard
      </button>
    </div>
  </nav>
);

// --- Views ---

const LandingPage = ({ onStart }) => (
  <div className="fade-in">
    <NavBar onNav={() => { }} />
    <section className="section hero-section text-center">
      <div className="container">
        <div className="fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="system-status-pill">
            <div className="status-dot"></div>
            Assessment Engine Active
          </div>

          <h1 className="hero-title">
            Precise career decisions,<br />
            driven by internal logic.
          </h1>
          <p className="hero-subtitle">
            A deterministic decision system that maps specific skills, education, and constraints to high-probability career trajectories.
          </p>

          <div className="hero-actions">
            <button onClick={onStart} className="btn btn-primary">
              Start Assessment <span className="btn-icon"><ArrowRight size={18} /></span>
            </button>
            <button className="btn btn-secondary">
              View Scoring Model
            </button>
          </div>
        </div>

        <div className="feature-grid fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="feature-item">
            <div className="feature-title">
              <Database size={18} className="feature-icon" />
              <span>Structured Data</span>
            </div>
            <p className="feature-desc">Inputs are verified against live market taxonomies to ensure statistical relevance.</p>
          </div>
          <div className="feature-item">
            <div className="feature-title">
              <BarChart size={18} className="feature-icon" />
              <span>Algorithmic Scoring</span>
            </div>
            <p className="feature-desc">Matches are calculated using a weighted multi-vector fitting algorithm, not a quiz.</p>
          </div>
          <div className="feature-item">
            <div className="feature-title">
              <Target size={18} className="feature-icon" />
              <span>Actionable Output</span>
            </div>
            <p className="feature-desc">Results are presented as phase-wise engineering roadmaps with clear milestones.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({});

  const handleSelect = (key, val) => {
    setSelection({ ...selection, [key]: val });
  };

  return (
    <div className="fade-in">
      <NavBar onNav={() => { }} />
      <div className="onboarding-layout">
        <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="section-label" style={{ marginBottom: 0 }}>Input Parameter {step} / 3</span>
          <div style={{ flex: 1, height: '1px', background: '#e4e4e7' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
              style={{ height: '100%', background: '#18181b' }}
            />
          </div>
        </div>

        {step === 1 && (
          <div>
            <h2 className="mb-4" style={{ fontSize: '24px', fontWeight: 600 }}>Academic Foundation</h2>
            <p style={{ marginBottom: '32px', color: '#52525b' }}>Select your highest level of verified education.</p>
            {['Undergraduate STEM', 'Liberal Arts / Humanities', 'Business / Management', 'Self-Taught / Portfolio'].map(opt => (
              <div
                key={opt}
                className={`option-card ${selection.edu === opt ? 'selected' : ''}`}
                onClick={() => handleSelect('edu', opt)}
              >
                <span style={{ fontWeight: 500 }}>{opt}</span>
                {selection.edu === opt && <Check size={18} />}
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-4" style={{ fontSize: '24px', fontWeight: 600 }}>Primary Skill Vector</h2>
            <p style={{ marginBottom: '32px', color: '#52525b' }}>Define your core operational competency.</p>
            {['Software Engineering', 'Data Analysis', 'Product Design', 'Digital Marketing'].map(opt => (
              <div
                key={opt}
                className={`option-card ${selection.skill === opt ? 'selected' : ''}`}
                onClick={() => handleSelect('skill', opt)}
              >
                <span style={{ fontWeight: 500 }}>{opt}</span>
                {selection.skill === opt && <Check size={18} />}
              </div>
            ))}
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="mb-4" style={{ fontSize: '24px', fontWeight: 600 }}>Time Commitment</h2>
            <p style={{ marginBottom: '32px', color: '#52525b' }}>Resource availability for generated roadmap.</p>
            <div className="option-card" style={{ display: 'block', cursor: 'default' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span className="section-label" style={{ marginBottom: 0 }}>HOURS PER WEEK</span>
                <span className="u-mono">20H</span>
              </div>
              <input type="range" style={{ width: '100%', accentColor: 'var(--color-accent)' }} />
              <div className="flex" style={{ justifyContent: 'space-between', fontSize: '12px', color: '#a1a1aa', marginTop: '8px' }}>
                <span>5h</span>
                <span>40h+</span>
              </div>
            </div>
            <div style={{ marginTop: '24px', padding: '16px', background: '#f4f4f5', borderRadius: '6px', fontSize: '13px', color: '#52525b' }}>
              <span style={{ fontWeight: 600 }}>Note:</span> System assumes a minimum of 6 months consistency for any generated roadmap.
            </div>
          </div>
        )}

        <div className="flex mt-8" style={{ justifyContent: 'space-between', paddingTop: '24px', borderTop: '1px solid #e4e4e7' }}>
          <button className="btn btn-secondary" disabled={step === 1} onClick={() => setStep(step - 1)}>Back</button>
          <button
            className="btn btn-primary"
            onClick={() => step < 3 ? setStep(step + 1) : onComplete()}
          >
            {step === 3 ? 'Run Analysis' : 'Next Step'} <span className="btn-icon"><ChevronRight size={16} /></span>
          </button>
        </div>
      </div>
    </div>
  );
};

const Analysis = ({ onDone }) => {
  useEffect(() => {
    setTimeout(onDone, 2500);
  }, []);

  return (
    <div className="fade-in" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative' }}>
        <div style={{ width: '48px', height: '48px', border: '3px solid #f4f4f5', borderTopColor: '#18181b', borderRadius: '50%', animation: 'spin 1s cubic-bezier(0.5, 0, 0.5, 1) infinite' }}></div>
        <Activity size={20} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.1 }} />
      </div>
      <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <span className="section-label">System Processing</span>
        <div className="u-mono" style={{ marginTop: '8px', color: '#a1a1aa' }}>Evaluating vectors...</div>
      </div>
    </div>
  );
};

const Dashboard = ({ onBack }) => (
  <div className="fade-in">
    <NavBar onNav={() => { }} />
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
      <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
        <div>
          <span className="system-status-pill" style={{ display: 'inline-flex' }}>Analysis Complete</span>
          <h2 style={{ fontSize: '32px', fontWeight: 600, marginTop: '16px' }}>Recommended Trajectories</h2>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="section-label">Confidence Score</span>
          <span className="u-mono" style={{ fontSize: '24px', fontWeight: 600 }}>94.2%</span>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '16px' }}>
        {[
          { role: 'Systems Architect', match: '98%', cat: 'Engineering', code: 'SYS-01' },
          { role: 'Product Operations Lead', match: '92%', cat: 'Management', code: 'OPS-24' },
          { role: 'Frontend Engineer', match: '88%', cat: 'Development', code: 'DEV-09' }
        ].map(item => (
          <div key={item.role} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '32px', border: '1px solid #e4e4e7', borderRadius: '8px', background: 'white', transition: 'border-color 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.borderColor = '#a1a1aa'} onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e4e4e7'}>
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
              <span className="u-mono" style={{ color: '#d4d4d8' }}>{item.code}</span>
              <div>
                <span className="section-label" style={{ marginBottom: '4px', color: '#71717a' }}>{item.cat}</span>
                <h3 style={{ fontSize: '20px', fontWeight: 600 }}>{item.role}</h3>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#a1a1aa', letterSpacing: '0.05em' }}>SUITABILITY</span>
                <span style={{ fontSize: '18px', fontWeight: 600, color: '#18181b' }}>{item.match}</span>
              </div>
              <button className="btn btn-secondary" style={{ height: '40px', padding: '0 20px' }} onClick={onBack}>View Map</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ProgressDash = ({ onExit }) => (
  <div className="fade-in">
    <NavBar onNav={() => { }} />
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
      <button onClick={onExit} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', marginBottom: '32px', color: '#71717a', fontWeight: 500 }}>
        <ArrowLeft size={16} /> Back to Home
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '40px' }}>
        {[
          { label: 'Weekly Hours', val: '12.5', unit: 'h' },
          { label: 'Modules Done', val: '8', unit: '/ 24' },
          { label: 'Current Streak', val: '4', unit: 'days' },
          { label: 'System Score', val: '98', unit: 'pts' }
        ].map(s => (
          <div key={s.label} className="stat-card">
            <span className="section-label">{s.label}</span>
            <div style={{ fontSize: '32px', fontWeight: 600, marginTop: '8px' }}>
              {s.val}<span style={{ fontSize: '16px', color: '#a1a1aa', fontWeight: 400, marginLeft: '4px' }}>{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="stat-card" style={{ paddingBottom: 0, height: '320px', display: 'flex', flexDirection: 'column' }}>
        <span className="section-label" style={{ marginBottom: 'auto' }}>Acquisition Velocity</span>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px', height: '200px' }}>
          {[40, 60, 30, 80, 50, 90, 40, 60, 75, 45, 85, 55].map((h, i) => (
            <div key={i} style={{ flex: 1, height: `${h}%`, background: h > 80 ? '#18181b' : '#f4f4f5', borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease' }}></div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [view, setView] = useState('landing');

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' && <LandingPage key="l" onStart={() => setView('onboarding')} />}
      {view === 'onboarding' && <Onboarding key="o" onComplete={() => setView('analysis')} />}
      {view === 'analysis' && <Analysis key="a" onDone={() => setView('dashboard')} />}
      {view === 'dashboard' && <Dashboard key="d" onBack={() => setView('progress')} />}
      {view === 'progress' && <ProgressDash key="p" onExit={() => setView('landing')} />}
    </AnimatePresence>
  );
}
