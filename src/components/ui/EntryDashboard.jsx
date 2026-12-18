import { WORKSTATIONS } from '../../context/LabContext';
import './entryPages.css';

const STATION_ORDER = [
  'station-1',
  'station-2',
  'station-3',
  'station-4',
  'station-5',
  'station-6',
  'station-teacher',
];

const STATION_ZONES = {
  'station-1': 'Front Left Bench',
  'station-2': 'Front Right Bench',
  'station-3': 'Middle Left Bench',
  'station-4': 'Middle Right Bench',
  'station-5': 'Back Left Bench',
  'station-6': 'Back Right Bench',
  'station-teacher': 'Central Demonstration Table',
};

const ACTIVITIES = [
  {
    id: 'titration',
    title: 'Experiment 01: Acid–Base Volumetric Titration (9 Steps)',
    badge: 'Recommended',
    description:
      'Step-by-step Class 11–12 practical with pipette aspiration, phenolphthalein indicator drops, stopcock titration, swirling, and burette reading validation.',
    disabled: false,
  },
  {
    id: 'sandbox',
    title: 'Free Laboratory Exploration & Apparatus Sandbox',
    badge: 'Open Sandbox',
    description:
      'Move freely across all seven workstations to pour solutions, adjust vessel volumes, ignite burners, and test reactions without step constraints.',
    disabled: false,
  },
  {
    id: 'salt-analysis',
    title: 'Experiment 02: Salt Analysis & Flame Test',
    badge: 'In Development',
    description:
      'Systematic dry and wet confirmatory tests with nichrome-wire flame coloration and precipitate reagent reactions.',
    disabled: true,
  },
];

export function EntryDashboard({ config, onChangeConfig, onBack, onLaunch }) {
  const orderedStations = STATION_ORDER.map((id) =>
    WORKSTATIONS.find((ws) => ws.id === id)
  ).filter(Boolean);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLaunch();
  };

  return (
    <div className="ep-dashboard-shell">
      {/* Top Navbar */}
      <header className="ep-dashboard-header">
        <a href="#top" className="ep-logo" onClick={(e) => { e.preventDefault(); onBack(); }}>
          <div className="ep-logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2v7.31L4.19 19A2 2 0 0 0 6 22h12a2 2 0 0 0 1.81-3L14 9.31V2" />
              <path d="M8.5 2h7" />
              <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
            </svg>
          </div>
          <span>3D Virtual Lab</span>
        </a>

        <button type="button" className="ep-btn-pill outline" onClick={onBack}>
          ← Back to Overview
        </button>
      </header>

      {/* Main Dashboard Console */}
      <form className="ep-dashboard-body" onSubmit={handleSubmit}>
        <div className="ep-dashboard-intro">
          <h1 className="ep-dashboard-title">Laboratory Session Console</h1>
          <p className="ep-dashboard-subtitle">
            Configure student profile, starting workstation, and camera navigation before entering the 3D chemistry laboratory.
          </p>
        </div>

        <div className="ep-dashboard-grid">
          {/* LEFT CARD: Session Setup */}
          <section className="ep-card" aria-label="Student and workstation configuration">
            <h2 className="ep-card-title">Session Setup</h2>

            {/* Student Name */}
            <div className="ep-form-group">
              <label className="ep-form-label" htmlFor="student-name-input">
                Student Name
              </label>
              <input
                id="student-name-input"
                type="text"
                className="ep-input"
                value={config.studentName}
                onChange={(e) =>
                  onChangeConfig({ ...config, studentName: e.target.value })
                }
                placeholder="Arjun Sharma"
                maxLength={24}
                required
              />
            </div>

            {/* Workstation Selector */}
            <div className="ep-form-group">
              <label className="ep-form-label">Starting Workstation</label>
              <div className="ep-station-grid" role="radiogroup" aria-label="Starting Workstation">
                {orderedStations.map((ws) => {
                  const isActive = config.stationId === ws.id;
                  const isTeacher = ws.id === 'station-teacher';
                  const title = isTeacher ? 'Demo Bench' : `Workstation ${ws.stationNumber}`;

                  return (
                    <button
                      key={ws.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`ep-station-btn ${isActive ? 'active' : ''} ${
                        isTeacher ? 'full-span' : ''
                      }`}
                      onClick={() =>
                        onChangeConfig({ ...config, stationId: ws.id })
                      }
                    >
                      <strong>{title}</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ep-text-muted)' }}>
                        {STATION_ZONES[ws.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Camera Mode Toggle */}
            <div className="ep-form-group">
              <label className="ep-form-label">Camera Navigation Mode</label>
              <div className="ep-mode-grid" role="radiogroup" aria-label="Camera Navigation Mode">
                <button
                  type="button"
                  role="radio"
                  aria-checked={config.controlMode === 'avatar'}
                  className={`ep-mode-btn ${
                    config.controlMode === 'avatar' ? 'active' : ''
                  }`}
                  onClick={() =>
                    onChangeConfig({ ...config, controlMode: 'avatar' })
                  }
                >
                  <strong>Avatar Walk</strong>
                  <span className="ep-mode-desc">1st/3rd person walk with WASD</span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={config.controlMode === 'overview'}
                  className={`ep-mode-btn ${
                    config.controlMode === 'overview' ? 'active' : ''
                  }`}
                  onClick={() =>
                    onChangeConfig({ ...config, controlMode: 'overview' })
                  }
                >
                  <strong>Orbit Overview</strong>
                  <span className="ep-mode-desc">Free 360° bench inspection</span>
                </button>
              </div>
            </div>
          </section>

          {/* RIGHT CARD: Select Practical Module */}
          <section className="ep-card" aria-label="Laboratory activity selection">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 className="ep-card-title">Select Practical Module</h2>
              <span style={{ fontSize: '12px', color: 'var(--ep-text-muted)' }}>Class 11–12 Chemistry</span>
            </div>

            <div className="ep-activity-list" role="radiogroup" aria-label="Practical Module">
              {ACTIVITIES.map((activity) => {
                const isSelected = config.activity === activity.id && !activity.disabled;

                return (
                  <button
                    key={activity.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={activity.disabled}
                    className={`ep-activity-card ${
                      isSelected ? 'active' : ''
                    } ${activity.disabled ? 'disabled' : ''}`}
                    onClick={() => {
                      if (!activity.disabled) {
                        onChangeConfig({ ...config, activity: activity.id });
                      }
                    }}
                  >
                    <div className="ep-activity-header">
                      <h3 className="ep-activity-title">{activity.title}</h3>
                      <span
                        className={`ep-activity-badge ${
                          activity.disabled
                            ? 'gray'
                            : isSelected
                            ? 'teal'
                            : 'gray'
                        }`}
                      >
                        {activity.badge}
                      </span>
                    </div>
                    <p className="ep-activity-desc">{activity.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Launch CTA */}
            <div className="ep-dashboard-footer" style={{ marginTop: '12px' }}>
              <span style={{ fontSize: '13px', color: 'var(--ep-text-muted)' }}>
                Session ready for <strong>{config.studentName || 'Arjun Sharma'}</strong>
              </span>

              <button type="submit" className="ep-btn-pill primary">
                <span>Launch 3D Laboratory</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
}
