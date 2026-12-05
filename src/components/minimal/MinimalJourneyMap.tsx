import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Radio,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Sparkles,
  Activity,
  Scan,
  Eye,
  Cpu,
  Code2,
} from 'lucide-react';
import { JOURNEY_WAYPOINTS, JourneyWaypoint } from '../editorial/EditorialJourneyMap';
import { BlurRevealText } from '../effects/BlurRevealText';

/**
 * Custom animated visual artwork inside the right half of each Sticky Card,
 * matching the glowing Python / Neural Brain / Particle Flow / Agent Graph cards inside the dark orbital card.
 */
const StickyCardArtwork: React.FC<{ idx: number }> = ({ idx }) => {
  if (idx === 0) {
    return (
      <div className="relative w-full h-48 sm:h-56 rounded-2xl bg-[#07070b] border border-white/10 flex items-center justify-center overflow-hidden">
        <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#ff9a45]/30 via-[#e864a8]/25 to-[#8f6cf0]/30 border border-[#ff9a45]/45 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(255,154,69,0.35)] animate-fx-bob">
          <Code2 className="w-11 h-11 text-[#ff9a45]" />
          <span className="font-mono text-xs font-extrabold text-white mt-1.5">C++ · Python</span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex justify-between font-mono text-[10px] text-[#b9b9c0]">
          <span>O(N) Complexity</span>
          <span className="text-[#ff9a45]">50+ DSA Problems</span>
        </div>
      </div>
    );
  }
  if (idx === 1) {
    return (
      <div className="relative w-full h-48 sm:h-56 rounded-2xl bg-[#07070b] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between font-mono text-[10px] text-[#e864a8]">
          <span>ROC-AUC: 94.2%</span>
          <span>SMOTE · K-FOLD</span>
        </div>
        <svg viewBox="0 0 280 90" className="w-full h-24">
          <path d="M 10 80 Q 80 12 270 14" fill="none" stroke="url(#gradCurveML)" strokeWidth="3.5" strokeLinecap="round" />
          <defs>
            <linearGradient id="gradCurveML" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff9a45" />
              <stop offset="50%" stopColor="#e864a8" />
              <stop offset="100%" stopColor="#8f6cf0" />
            </linearGradient>
          </defs>
          <circle cx="80" cy="42" r="4" fill="#ff9a45" className="animate-ping" />
          <circle cx="170" cy="22" r="4.5" fill="#e864a8" />
          <circle cx="270" cy="14" r="5" fill="#10b981" />
        </svg>
        <div className="font-mono text-[10px] text-emerald-400">Zero cross-validation data leakage ✓</div>
      </div>
    );
  }
  if (idx === 2) {
    return (
      <div className="relative w-full h-48 sm:h-56 rounded-2xl bg-[#07070b] border border-white/10 p-4 flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ top: ['12%', '88%', '12%'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#e864a8] to-transparent shadow-[0_0_12px_#e864a8]"
        />
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl border-2 border-[#e864a8]/60 flex items-center justify-center bg-[#e864a8]/10">
            <Eye className="w-8 h-8 text-[#e864a8]" />
          </div>
          <div className="font-mono text-xs space-y-1">
            <div className="text-white font-bold">FaceNet 128D</div>
            <div className="text-[#ff9a45]">ELA Tamper Scan</div>
            <div className="text-emerald-400">98.4% Confidence</div>
          </div>
        </div>
      </div>
    );
  }
  if (idx === 3) {
    return (
      <div className="relative w-full h-48 sm:h-56 rounded-2xl bg-[#07070b] border border-white/10 p-4 flex flex-col justify-center gap-3 overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          {[
            { label: 'OCR Engine', cls: 'bg-white/[0.05] border-[#ff9a45]/40 text-[#ff9a45]', sep: 'text-[#e864a8]' },
            { label: 'ELA + ORB', cls: 'bg-white/[0.05] border-[#e864a8]/40 text-[#e864a8]', sep: 'text-[#8f6cf0]' },
            { label: 'Verhoeff ✓', cls: 'bg-emerald-500/15 border-emerald-400/50 text-emerald-400' },
          ].map((stage, i) => (
            <React.Fragment key={stage.label}>
              <div className={`flex-1 rounded-xl border p-2.5 text-center font-mono text-[11px] font-bold ${stage.cls}`}>
                {stage.label}
              </div>
              {i < 2 && <span className={`${stage.sep} font-mono text-xs animate-pulse`}>···&gt;</span>}
            </React.Fragment>
          ))}
        </div>
        <div className="text-center font-mono text-[10px] text-[#b9b9c0]">
          SIH26188 Flagship · 5-Level Evidence Fusion &lt;42ms
        </div>
      </div>
    );
  }
  return (
    <div className="relative w-full h-48 sm:h-56 rounded-2xl bg-[#07070b] border border-white/10 p-4 flex items-center justify-center overflow-hidden">
      <div className="flex items-center gap-4">
        {[
          { label: 'Agents', color: '#ff9a45' },
          { label: 'ONNX', color: '#e864a8' },
          { label: 'Docker', color: '#8f6cf0' },
        ].map((n, i) => (
          <div
            key={n.label}
            style={{ borderColor: n.color, animationDelay: `${i * 0.3}s` }}
            className="w-16 h-16 rounded-2xl bg-[#13131b] border flex flex-col items-center justify-center animate-fx-bob"
          >
            <Cpu className="w-5 h-5" style={{ color: n.color }} />
            <span className="font-mono text-[10px] font-bold text-white mt-1">{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MinimalJourneyMap: React.FC = () => {
  // Default to Sticky Stacking Deck on page load (`stack`),
  // with interactive Telemetry Cockpit (`cockpit`) available in 1 click!
  const [viewLayout, setViewLayout] = useState<'stack' | 'cockpit'>('stack');
  const [currentStation, setCurrentStation] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [autoTimerProgress, setAutoTimerProgress] = useState(0);
  const [visualizerMode, setVisualizerMode] = useState<'radar' | 'vision' | 'tensor'>('radar');

  useEffect(() => {
    if (!isPlaying) {
      setAutoTimerProgress(0);
      return;
    }

    const intervalDuration = speed === 1 ? 40 : 20;
    const timer = setInterval(() => {
      setAutoTimerProgress((prev) => {
        if (prev >= 100) {
          setCurrentStation((curr) => (curr + 1) % JOURNEY_WAYPOINTS.length);
          return 0;
        }
        return prev + 1;
      });
    }, intervalDuration);

    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  const handleNextStation = () => {
    setCurrentStation((prev) => (prev + 1) % JOURNEY_WAYPOINTS.length);
    setAutoTimerProgress(0);
  };

  const handlePrevStation = () => {
    setCurrentStation((prev) => (prev - 1 + JOURNEY_WAYPOINTS.length) % JOURNEY_WAYPOINTS.length);
    setAutoTimerProgress(0);
  };

  const handleSelectStation = (index: number) => {
    setCurrentStation(index);
    setAutoTimerProgress(0);
  };

  const activeWaypoint: JourneyWaypoint = JOURNEY_WAYPOINTS[currentStation];

  const mapNodes = [
    { x: 80, y: 245, label: "01 AUG '25", code: 'LPU-01' },
    { x: 170, y: 190, label: "02 OCT '25", code: 'STAT-02' },
    { x: 260, y: 140, label: "03 DEC '25", code: 'CV-03' },
    { x: 355, y: 100, label: "04 FEB '26", code: 'SIH-04' },
    { x: 440, y: 55, label: '05 2026+', code: 'MLOPS-05' },
  ];

  const outcomesPill = [
    'C++ & Python memory-aware DSA',
    'Statistically rigorous ML models',
    'Real-time biometric & ELA forensics',
    'Smart India Hackathon 2026 Qualifier',
    'Distributed edge AI microservices',
  ];

  const cardSurfaceStyles = [
    'from-[#261512] via-[#120f17] to-[#0b0b0f]',
    'from-[#261322] via-[#13101a] to-[#0b0b0f]',
    'from-[#18142b] via-[#111019] to-[#0b0b0f]',
    'from-[#2a1816] via-[#211220] to-[#0b0b0f]',
    'from-[#0f241f] via-[#101418] to-[#0b0b0f]',
  ];

  return (
    <section id="journey" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10">
      {/* 1. HEADER & CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] flex items-center gap-1.5 mb-3">
            <Compass className="w-4 h-4 text-[#ff8a3d] animate-[spin_16s_linear_infinite]" />
            <span>— ENGINEERING TRAJECTORY &amp; ROADMAP</span>
          </span>
          <BlurRevealText
            text="What I Build Phase by Phase."
            gradientHighlight="Phase."
            className="fx-h2 text-4xl sm:text-5xl lg:text-6xl"
          />
          <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mt-3 leading-relaxed">
            5 engineering milestones—each stacking directly into real production systems. Toggle between the Sticky Phase Deck and the interactive Telemetry Cockpit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
          <div className="inline-flex items-center bg-[#0e0e12] border border-white/15 rounded-full p-1 text-xs font-semibold">
            {([
              { id: 'stack', label: 'Sticky Phase Deck' },
              { id: 'cockpit', label: 'Telemetry Cockpit' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setViewLayout(tab.id)}
                className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  viewLayout === tab.id
                    ? 'bg-gradient-to-r from-[#ff9a45] via-[#e864a8] to-[#8f6cf0] text-black font-bold'
                    : 'text-[#b9b9c0] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {viewLayout === 'cockpit' && (
            <>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-2 bg-white text-[#0b0b0f] hover:bg-slate-200 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pause' : 'Traverse'}</span>
              </button>

              <button
                onClick={() => setSpeed(speed === 1 ? 2 : 1)}
                className="hidden sm:inline-flex items-center px-3 py-2 rounded-full text-xs font-mono font-bold bg-[#0e0e12] text-white border border-white/15 hover:border-[#e864a8] transition-colors cursor-pointer"
              >
                {speed}X
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrevStation}
                  className="w-8 h-8 rounded-full bg-[#0e0e12] border border-white/15 flex items-center justify-center text-white hover:border-[#ff9a45] transition-all cursor-pointer"
                  aria-label="Previous Waypoint"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleNextStation}
                  className="w-8 h-8 rounded-full bg-[#0e0e12] border border-white/15 flex items-center justify-center text-white hover:border-[#e864a8] transition-all cursor-pointer"
                  aria-label="Next Waypoint"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* DEFAULT VIEW: STICKY STACKING CARDS        */}
      {/* =================================================================== */}
      {viewLayout === 'stack' && (
        <div className="space-y-8 relative">
          {JOURNEY_WAYPOINTS.map((wp, idx) => (
            <div
              key={wp.id}
              style={{ top: `${88 + idx * 14}px` }}
              className={`sticky rounded-3xl p-6 sm:p-9 border border-white/15 bg-gradient-to-br ${cardSurfaceStyles[idx % cardSurfaceStyles.length]} shadow-[0_28px_70px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-extrabold text-[#ff9a45] uppercase tracking-wider">
                      {wp.stationNum} · {wp.timeframe}
                    </span>
                    <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-400 border border-white/10">
                      {wp.status}
                    </span>
                  </div>

                  <h3 className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                    {wp.title}
                  </h3>

                  <p className="text-sm text-[#b9b9c0] leading-relaxed">{wp.narrative}</p>

                  {/* Outcome Pill (outcome highlight) */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/60 border border-white/15 text-xs font-semibold text-white shadow-inner">
                    <span className="text-[#ff9a45] font-bold">→</span>
                    <span>{outcomesPill[idx]}</span>
                  </div>
                </div>

                {/* Right Animated Glow Simulation Box */}
                <div className="lg:col-span-5">
                  <StickyCardArtwork idx={idx} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =================================================================== */}
      {/* INTERACTIVE MODE B: AI/ML TELEMETRY COCKPIT (RADAR / VISION / TENSOR) */}
      {/* =================================================================== */}
      {viewLayout === 'cockpit' && (
        <div className="fx-card-glow rounded-3xl overflow-hidden">
          <div className="bg-[#08080b] border-b border-white/10 p-4 sm:p-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
              {JOURNEY_WAYPOINTS.map((wp, idx) => {
                const isCurrent = currentStation === idx;
                const isPast = idx < currentStation;

                return (
                  <button
                    key={wp.id}
                    onClick={() => handleSelectStation(idx)}
                    className={`p-3 rounded-2xl text-left transition-all cursor-pointer border ${
                      isCurrent
                        ? 'bg-[#16161d] border-[#e864a8] shadow-[0_0_24px_-6px_rgba(232,100,168,0.45)]'
                        : isPast
                        ? 'bg-white/[0.04] border-white/15 hover:border-white/30'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          isCurrent
                            ? 'bg-gradient-to-r from-[#ff9a45] to-[#e864a8] text-black'
                            : isPast
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-white/10 text-[#b9b9c0]'
                        }`}
                      >
                        {wp.stationNum}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#71717a]">{wp.monthLabel}</span>
                    </div>
                    <div className="font-sans font-bold text-xs text-white truncate">{wp.title}</div>
                    <div className="text-[10px] text-[#ff9a45] font-mono mt-0.5 truncate">{wp.status}</div>
                  </button>
                );
              })}
            </div>

            <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#ff9a45] via-[#e864a8] to-[#8f6cf0]"
                style={{
                  width: isPlaying
                    ? `${((currentStation + autoTimerProgress / 100) / JOURNEY_WAYPOINTS.length) * 100}%`
                    : `${((currentStation + 1) / JOURNEY_WAYPOINTS.length) * 100}%`,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-6 bg-[#050609] text-white p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 select-none min-h-[450px]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3 z-10">
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-0.5 text-[10px] font-mono">
                  <button
                    onClick={() => setVisualizerMode('radar')}
                    className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer ${
                      visualizerMode === 'radar'
                        ? 'bg-gradient-to-r from-[#ff9a45] to-[#e864a8] text-black font-bold'
                        : 'text-[#b9b9c0] hover:text-white'
                    }`}
                  >
                    <Radio className="w-3 h-3" />
                    <span>RADAR</span>
                  </button>
                  <button
                    onClick={() => setVisualizerMode('vision')}
                    className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer ${
                      visualizerMode === 'vision'
                        ? 'bg-gradient-to-r from-[#ff9a45] to-[#e864a8] text-black font-bold'
                        : 'text-[#b9b9c0] hover:text-white'
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>VISION HUD</span>
                  </button>
                  <button
                    onClick={() => setVisualizerMode('tensor')}
                    className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer ${
                      visualizerMode === 'tensor'
                        ? 'bg-gradient-to-r from-[#ff9a45] to-[#e864a8] text-black font-bold'
                        : 'text-[#b9b9c0] hover:text-white'
                    }`}
                  >
                    <Activity className="w-3 h-3" />
                    <span>TENSORS</span>
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>{activeWaypoint.coordinates.lat}</span>
                </div>
              </div>

              <div className="relative w-full aspect-[5/3.4] my-auto flex items-center justify-center overflow-hidden rounded-2xl bg-[#08090d] border border-white/10 shadow-inner">
                {visualizerMode === 'radar' && (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <svg viewBox="0 0 500 320" className="w-full h-full absolute inset-0">
                      <defs>
                        <pattern id="radarGridCds" width="25" height="25" patternUnits="userSpaceOnUse">
                          <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                        </pattern>
                        <linearGradient id="splineCds" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#ff9a45" />
                          <stop offset="50%" stopColor="#e864a8" />
                          <stop offset="100%" stopColor="#8f6cf0" />
                        </linearGradient>
                      </defs>

                      <rect width="500" height="320" fill="url(#radarGridCds)" />

                      {(() => {
                        const center = mapNodes[currentStation];
                        return (
                          <g>
                            <circle cx={center.x} cy={center.y} r="35" fill="none" stroke="#ff9a45" strokeWidth="0.8" strokeDasharray="3 3" strokeOpacity="0.5" />
                            <circle cx={center.x} cy={center.y} r="75" fill="none" stroke="#e864a8" strokeWidth="0.8" strokeDasharray="4 4" strokeOpacity="0.35" />
                            <circle cx={center.x} cy={center.y} r="120" fill="none" stroke="#8f6cf0" strokeWidth="0.6" strokeDasharray="5 5" strokeOpacity="0.22" />
                            <line x1={center.x - 160} y1={center.y} x2={center.x + 160} y2={center.y} stroke="rgba(232,100,168,0.22)" strokeWidth="0.6" strokeDasharray="2 4" />
                            <line x1={center.x} y1={center.y - 160} x2={center.x} y2={center.y + 160} stroke="rgba(232,100,168,0.22)" strokeWidth="0.6" strokeDasharray="2 4" />
                          </g>
                        );
                      })()}

                      <path
                        d="M 80 245 C 120 220, 145 205, 170 190 C 215 165, 235 150, 260 140 C 305 120, 330 110, 355 100 C 395 85, 415 70, 440 55"
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M 80 245 C 120 220, 145 205, 170 190 C 215 165, 235 150, 260 140 C 305 120, 330 110, 355 100 C 395 85, 415 70, 440 55"
                        fill="none"
                        stroke="url(#splineCds)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        style={{
                          strokeDasharray: 500,
                          strokeDashoffset: 500 - (currentStation / (JOURNEY_WAYPOINTS.length - 1)) * 500,
                          transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />

                      {mapNodes.map((node, idx) => {
                        const isCurrent = currentStation === idx;
                        const isVisited = idx <= currentStation;
                        return (
                          <g key={idx} onClick={() => handleSelectStation(idx)} className="cursor-pointer">
                            {isCurrent && (
                              <circle
                                cx={node.x}
                                cy={node.y}
                                r="15"
                                fill="none"
                                stroke="#e864a8"
                                strokeWidth="1.5"
                                className="animate-ping"
                                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                              />
                            )}
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={isCurrent ? '7' : '4.5'}
                              fill={isCurrent ? '#ff9a45' : isVisited ? '#e864a8' : '#3f3f46'}
                              stroke="#08090d"
                              strokeWidth="2"
                            />
                            <text
                              x={node.x}
                              y={node.y + (idx % 2 === 0 ? 18 : -12)}
                              textAnchor="middle"
                              className={`font-mono text-[8.5px] font-bold ${isCurrent ? 'fill-white' : 'fill-zinc-400'}`}
                            >
                              {node.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {(() => {
                      const center = mapNodes[currentStation];
                      return (
                        <motion.div
                          className="absolute pointer-events-none rounded-full"
                          style={{
                            left: `${(center.x / 500) * 100}%`,
                            top: `${(center.y / 320) * 100}%`,
                            width: '220px',
                            height: '220px',
                            marginLeft: '-110px',
                            marginTop: '-110px',
                            background:
                              'conic-gradient(from 0deg, rgba(232, 100, 168, 0.35) 0deg, rgba(255, 154, 69, 0.08) 50deg, transparent 50deg)',
                          }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                        />
                      );
                    })()}

                    <div className="absolute top-3 left-3 bg-black/80 border border-white/10 px-2.5 py-1 rounded-md text-[9px] font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-zinc-300">TARGET:</span>
                      <span className="text-[#ff9a45] font-bold">{mapNodes[currentStation].code}</span>
                    </div>
                  </div>
                )}

                {visualizerMode === 'vision' && (
                  <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
                    <motion.div
                      className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff9a45] to-transparent shadow-[0_0_12px_#e864a8] z-20 pointer-events-none"
                      animate={{ top: ['8%', '92%', '8%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <div className="relative w-52 h-36 mx-auto my-auto border border-[#e864a8]/40 rounded-xl bg-black/50 flex flex-col justify-around p-3 font-mono">
                      <div className="flex justify-between text-[8px] text-[#ff9a45]">
                        <span>OCR: EASYOCR</span>
                        <span className="text-emerald-400">98.4% CONF</span>
                      </div>
                      <div className="flex items-center gap-3 justify-center">
                        <Eye className="w-5 h-5 text-[#e864a8]" />
                        <div className="text-[9px] text-zinc-200">
                          <div>ICAO 9303: PASS</div>
                          <div className="text-emerald-400 font-bold">VERHOEFF D5: VALID</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-[8px] text-zinc-400">
                        <span>ELA RESAVE: 95%</span>
                        <span className="text-[#8f6cf0]">LATENCY: &lt;42ms</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400">
                      <span className="flex items-center gap-1 text-[#ff9a45]">
                        <Scan className="w-3 h-3" /> CV FORENSIC PIPELINE ACTIVE
                      </span>
                      <span>128D VECTOR SPACE</span>
                    </div>
                  </div>
                )}

                {visualizerMode === 'tensor' && (
                  <div className="relative w-full h-full p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-[#ff9a45] font-bold">LOSS GRADIENT OPTIMIZATION</span>
                      <span className="text-emerald-400">CONVERGED (η = 0.001)</span>
                    </div>
                    <div className="relative w-full h-24 my-auto">
                      <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                        <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                        <motion.path
                          d="M 10 15 C 60 20, 100 65, 160 75 C 220 85, 280 82, 390 85"
                          fill="none"
                          stroke="#e864a8"
                          strokeWidth="3"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.8, ease: 'easeOut' }}
                        />
                        <circle cx="390" cy="85" r="4" fill="#10B981" />
                      </svg>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[9px] font-mono bg-white/5 border border-white/10 rounded-lg p-2">
                      <div>
                        <span className="text-zinc-400 block">BATCH LOSS</span>
                        <span className="text-[#ff9a45] font-bold">0.0382</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block">THROUGHPUT</span>
                        <span className="text-white font-bold">142 req/sec</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block">ACCELERATION</span>
                        <span className="text-emerald-400 font-bold">CUDA ONNX</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-[#0e0e12] border border-white/10 rounded-xl p-3 z-10 mt-3 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] font-mono text-zinc-400 uppercase block">Active Neural Telemetry</span>
                  <span className="text-[11px] font-mono font-bold text-white block">{activeWaypoint.phase}</span>
                </div>
                <div className="flex items-end gap-1 h-6 shrink-0">
                  {[14, 22, 10, 18, 24, 12, 20, 8, 16, 22, 12, 19, 10, 24, 15, 20].map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-gradient-to-t from-[#ff9a45] via-[#e864a8] to-[#8f6cf0] rounded-full"
                      animate={{ height: [4, h, 6, Math.max(8, h * 0.9), 4] }}
                      transition={{ duration: 0.8 + (i % 5) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between bg-[#0b0b0f]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWaypoint.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-mono font-bold text-[#ff9a45] bg-[#ff9a45]/10 border border-[#ff9a45]/30 px-2.5 py-1 rounded-md uppercase tracking-wider">
                        WAYPOINT {activeWaypoint.stationNum} // {activeWaypoint.timeframe}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-[#b9b9c0] bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md">
                        <MapPin className="w-3 h-3 text-[#e864a8]" />
                        <span>{activeWaypoint.location}</span>
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
                      {activeWaypoint.title}
                    </h3>
                    <p className="text-sm font-semibold fx-grad-text mt-1.5">{activeWaypoint.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#b9b9c0] leading-relaxed">{activeWaypoint.narrative}</p>

                  {activeWaypoint.metrics && activeWaypoint.metrics.length > 0 && (
                    <div>
                      <span className="text-[11px] font-mono font-bold text-[#71717a] uppercase tracking-wider block mb-2">
                        Key Deliverables &amp; Verifiable Benchmarks
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {activeWaypoint.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="bg-white/[0.04] border border-white/10 rounded-xl p-3 flex items-center gap-2.5"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white truncate">{m.value}</div>
                              <div className="text-[10px] font-mono text-[#b9b9c0] uppercase truncate">
                                {m.label}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeWaypoint.technologies && activeWaypoint.technologies.length > 0 && (
                    <div>
                      <span className="text-[11px] font-mono font-bold text-[#71717a] uppercase tracking-wider block mb-2">
                        Ecosystem &amp; Applied Technologies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeWaypoint.technologies.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-[#121218] border border-white/10 text-[#f5f5f7] font-mono text-[11px] rounded-lg"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#b9b9c0]">
                      <Sparkles className="w-3.5 h-3.5 text-[#ff9a45]" />
                      <span>
                        Station {activeWaypoint.stationNum} of {JOURNEY_WAYPOINTS.length}
                      </span>
                    </div>

                    <a href="#projects" className="fx-btn-primary text-xs px-4 py-2">
                      <span>Explore Engineered Systems</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
