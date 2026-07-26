import React, { useState, useEffect } from 'react';
import { World } from './components/World';
import { HUD } from './components/HUD';
import { UnitOverlay } from './components/UnitOverlay';


export default function App() {
  const [activeZoneId, setActiveZoneId] = useState('cn'); // Start at Computer Networks
  const [activeUnit, setActiveUnit] = useState(null); // The currently opened Unit Overlay
  const [viewMode, setViewMode] = useState('tpv'); // 'tpv' (3rd person), 'fpv' (1st person), 'orbit' (free camera)
  const [nearbyUnit, setNearbyUnit] = useState(null); // Unit detected nearby by player proximity
  const [targetTeleportPos, setTargetTeleportPos] = useState(null); // Target position when teleporting via map/navbar

  const [masteredUnits, setMasteredUnits] = useState(() => {
    const saved = localStorage.getItem('stark_mastered_units');
    return saved ? JSON.parse(saved) : [];
  });

  // Save mastery progress to localStorage
  useEffect(() => {
    localStorage.setItem('stark_mastered_units', JSON.stringify(masteredUnits));
  }, [masteredUnits]);

  const handleToggleMastery = (unitKey) => {
    setMasteredUnits(prev => {
      if (prev.includes(unitKey)) {
        return prev.filter(key => key !== unitKey);
      } else {
        return [...prev, unitKey];
      }
    });
  };

  // Listen for 'E' keypress when near a unit to open the study overlay immediately
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeUnit) {
        setActiveUnit(null);
      }
      if ((e.key === 'e' || e.key === 'E') && nearbyUnit && !activeUnit) {
        setActiveUnit(nearbyUnit);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeUnit, nearbyUnit]);

  return (
    <main className="w-screen h-screen relative overflow-hidden bg-slate-950 font-sans select-none">
      {/* 3D Interactive Open World with Player Avatar */}
      <World
        activeZoneId={activeZoneId}
        onSelectUnit={(unit) => setActiveUnit(unit)}
        masteredUnits={masteredUnits}
        viewMode={viewMode}
        nearbyUnit={nearbyUnit}
        setNearbyUnit={setNearbyUnit}
        targetTeleportPos={targetTeleportPos}
        onTeleportComplete={() => setTargetTeleportPos(null)}
      />

      {/* 2D HUD Navigation Overlay & Perspective Controls */}
      <HUD
        activeZoneId={activeZoneId}
        setActiveZoneId={setActiveZoneId}
        activeUnit={activeUnit}
        setActiveUnit={setActiveUnit}
        masteredUnits={masteredUnits}
        setMasteredUnits={setMasteredUnits}
        onTeleport={(pos) => setTargetTeleportPos(pos)}
        viewMode={viewMode}
        setViewMode={setViewMode}
        nearbyUnit={nearbyUnit}
        onOpenNearbyUnit={() => nearbyUnit && setActiveUnit(nearbyUnit)}
      />

      {/* Glassmorphic Study & AI Tutor Modal */}
      <UnitOverlay
        activeUnit={activeUnit}
        onClose={() => setActiveUnit(null)}
        isMastered={activeUnit ? masteredUnits.includes(activeUnit.unitKey) : false}
        onToggleMastery={handleToggleMastery}
      />
    </main>
  );
}
