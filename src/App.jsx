import { useEffect, useRef, useState } from 'react';
import { LabProvider, useLab } from './context/LabContext';
import { LabCanvas } from './components/canvas/LabCanvas';
import { LabHUD } from './components/ui/LabHUD';
import { LandingPage } from './components/ui/LandingPage';
import { EntryDashboard } from './components/ui/EntryDashboard';
import './App.css';
import './components/ui/entryPages.css';

const DEFAULT_SESSION_CONFIG = {
  studentName: 'Arjun Sharma',
  stationId: 'station-1',
  controlMode: 'avatar',
  activity: 'titration',
};

function LabSessionView({ config, onBackToDashboard }) {
  const {
    activeStationId,
    setPlayerName,
    setControlMode,
    setCameraPreset,
    selectStation,
    teleportToStation,
    startTitration,
  } = useLab();

  const hasAppliedSetupRef = useRef(false);
  const hasStartedActivityRef = useRef(false);

  useEffect(() => {
    if (hasAppliedSetupRef.current) return;
    hasAppliedSetupRef.current = true;

    const cleanName = (config.studentName || '').trim() || 'Arjun Sharma';
    const targetStation = config.stationId || 'station-1';

    setPlayerName(cleanName);

    if (config.controlMode === 'overview') {
      setControlMode('overview');
      selectStation(targetStation);
      const preset =
        targetStation === 'station-teacher'
          ? 'teacher'
          : targetStation === 'station-1'
            ? 'workbench'
            : targetStation;
      setCameraPreset(preset);
    } else {
      teleportToStation(targetStation);
    }
  }, [
    config,
    setPlayerName,
    setControlMode,
    setCameraPreset,
    selectStation,
    teleportToStation,
  ]);

  useEffect(() => {
    if (hasStartedActivityRef.current) return;
    if (config.activity !== 'titration') {
      hasStartedActivityRef.current = true;
      return;
    }

    const targetStation = config.stationId || 'station-1';
    if (activeStationId === targetStation) {
      hasStartedActivityRef.current = true;
      startTitration();
    }
  }, [activeStationId, config.activity, config.stationId, startTitration]);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <LabCanvas />
      <LabHUD />
      <button
        type="button"
        className="ep-lab-back-btn"
        onClick={onBackToDashboard}
        title="Return to Laboratory Dashboard"
      >
        ← Dashboard
      </button>
    </div>
  );
}

function App() {
  const [view, setView] = useState('landing');
  const [sessionConfig, setSessionConfig] = useState(DEFAULT_SESSION_CONFIG);
  const [labConfig, setLabConfig] = useState(DEFAULT_SESSION_CONFIG);

  const handleOpenDashboard = () => {
    setView('dashboard');
  };

  const handleEnterLabNow = () => {
    setLabConfig({
      ...sessionConfig,
      activity: 'sandbox',
    });
    setView('lab');
  };

  const handleLaunchFromDashboard = () => {
    setLabConfig({
      ...sessionConfig,
      studentName: (sessionConfig.studentName || '').trim() || 'Arjun Sharma',
    });
    setView('lab');
  };

  if (view === 'landing') {
    return (
      <LandingPage
        onOpenDashboard={handleOpenDashboard}
        onEnterLabNow={handleEnterLabNow}
      />
    );
  }

  if (view === 'dashboard') {
    return (
      <EntryDashboard
        config={sessionConfig}
        onChangeConfig={setSessionConfig}
        onBack={() => setView('landing')}
        onLaunch={handleLaunchFromDashboard}
      />
    );
  }

  return (
    <LabProvider>
      <LabSessionView
        config={labConfig}
        onBackToDashboard={handleOpenDashboard}
      />
    </LabProvider>
  );
}

export default App;
