import React, { useState } from 'react';
import { Compass, Award, CheckCircle2, Navigation, Sparkles, Terminal, MapPin, Touchpad, Eye, User, Globe, MousePointerClick } from 'lucide-react';
import { SYLLABUS_DATA } from '../data/syllabusData';

export function HUD({ activeZoneId, setActiveZoneId, activeUnit, setActiveUnit, masteredUnits, onTeleport, viewMode, setViewMode, nearbyUnit, onOpenNearbyUnit }) {
  const [showMap, setShowMap] = useState(false);
  const currentZone = SYLLABUS_DATA.find(z => z.id === activeZoneId) || SYLLABUS_DATA[0];

  const totalUnits = SYLLABUS_DATA.reduce((acc, zone) => acc + zone.units.length, 0);
  const masteredCount = masteredUnits.length;
  const progressPercent = Math.round((masteredCount / totalUnits) * 100);

  return (
    <>
      {/* Top Header & Responsive Zone Navigation */}
      <header className="fixed top-0 left-0 right-0 z-40 p-2 sm:p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 pointer-events-none">
        <div className="flex items-center justify-between gap-2.5 pointer-events-auto">
          {/* Brand Banner */}
          <div className="glass-panel px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 border-l-4 border-l-indigo-500 shadow-2xl shrink-0">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse shrink-0" />
            <div>
              <h1 className="font-bold text-sm sm:text-base tracking-tight flex items-center gap-1.5">
                Antigravity <span className="gradient-text-cyan font-extrabold">Stark Campus</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono hidden sm:block">3D Open World • 6th Sem Exam Prep Engine</p>
            </div>
          </div>

          {/* Perspective View Mode Switcher Toggle */}
          <div className="glass-panel p-1 flex items-center gap-1 shadow-2xl bg-black/60">
            <button
              onClick={() => setViewMode('tpv')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'tpv' ? 'bg-indigo-600 text-white shadow-md ring-1 ring-white/30' : 'text-slate-300 hover:bg-white/10'
              }`}
              title="GTA Third-Person Follow & Orbit View (Default)"
            >
              <User className="w-3.5 h-3.5 text-cyan-300" />
              <span>GTA 3rd Person</span>
            </button>

            <button
              onClick={() => setViewMode('fpv')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'fpv' ? 'bg-cyan-600 text-white shadow-md ring-1 ring-white/30' : 'text-slate-300 hover:bg-white/10'
              }`}
              title="First-Person Perspective View"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>1st Person</span>
            </button>

            <button
              onClick={() => setViewMode('orbit')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'orbit' ? 'bg-purple-600 text-white shadow-md ring-1 ring-white/30' : 'text-slate-300 hover:bg-white/10'
              }`}
              title="Free Orbit Overview Camera"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Free Orbit</span>
            </button>
          </div>
        </div>

        {/* Quick Zone Selector Buttons - Horizontal Scrollable */}
        <div className="glass-panel p-1.5 flex items-center gap-1.5 shadow-2xl overflow-x-auto no-scrollbar pointer-events-auto max-w-full md:max-w-xl">
          {SYLLABUS_DATA.map((zone) => {
            const isSelected = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                onClick={() => {
                  setActiveZoneId(zone.id);
                  onTeleport(zone.position);
                }}
                className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold tracking-wide transition-all shrink-0 flex items-center gap-1.5 sm:gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-105 ring-1 ring-white/30'
                    : 'hover:bg-white/10 text-slate-300 bg-black/20'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shadow-sm shrink-0"
                  style={{ backgroundColor: zone.color }}
                />
                <span className="font-mono">{zone.code}</span>
                <span className="hidden sm:inline opacity-80 font-medium">({zone.title.split(' ')[0]})</span>
              </button>
            );
          })}
        </div>

        {/* Right Corner Progress & Map Button */}
        <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 pointer-events-auto shrink-0">
          <button
            onClick={() => setShowMap(!showMap)}
            className={`glass-panel px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2 transition-all duration-200 hover:scale-105 ${
              showMap ? 'border-indigo-500 bg-indigo-950/80 text-indigo-300 shadow-indigo-500/30' : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            <Compass className={`w-4 h-4 sm:w-5 sm:h-5 ${showMap ? 'animate-spin' : ''} text-cyan-400`} />
            <span className="text-xs font-bold uppercase tracking-wider">Sectors Map</span>
          </button>

          <div className="glass-panel px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 sm:gap-3">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1 gap-3 sm:gap-4">
                <span className="text-slate-300">Exam Readiness</span>
                <span className="font-mono text-cyan-400 font-bold">{masteredCount} / {totalUnits} ({progressPercent}%)</span>
              </div>
              <div className="w-28 sm:w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* FLOATING PROXIMITY INTERACTION BANNER WHEN PLAYER STANDS NEAR A PEDESTAL */}
      {nearbyUnit && !activeUnit && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-bounce pointer-events-auto">
          <button
            onClick={onOpenNearbyUnit}
            className="glass-panel px-6 py-3.5 bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-2xl border-2 border-cyan-300 flex items-center gap-3 ring-4 ring-cyan-500/30 hover:scale-105 transition-transform cursor-pointer"
          >
            <span className="px-2.5 py-1 bg-black/40 rounded-lg border border-white/20 font-mono text-cyan-300 font-black">
              E
            </span>
            <span>
              Press E or Tap to Open: <span className="text-cyan-200 underline">{nearbyUnit.title}</span>
            </span>
          </button>
        </div>
      )}

      {/* Mini-Map / Quick Sector Fast Travel Overlay */}
      {showMap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6 animate-fade-in pointer-events-auto">
          <div className="glass-panel p-4 sm:p-6 max-w-3xl w-full border border-indigo-500/30 shadow-2xl relative max-h-[88vh] flex flex-col">
            <div className="flex justify-between items-center mb-4 sm:mb-6 shrink-0">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                <h2 className="text-lg sm:text-xl font-bold">Fast-Travel Sector Map</h2>
              </div>
              <button
                onClick={() => setShowMap(false)}
                className="btn-ghost text-xs px-3 py-1.5 font-bold"
              >
                Close [ESC]
              </button>
            </div>

            <p className="text-xs text-slate-300 mb-4 sm:mb-6 font-mono shrink-0">
              Click any Unit below to instantly teleport your avatar to that station inside our 3D Campus.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 overflow-y-auto pr-1 flex-1">
              {SYLLABUS_DATA.map((zone) => (
                <div
                  key={zone.id}
                  className="glass-card p-3.5 sm:p-4 rounded-2xl border-l-4 shadow-md"
                  style={{ borderLeftColor: zone.color }}
                >
                  <div className="flex justify-between items-center mb-2.5 sm:mb-3">
                    <div>
                      <span className="badge font-mono mb-1 font-bold text-[10px]" style={{ backgroundColor: `${zone.color}25`, color: zone.color }}>
                        {zone.code}
                      </span>
                      <h3 className="font-bold text-xs sm:text-sm text-white">{zone.title}</h3>
                    </div>
                    <button
                      onClick={() => {
                        setActiveZoneId(zone.id);
                        onTeleport(zone.position);
                        setShowMap(false);
                      }}
                      className="text-xs font-bold px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-cyan-300 transition-colors flex items-center gap-1 shrink-0"
                    >
                      <MapPin className="w-3.5 h-3.5" /> Visit
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {zone.units.map((unit) => {
                      const unitKey = `${zone.id}-u${unit.unitNumber}`;
                      const isMastered = masteredUnits.includes(unitKey);
                      return (
                        <button
                          key={unitKey}
                          onClick={() => {
                            setActiveZoneId(zone.id);
                            onTeleport(zone.position);
                            setActiveUnit({ ...unit, zoneTitle: zone.title, zoneColor: zone.color, unitKey });
                            setShowMap(false);
                          }}
                          className="w-full flex items-center justify-between text-left p-2.5 rounded-xl bg-black/40 hover:bg-white/10 transition-all text-xs group border border-white/5 hover:border-white/20"
                        >
                          <span className="flex items-center gap-1.5 sm:gap-2 font-medium text-slate-300 group-hover:text-white">
                            <span className="font-mono text-cyan-400 font-bold shrink-0">U{unit.unitNumber}:</span>
                            <span className="truncate max-w-[170px] sm:max-w-[200px]">{unit.title}</span>
                          </span>
                          {isMastered ? (
                            <span className="flex items-center gap-1 text-emerald-400 font-mono text-[10px] font-bold shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Done
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400 group-hover:text-cyan-400 font-mono font-semibold shrink-0">
                              Study →
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Controls Banner */}
      <footer className="fixed bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-40 flex flex-col sm:flex-row items-center justify-between gap-2 pointer-events-none">
        {/* Desktop Controls Instructions */}
        <div className="glass-panel px-4 py-2.5 hidden md:flex items-center gap-3 text-xs text-slate-300 font-mono pointer-events-auto border-t-2 border-t-cyan-500/60 shadow-xl bg-slate-900/90">
          <span className="flex items-center gap-1.5 font-bold text-white">
            <MousePointerClick className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-cyan-300 font-mono">Drag Mouse</kbd>
            <span className="font-semibold text-cyan-200">Orbit Camera Around Player</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1 font-bold text-white">
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-indigo-300 font-mono">WASD</kbd>
            <span className="font-semibold text-slate-200">Run Wherever Camera Looks</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-amber-300 font-bold flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-amber-400 animate-pulse" /> Stand Near Pedestal & Press E (or Click) to Study
          </span>
        </div>

        {/* Mobile Touch Controls Instructions */}
        <div className="glass-panel px-3.5 py-2 flex md:hidden items-center gap-2 text-[11px] text-slate-200 font-mono pointer-events-auto border-t-2 border-t-cyan-500/60 shadow-xl bg-slate-900/90 w-full justify-between">
          <span className="flex items-center gap-1.5 font-bold text-cyan-300">
            <Touchpad className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
            <span>Swipe to Orbit Camera • Joystick/Buttons to Walk</span>
          </span>
          <span className="text-amber-300 font-bold shrink-0">
            👆 Tap Crystals to Study
          </span>
        </div>

        {/* Current Active Zone Badge */}
        <div
          className="glass-panel px-4 py-2 sm:px-5 sm:py-2.5 pointer-events-auto flex items-center gap-2 sm:gap-3 shadow-xl border-b-2 font-semibold text-xs sm:text-sm animate-float bg-slate-900/90 shrink-0 self-end sm:self-auto"
          style={{ borderBottomColor: currentZone.color }}
        >
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full animate-ping shrink-0" style={{ backgroundColor: currentZone.color }} />
          <span>Sector: <span className="text-white font-extrabold tracking-wide">{currentZone.title}</span></span>
        </div>
      </footer>
    </>
  );
}
