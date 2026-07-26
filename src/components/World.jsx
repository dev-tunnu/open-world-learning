import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Stars, Sparkles, Grid, Html, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { SYLLABUS_DATA } from '../data/syllabusData';
import { Player } from './Player';

// Sleek Loading Overlay while 3D fonts and geometries prepare
function SceneLoader() {
  return (
    <Html center>
      <div className="glass-panel px-5 py-3.5 sm:px-6 sm:py-4 flex flex-col items-center justify-center gap-2.5 sm:gap-3 border border-cyan-500 shadow-2xl text-white whitespace-nowrap">
        <div className="w-6 h-6 sm:w-8 sm:h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-cyan-300">
          INITIALIZING STARK 3D CAMPUS & ARCHITECTURE...
        </span>
      </div>
    </Html>
  );
}

// OrbitControls Manager for TPV and Orbit viewMode
function OrbitCameraManager({ controlsRef, viewMode }) {
  if (viewMode === 'fpv') return null;

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={viewMode === 'orbit'}
      enableZoom={true}
      enableRotate={true}
      maxPolarAngle={Math.PI / 2 - 0.05}
      minDistance={3.5}
      maxDistance={viewMode === 'tpv' ? 28 : 140}
      makeDefault
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: viewMode === 'tpv' ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN
      }}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
      }}
    />
  );
}

// Glowing Inter-Sector Highway Ribbons connecting Campus Hub to every Zone
function SectorHighways() {
  return (
    <group position={[0, 0.02, 0]}>
      {SYLLABUS_DATA.map((zone, _idx) => {
        const [tx, _ty, tz] = zone.position;
        const dist = Math.hypot(tx, tz);
        if (dist === 0) return null;
        const angle = Math.atan2(tx, tz);

        return (
          <group key={zone.id} position={[tx / 2, 0, tz / 2]} rotation={[0, angle, 0]}>
            {/* Wide highway base */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[3.2, dist]} />
              <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
            </mesh>
            {/* Glowing neon edge rails */}
            <mesh position={[-1.5, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.2, dist]} />
              <meshBasicMaterial color={zone.color} />
            </mesh>
            <mesh position={[1.5, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.2, dist]} />
              <meshBasicMaterial color={zone.color} />
            </mesh>
            {/* Center glowing pulse line */}
            <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.4, dist]} />
              <meshBasicMaterial color={zone.color} transparent opacity={0.65} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Breathtaking 3D Architectural Monuments specific to each Zone Sector
function ZoneArchitectureMonument({ zoneId, zoneColor }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const floatRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.3;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.6;
    if (floatRef.current) floatRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.4 + 7.5;
  });

  if (zoneId === 'cn') {
    // Computer Networks: High-Tech Server Tower with Fiber Rings & Satellite Dishes
    return (
      <group position={[0, 0, 0]}>
        {/* Central Server Matrix Spire */}
        <mesh position={[0, 4.5, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.5, 9, 2.5]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.9} />
        </mesh>
        {/* Glowing Data Lines on Tower */}
        {[2, 4, 6, 8].map((h, i) => (
          <mesh key={i} position={[0, h, 0]}>
            <boxGeometry args={[2.7, 0.2, 2.7]} />
            <meshBasicMaterial color={zoneColor} />
          </mesh>
        ))}
        {/* Floating Packet Orb */}
        <group ref={floatRef} position={[0, 10.5, 0]}>
          <mesh>
            <sphereGeometry args={[1.2, 32, 32]} />
            <meshStandardMaterial color={zoneColor} emissive={zoneColor} emissiveIntensity={2} roughness={0.1} />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.2, 0.08, 16, 64]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>
    );
  }

  if (zoneId === 'ml') {
    // Machine Learning: Cybernetic Neural Brain Core with Synaptic Orbit Rings
    return (
      <group position={[0, 0, 0]}>
        {/* Base Neural Pedestal */}
        <mesh position={[0, 2.5, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.5, 2.8, 5, 16]} />
          <meshStandardMaterial color="#1e1b4b" roughness={0.3} metalness={0.8} />
        </mesh>
        {/* Floating Brain Synapse Core */}
        <group ref={floatRef} position={[0, 8, 0]}>
          <mesh ref={groupRef}>
            <icosahedronGeometry args={[2.2, 2]} />
            <meshStandardMaterial color={zoneColor} emissive={zoneColor} emissiveIntensity={1.5} wireframe={false} roughness={0.2} metalness={0.9} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[2.4, 1]} />
            <meshBasicMaterial color="#e9d5ff" wireframe={true} transparent opacity={0.4} />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[3.2, 0.1, 16, 64]} />
            <meshBasicMaterial color={zoneColor} />
          </mesh>
        </group>
      </group>
    );
  }

  if (zoneId === 'cd') {
    // Compiler Design: Emerald Abstract Syntax Tree (AST) Crystal Lattice
    return (
      <group position={[0, 0, 0]}>
        {/* Base Pillar */}
        <mesh position={[0, 3, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2, 2.5, 6, 8]} />
          <meshStandardMaterial color="#064e3b" roughness={0.3} metalness={0.8} />
        </mesh>
        {/* Floating AST Nodes Structure */}
        <group ref={floatRef} position={[0, 8, 0]}>
          {/* Root Node */}
          <mesh position={[0, 2, 0]}>
            <octahedronGeometry args={[1.3, 0]} />
            <meshStandardMaterial color={zoneColor} emissive={zoneColor} emissiveIntensity={2} roughness={0.1} />
          </mesh>
          {/* Left/Right Child Nodes */}
          <mesh position={[-2.2, -0.5, 0]}>
            <boxGeometry args={[1.4, 1.4, 1.4]} />
            <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[2.2, -0.5, 0]}>
            <boxGeometry args={[1.4, 1.4, 1.4]} />
            <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.2} />
          </mesh>
          {/* Connecting Branches */}
          <mesh position={[-1.1, 0.75, 0]} rotation={[0, 0, Math.PI / 4]}>
            <cylinderGeometry args={[0.12, 0.12, 3.2]} />
            <meshBasicMaterial color="#a7f3d0" />
          </mesh>
          <mesh position={[1.1, 0.75, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <cylinderGeometry args={[0.12, 0.12, 3.2]} />
            <meshBasicMaterial color="#a7f3d0" />
          </mesh>
        </group>
      </group>
    );
  }

  if (zoneId === 'm3') {
    // Mathematics 3: Golden Celestial Armillary Sphere / Observatory
    return (
      <group position={[0, 0, 0]}>
        {/* Astronomical Base Ring */}
        <mesh position={[0, 2.5, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.2, 3, 5, 32]} />
          <meshStandardMaterial color="#451a03" roughness={0.3} metalness={0.8} />
        </mesh>
        {/* Spinning Armillary Spheres */}
        <group ref={floatRef} position={[0, 8, 0]}>
          <mesh ref={groupRef}>
            <torusGeometry args={[2.6, 0.15, 16, 64]} />
            <meshStandardMaterial color={zoneColor} emissive={zoneColor} emissiveIntensity={1.8} metalness={0.9} />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
            <torusGeometry args={[2.1, 0.12, 16, 64]} />
            <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={1.5} metalness={0.9} />
          </mesh>
          <mesh>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#ffffff" emissive="#f59e0b" emissiveIntensity={2} roughness={0.1} />
          </mesh>
        </group>
      </group>
    );
  }

  // Project Management (PM - Center Hub): Rose Gold Cybernetic Amphitheater & Spire
  return (
    <group position={[0, 0, 0]}>
      {/* Amphitheater Steps */}
      <mesh position={[0, 1.2, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3, 4, 2.4, 32]} />
        <meshStandardMaterial color="#4c0519" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Central Energy Spire */}
      <mesh position={[0, 5, 0]}>
        <cylinderGeometry args={[0.8, 1.4, 7.5, 16]} />
        <meshStandardMaterial color="#881337" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Glowing Energy Crown */}
      <group ref={floatRef} position={[0, 10, 0]}>
        <mesh ref={groupRef}>
          <torusKnotGeometry args={[1.5, 0.35, 128, 32]} />
          <meshStandardMaterial color={zoneColor} emissive={zoneColor} emissiveIntensity={2.2} roughness={0.1} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

// Atmospheric Sci-Fi Campus Skyline & Distant Mountains
function CampusHorizon() {
  return (
    <group>
      {/* Distant Cybernetic Mountains / Towers Ring around campus */}
      {[0, 60, 120, 180, 240, 300].map((angleDeg, i) => {
        const rad = (angleDeg * Math.PI) / 180;
        const x = Math.sin(rad) * 110;
        const z = Math.cos(rad) * 110;
        const colors = ['#06b6d4', '#a855f7', '#10b981', '#f59e0b', '#f43f5e', '#6366f1'];
        return (
          <group key={i} position={[x, 15, z]} rotation={[0, rad + Math.PI, 0]}>
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[6, 12, 35, 4]} />
              <meshStandardMaterial color="#0f172a" roughness={0.9} metalness={0.3} />
            </mesh>
            {/* Glowing top beacon */}
            <mesh position={[0, 18, 0]}>
              <sphereGeometry args={[1.8, 16, 16]} />
              <meshBasicMaterial color={colors[i % colors.length]} />
            </mesh>
          </group>
        );
      })}

      {/* Giant Floating Holographic Campus Ring in Sky */}
      <mesh position={[0, 45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[95, 96.5, 128]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 48, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[115, 116, 128]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Individual Unit Pedestal Station inside a Zone with Billboard Always-Facing Text
function UnitPedestal({ unit, zoneColor, position, onSelectUnit, isMastered, isNearby }) {
  const [hovered, setHovered] = useState(false);
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (isNearby ? 3.0 : 1.2);
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* Base Pedestal Platform */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[1.8, 2.2, 1.2, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Glowing Ring around Pedestal */}
      <mesh position={[0, 1.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, isNearby ? 2.1 : 1.7, 32]} />
        <meshBasicMaterial color={isNearby ? '#22d3ee' : hovered ? '#ffffff' : zoneColor} side={THREE.DoubleSide} />
      </mesh>

      {/* Floating Interactive Crystal Core */}
      <Float speed={isNearby ? 5 : 3} rotationIntensity={isNearby ? 2.5 : 1.5} floatIntensity={1}>
        <mesh
          ref={coreRef}
          position={[0, 3.2, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectUnit();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            setHovered(true);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'auto';
            setHovered(false);
          }}
        >
          <octahedronGeometry args={[isNearby || hovered ? 1.15 : 0.9, 0]} />
          <meshStandardMaterial
            color={isMastered ? '#10b981' : zoneColor}
            emissive={isNearby ? '#22d3ee' : isMastered ? '#10b981' : zoneColor}
            emissiveIntensity={isNearby || hovered ? 2.2 : 0.8}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      </Float>

      {/* Billboard ensures all Text faces the camera directly without flipping backwards! */}
      <Billboard position={[0, 5.2, 0]}>
        <Text
          position={[0, 0, 0]}
          fontSize={isNearby ? 0.55 : 0.45}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#000000"
        >
          {`U${unit.unitNumber}: ${unit.title.length > 24 ? unit.title.substring(0, 24) + '...' : unit.title}`}
        </Text>

        <Text
          position={[0, -0.6, 0]}
          fontSize={isNearby ? 0.38 : 0.3}
          color={isNearby ? '#38bdf8' : isMastered ? '#34d399' : hovered ? '#ffffff' : zoneColor}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#000000"
        >
          {isNearby ? '★ PRESS E TO OPEN STUDY OVERLAY ★' : isMastered ? '★ MASTERED ★' : 'Click / Tap to Study'}
        </Text>
      </Billboard>

      {/* Sparkles on hover, nearby, or mastery */}
      {(hovered || isMastered || isNearby) && (
        <Sparkles
          position={[0, 3.2, 0]}
          count={isNearby ? 50 : 30}
          scale={isNearby ? 4.5 : 3.5}
          size={isNearby ? 6 : 5}
          speed={isNearby ? 2.5 : 1.5}
          color={isNearby ? '#22d3ee' : isMastered ? '#10b981' : zoneColor}
        />
      )}
    </group>
  );
}

// Sector Floor Platform for each Subject Zone with Billboard Always-Facing Title & Monument
function ZoneSector({ zone, onSelectUnit, masteredUnits, nearbyUnit }) {
  const unitPositions = [
    [-6.8, 0, -3.8],
    [-3.8, 0, 5.2],
    [0, 0, 7.2],
    [3.8, 0, 5.2],
    [6.8, 0, -3.8],
  ];

  return (
    <group position={zone.position}>
      {/* Zone Floor Base with illuminated cyber-rim */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[15.5, 16.5, 0.6, 64]} />
        <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Inner illuminated courtyard floor disc */}
      <mesh position={[0, 0.31, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[14.8, 64]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Zone Perimeter Glowing Neon Ring */}
      <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[14.8, 15.4, 64]} />
        <meshBasicMaterial color={zone.color} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8.5, 8.8, 64]} />
        <meshBasicMaterial color={zone.color} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* 3D Architectural Sector Monument right in the center of the zone */}
      <ZoneArchitectureMonument zoneId={zone.id} zoneColor={zone.color} />

      {/* Floating Zone Title Banner inside Billboard so it never flips backwards */}
      <Float speed={1.5} floatIntensity={0.5}>
        <Billboard position={[0, 13.5, 0]}>
          <Text
            fontSize={1.25}
            color={zone.color}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.06}
            outlineColor="#000000"
          >
            {zone.title}
          </Text>
          <Text
            position={[0, -0.9, 0]}
            fontSize={0.48}
            color="#e2e8f0"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.03}
            outlineColor="#000000"
          >
            {zone.code} • 5 Interactive Units • Press E near Core
          </Text>
        </Billboard>
      </Float>

      {/* Render all 5 Unit Pedestals in this Zone */}
      {zone.units.map((unit, index) => {
        const unitKey = `${zone.id}-u${unit.unitNumber}`;
        const isMastered = masteredUnits.includes(unitKey);
        const isNearby = nearbyUnit?.unitKey === unitKey;
        return (
          <UnitPedestal
            key={unit.unitNumber}
            unit={unit}
            zoneColor={zone.color}
            zoneTitle={zone.title}
            position={unitPositions[index] || [index * 3 - 6, 0, 3]}
            onSelectUnit={() => onSelectUnit({ ...unit, zoneTitle: zone.title, zoneColor: zone.color, unitKey })}
            isMastered={isMastered}
            isNearby={isNearby}
          />
        );
      })}
    </group>
  );
}

// Main 3D World Scene
export function World({ onSelectUnit, masteredUnits, viewMode, nearbyUnit, setNearbyUnit, targetTeleportPos, onTeleportComplete }) {
  const controlsRef = useRef();

  return (
    <div className="w-full h-full absolute inset-0 bg-slate-950 touch-none">
      <Canvas
        shadows
        camera={{ position: [0, 16, 35], fov: 55 }}
        gl={{ antialias: true, alpha: false }}
      >
        {/* Rich Twilight Cybernetic Horizon Sky instead of pitch black void! */}
        <color attach="background" args={['#0c1328']} />
        <fog attach="fog" args={['#0c1328', 45, 160]} />

        {/* Dynamic Campus Lighting */}
        <ambientLight intensity={0.85} />
        <directionalLight
          position={[40, 70, 40]}
          intensity={1.8}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[0, 25, 0]} intensity={3.5} color="#f43f5e" distance={90} />
        <pointLight position={[0, 25, -35]} intensity={3} color="#06b6d4" distance={65} />
        <pointLight position={[35, 25, 0]} intensity={3} color="#a855f7" distance={65} />
        <pointLight position={[0, 25, 35]} intensity={3} color="#10b981" distance={65} />
        <pointLight position={[-35, 25, 0]} intensity={3} color="#f59e0b" distance={65} />

        <Suspense fallback={<SceneLoader />}>
          {/* Skybox Stars, Volumetric Sparkles & Distant Horizon Landmarks */}
          <Stars radius={160} depth={70} count={8000} factor={4.5} saturation={0.9} fade speed={1.5} />
          <Sparkles count={350} scale={[150, 45, 150]} size={5} speed={0.6} color="#38bdf8" />
          <CampusHorizon />

          {/* High-Visibility Illuminated Cyber-Campus Ground Grid */}
          <group position={[0, -0.1, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[320, 320]} />
              <meshStandardMaterial color="#0f172a" roughness={0.7} metalness={0.5} />
            </mesh>
            <Grid
              position={[0, 0.05, 0]}
              args={[260, 260]}
              cellSize={4}
              cellThickness={1.2}
              cellColor="#334155"
              sectionSize={20}
              sectionThickness={2}
              sectionColor="#38bdf8"
              fadeDistance={140}
              fadeStrength={1}
            />
          </group>

          {/* Glowing Inter-Sector Highway Ribbons connecting all sectors */}
          <SectorHighways />

          {/* Player Avatar and Camera Controller driven directly by mouse aiming vector */}
          <Player
            viewMode={viewMode}
            setNearbyUnit={setNearbyUnit}
            onSelectUnit={onSelectUnit}
            targetTeleportPos={targetTeleportPos}
            onTeleportComplete={onTeleportComplete}
            controlsRef={controlsRef}
          />

          {/* Render all 5 Subject Zones with full 3D Monuments & Courtyards */}
          {SYLLABUS_DATA.map((zone) => (
            <ZoneSector
              key={zone.id}
              zone={zone}
              onSelectUnit={onSelectUnit}
              masteredUnits={masteredUnits}
              nearbyUnit={nearbyUnit}
            />
          ))}

          {/* OrbitControls instance centered on player */}
          <OrbitCameraManager controlsRef={controlsRef} viewMode={viewMode} />
        </Suspense>
      </Canvas>
    </div>
  );
}
