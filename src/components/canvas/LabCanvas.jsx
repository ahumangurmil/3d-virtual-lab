import { memo } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { LabRoom } from './LabRoom';
import { Workstation } from './Workstation';
import { CameraController } from './CameraController';
import { Player } from '../../player/Player';
import { useLab } from '../../context/LabContext';
import { InteractiveApparatus } from '../../interaction/InteractiveApparatus';
import { ApparatusModel } from '../apparatus/ApparatusModel';
import { EquipmentInteractionManager } from '../../interaction/EquipmentInteractionManager';
import { isApparatusPickable } from '../../interaction/interactionTypes';
import {
  useApparatusIds,
  useApparatusById,
  useIsApparatusSelected,
  useIsApparatusHovered,
  useIsApparatusTargeted,
  useIsApparatusHeld,
} from '../../store/labStore';

const ApparatusSlot = memo(function ApparatusSlot({ id, onSelect, onHover }) {
  const apparatus = useApparatusById(id);
  const isSelected = useIsApparatusSelected(id);
  const isHovered = useIsApparatusHovered(id);
  const isTargeted = useIsApparatusTargeted(id);
  const isHeld = useIsApparatusHeld(id);

  if (!apparatus) return null;

  return (
    <InteractiveApparatus
      apparatus={apparatus}
      isTargeted={isTargeted}
      isSelected={isSelected}
      isHovered={isHovered}
      isHeld={isHeld}
      canPickUp={isApparatusPickable(apparatus)}
      onSelect={onSelect}
      onHover={onHover}
    >
      <ApparatusModel
        apparatus={apparatus}
        isSelected={isSelected}
        isHovered={isHovered || isTargeted}
      />
    </InteractiveApparatus>
  );
});

const ApparatusLayer = memo(function ApparatusLayer({ onSelect, onHover }) {
  const apparatusIds = useApparatusIds();

  return (
    <group name="apparatus-layer">
      {apparatusIds.map((id) => (
        <ApparatusSlot
          key={id}
          id={id}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  );
});

export function LabCanvas() {
  const {
    workstations,
    activeStationId,
    heldApparatus,
    selectApparatus,
    hoverApparatus,
    playerName,
    playerRole,
    controlMode,
    povMode,
    teleportTarget,
    handlePlayerStateUpdate,
  } = useLab();

  return (
    <div className="canvas-container">
      <Canvas
        shadows
        camera={{
          position: [0, 10.5, 14.5],
          fov: 50,
          near: 0.05,
          far: 75,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        onPointerMissed={() => {
          // Deselect when clicking empty floor space
          selectApparatus(null);
        }}
      >
        {/* ================= LIGHTING: BALANCED SCIENTIFIC SIMULATION ================= */}
        {/* Hemisphere light: bright cool sky bounce above, neutral ground bounce below for natural depth */}
        <hemisphereLight
          skyColor="#ffffff"
          groundColor="#475569"
          intensity={0.62}
        />

        {/* Soft, cool ambient fill lighting across the entire 22m x 24m classroom */}
        <ambientLight intensity={0.48} color="#f8fafc" />

        {/* Primary overhead daylight illumination (5500K clean laboratory light) */}
        <directionalLight
          position={[4, 15, 3]}
          intensity={1.12}
          color="#fffdfa"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={1}
          shadow-camera-far={32}
          shadow-camera-left={-13}
          shadow-camera-right={13}
          shadow-camera-top={15}
          shadow-camera-bottom={-15}
          shadow-bias={-0.00015}
        />

        {/* Soft fill light from front teacher board perspective */}
        <directionalLight
          position={[0, 8, -10]}
          intensity={0.42}
          color="#f8fafc"
        />

        {/* Diffused fill light from window wall (East/Right side) */}
        <directionalLight
          position={[12, 6, 0]}
          intensity={0.45}
          color="#e0f2fe"
        />

        {/* Rear student entrance fill light */}
        <directionalLight
          position={[0, 7, 12]}
          intensity={0.38}
          color="#f1f5f9"
        />

        {/* Dedicated task light for Teacher Demonstration bench */}
        <pointLight
          position={[0, 3.5, -8.0]}
          intensity={0.65}
          distance={8}
          decay={2}
          color="#ffffff"
        />

        {/* Dedicated task lights for Student Workstation rows (crisp glass reflections) */}
        <pointLight
          position={[-4.5, 3.2, -3.2]}
          intensity={0.45}
          distance={6.5}
          decay={2}
          color="#f8fafc"
        />
        <pointLight
          position={[4.5, 3.2, -3.2]}
          intensity={0.45}
          distance={6.5}
          decay={2}
          color="#f8fafc"
        />
        <pointLight
          position={[-4.5, 3.2, 1.4]}
          intensity={0.45}
          distance={6.5}
          decay={2}
          color="#f8fafc"
        />
        <pointLight
          position={[4.5, 3.2, 1.4]}
          intensity={0.45}
          distance={6.5}
          decay={2}
          color="#f8fafc"
        />

        {/* ================= 3D CLASSROOM ENVIRONMENT & STORAGE ================= */}
        <LabRoom />

        {/* ================= REUSABLE WORKSTATIONS ================= */}
        <group name="workstations-layer">
          {workstations.map((ws) => (
            <Workstation
              key={ws.id}
              id={ws.id}
              stationNumber={ws.stationNumber}
              title={ws.name}
              position={ws.position}
              rotation={ws.rotation}
              width={ws.width}
              depth={ws.depth}
              height={ws.height}
              isTeacher={ws.type === 'teacher'}
              isSelected={activeStationId === ws.id}
            />
          ))}
        </group>

        {/* ================= MODULAR 3D APPARATUS COLLECTION ================= */}
        <ApparatusLayer
          onSelect={selectApparatus}
          onHover={hoverApparatus}
        />

        {/* ================= EQUIPMENT INTERACTION & PLACEMENT MANAGER ================= */}
        <EquipmentInteractionManager />

        {/* ================= LOCAL STUDENT PLAYER ================= */}
        <Player
          playerName={playerName}
          role={playerRole}
          color="#0284c7"
          isActive={controlMode === 'avatar'}
          povMode={povMode}
          teleportTarget={teleportTarget}
          heldApparatus={heldApparatus}
          onStateUpdate={handlePlayerStateUpdate}
        />

        {/* Camera Navigation Controller */}
        <CameraController />
      </Canvas>
    </div>
  );
}
