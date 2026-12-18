import { useEffect, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Burette } from '../apparatus/Burette';
import { ConicalFlask } from '../apparatus/ConicalFlask';
import { Beaker } from '../apparatus/Beaker';
import './entryPages.css';

function detectSoftwareWebGL() {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const rendererStr = String(probe.getParameter(param) || '');
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return false;
  }
}

function StudioEnvironment() {
  const gl = useThree((state) => state.gl);

  const envRenderTarget = useMemo(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    pmremGenerator.dispose();
    return renderTarget;
  }, [gl]);

  useEffect(() => {
    return () => {
      envRenderTarget.dispose();
    };
  }, [envRenderTarget]);

  return <primitive object={envRenderTarget.texture} attach="environment" />;
}

function PreviewPedestal() {
  return (
    <group position={[0, -0.015, 0]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[0.26, 0.28, 0.024, 48]} />
        <meshStandardMaterial color="#e5e7eb" roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  );
}

function Frame1Scene() {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  return (
    <Canvas
      shadows={!isSoftwareGl}
      dpr={isSoftwareGl ? 1 : [1, 2]}
      camera={{ position: [0.38, 0.38, 0.78], fov: 38, near: 0.05, far: 20 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      className="ep-canvas-inner"
    >
      <StudioEnvironment />
      <hemisphereLight args={['#ffffff', '#f3f4f6', 0.8]} />
      <directionalLight position={[2, 3, 2]} intensity={1.4} color="#ffffff" castShadow={!isSoftwareGl} />
      <PreviewPedestal />
      <group scale={0.72}>
        <Burette
          liquid={{ volume: 36, maxVolume: 50, color: '#38bdf8', name: 'NaOH' }}
        />
        <ConicalFlask
          position={[0, 0.02, 0]}
          liquid={{ volume: 80, maxVolume: 250, color: '#f472b6', name: 'Analyte' }}
        />
      </group>
      <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={0.7} blur={1.8} far={0.5} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={0.3} maxPolarAngle={Math.PI / 2 - 0.1} />
    </Canvas>
  );
}

function Frame2Scene() {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  return (
    <Canvas
      shadows={!isSoftwareGl}
      dpr={isSoftwareGl ? 1 : [1, 2]}
      camera={{ position: [0.42, 0.35, 0.75], fov: 38, near: 0.05, far: 20 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      className="ep-canvas-inner"
    >
      <StudioEnvironment />
      <hemisphereLight args={['#ffffff', '#f3f4f6', 0.8]} />
      <directionalLight position={[2, 3, 2]} intensity={1.4} color="#ffffff" castShadow={!isSoftwareGl} />
      <PreviewPedestal />
      <group scale={1.75} position={[0, 0.02, 0]}>
        <Beaker
          type="beaker_250"
          liquid={{ volume: 150, maxVolume: 250, color: '#0ea5e9', name: 'CuSO4' }}
        />
      </group>
      <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={0.7} blur={1.8} far={0.5} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={-1.0} minPolarAngle={0.3} maxPolarAngle={Math.PI / 2 - 0.1} />
    </Canvas>
  );
}

export function LandingPage({ onOpenDashboard, onEnterLabNow }) {
  return (
    <div className="ep-shell">
      {/* Top Navbar */}
      <header className="ep-navbar">
        <a href="#top" className="ep-logo" onClick={(e) => { e.preventDefault(); onOpenDashboard(); }}>
          <div className="ep-logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2v7.31L4.19 19A2 2 0 0 0 6 22h12a2 2 0 0 0 1.81-3L14 9.31V2" />
              <path d="M8.5 2h7" />
              <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
            </svg>
          </div>
          <span>3D Virtual Lab</span>
        </a>

        <nav className="ep-nav-links">
          <a href="#experiments" className="ep-nav-link" onClick={(e) => { e.preventDefault(); onOpenDashboard(); }}>Experiments</a>
          <a href="#apparatus" className="ep-nav-link" onClick={(e) => { e.preventDefault(); onOpenDashboard(); }}>Apparatus</a>
          <a href="#modules" className="ep-nav-link" onClick={(e) => { e.preventDefault(); onOpenDashboard(); }}>Modules</a>
          <a href="#controls" className="ep-nav-link" onClick={(e) => { e.preventDefault(); onOpenDashboard(); }}>Controls</a>
        </nav>

        <div className="ep-nav-actions">
          <button type="button" className="ep-btn-pill outline" onClick={onOpenDashboard}>
            Dashboard
          </button>
          <button type="button" className="ep-btn-pill primary" onClick={onEnterLabNow}>
            Launch Lab
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="ep-hero-container">
        {/* Left Hero Column */}
        <div className="ep-hero-left">
          <h1 className="ep-headline">
            Virtual labs, on <span className="ep-headline-accent">demand.</span>
          </h1>

          <p className="ep-subheadline">
            Explore an immersive 3D chemistry classroom, manipulate borosilicate glassware, and run guided volumetric titration practicals directly in your browser with real-time chemical reaction physics.
          </p>

          <div className="ep-hero-ctas">
            <button type="button" className="ep-btn-pill primary" onClick={onOpenDashboard}>
              <span>Enter Lab Dashboard</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <button type="button" className="ep-btn-pill outline" onClick={onEnterLabNow}>
              Start Titration
            </button>
          </div>
        </div>

        {/* Right Hero Column: Collage with 3D Frames, Curved Dashed Lines, and Floating Cards */}
        <div className="ep-hero-right">
          {/* SVG Dashed Connecting Lines */}
          <svg className="ep-svg-lines" viewBox="0 0 520 520" fill="none" aria-hidden="true">
            <path
              d="M 60,120 Q 180,60 320,150 T 460,340"
              stroke="#111111"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeOpacity="0.45"
            />
            <path
              d="M 120,440 Q 260,480 380,280 T 480,110"
              stroke="#111111"
              strokeWidth="1.75"
              strokeDasharray="5 5"
              strokeOpacity="0.35"
            />
            <circle cx="60" cy="120" r="4" fill="#111111" />
            <circle cx="460" cy="340" r="4" fill="#111111" />
            <circle cx="380" cy="280" r="4" fill="#111111" />
          </svg>

          {/* Frame 1 (Top Left Showcase) */}
          <div className="ep-showcase-frame-1">
            <Frame1Scene />
          </div>

          {/* Frame 2 (Bottom Right Showcase) */}
          <div className="ep-showcase-frame-2">
            <Frame2Scene />
          </div>

          {/* Micro Card 1 (Top Right) */}
          <div className="ep-micro-card ep-mc-1">
            <div className="ep-mc-title">
              <span>Acid–Base Titration</span>
            </div>
            <div className="ep-mc-subtitle">0.1 M NaOH vs HCl</div>
            <div className="ep-mc-tags">
              <span className="ep-mc-tag teal">9 Guided Steps</span>
            </div>
          </div>

          {/* Micro Card 2 (Mid Left) */}
          <div className="ep-micro-card ep-mc-2">
            <div className="ep-mc-title">
              <span>Live Chemistry Engine</span>
            </div>
            <div className="ep-mc-tags">
              <span className="ep-mc-tag teal">pH 8.2</span>
              <span className="ep-mc-tag purple">Endpoint</span>
            </div>
          </div>

          {/* Micro Card 3 (Bottom Left) */}
          <div className="ep-micro-card ep-mc-3">
            <div className="ep-mc-title">
              <span>8+ 3D Apparatus</span>
            </div>
            <div className="ep-mc-subtitle">Borosilicate Glassware</div>
            <div className="ep-mc-tags">
              <span className="ep-mc-tag purple">Interactive</span>
            </div>
          </div>

          {/* Micro Card 4 (Bottom Right) */}
          <div className="ep-micro-card ep-mc-4">
            <div className="ep-mc-title" style={{ fontSize: '15px' }}>
              <strong>0.1 mL</strong>
            </div>
            <div className="ep-mc-subtitle">Dropwise Control</div>
            <div className="ep-mc-tags">
              <span className="ep-mc-tag gray">Stopcock Valving</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Trust / Tech Strip */}
      <footer className="ep-trust-strip">
        <span className="ep-trust-item">React 19</span>
        <span className="ep-trust-item">·</span>
        <span className="ep-trust-item">Three.js</span>
        <span className="ep-trust-item">·</span>
        <span className="ep-trust-item">React Three Fiber</span>
        <span className="ep-trust-item">·</span>
        <span className="ep-trust-item">Vite</span>
        <span className="ep-trust-item">·</span>
        <span className="ep-trust-item">WebGL 2.0</span>
        <span className="ep-trust-item">·</span>
        <span className="ep-trust-item">Volumetric Analysis</span>
        <span className="ep-trust-item">·</span>
        <span className="ep-trust-item">Axis Institute</span>
      </footer>
    </div>
  );
}
