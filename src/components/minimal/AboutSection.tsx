import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { AnimatedNumber } from '../shared/AnimatedNumber';
import { ScrollStatementBand } from '../effects/ScrollStatementBand';
import { BlurRevealText } from '../effects/BlurRevealText';

interface MatrixMetric {
  id: string;
  pct: number;
  label: string;
  title: string;
  activeLegend: string;
  dimLegend: string;
  detail: string;
}

const MATRIX_METRICS: MatrixMetric[] = [
  {
    id: 'tests',
    pct: 90,
    label: '90+',
    title: 'Automated Verification Rigor',
    activeLegend: '90 Passing Test Suites (ELA + Checksums)',
    dimLegend: '10 Edge-case Hardening Targets',
    detail: '90 automated unit & integration tests verifying DocuShield AI tamper detection, Verhoeff D5, and ICAO 7-3-1 math.',
  },
  {
    id: 'roc',
    pct: 94,
    label: '94%',
    title: 'Forensic ROC-AUC Score',
    activeLegend: '94% True Positive Forensic Detection',
    dimLegend: '6% Degraded Scan Margin',
    detail: 'Calibrated 5-level multimodal fusion combining pixel error level analysis with 128D facial similarity.',
  },
  {
    id: 'latency',
    pct: 84,
    label: '<42ms',
    title: 'API Optimization Headroom',
    activeLegend: '84% Latency Reduction via ONNX + FastAPI',
    dimLegend: '16% Baseline Network I/O Overhead',
    detail: 'Decoupled asynchronous inference pipelines engineered for real-time edge & border screening.',
  },
];

export const AboutSection: React.FC = () => {
  const [activeMetricIdx, setActiveMetricIdx] = useState(0);
  const currentMetric = MATRIX_METRICS[activeMetricIdx];

  const highlights = [
    {
      label: 'Automated Tests',
      value: '90+',
      detail: 'Passing test suite covering tamper-detection and checksum math.',
      icon: <CheckCircle2 className="w-4 h-4 text-[#ff9a45]" />,
    },
    {
      label: 'Inference Latency',
      value: '<42ms',
      detail: 'Benchmarked CPU/GPU runtime with decoupled FastAPI.',
      icon: <Zap className="w-4 h-4 text-[#e864a8]" />,
    },
    {
      label: 'Verified Categories',
      value: '5 ID Types',
      detail: 'Passports, Visas, Aadhaar, Driving Licences, Permits.',
      icon: <ShieldCheck className="w-4 h-4 text-[#8f6cf0]" />,
    },
    {
      label: 'SIH 2026 Target',
      value: 'SIH26188',
      detail: 'National forensic document screening problem statement.',
      icon: <GraduationCap className="w-4 h-4 text-emerald-400" />,
    },
  ];

  // Helper for dot gradient across active 10x10 matrix indices
  const getDotColor = (idx: number) => {
    const ratio = idx / Math.max(currentMetric.pct - 1, 1);
    if (ratio < 0.35) return '#ff9a45';
    if (ratio < 0.72) return '#e864a8';
    return '#8f6cf0';
  };

  return (
    <section id="about" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10">
      {/* Scroll-Driven Character Reveal Manifesto Band */}
      <ScrollStatementBand statement="Great AI engineering isn't magic prompts in isolated notebooks. It is deterministic rigor, low-latency pipelines, and systems built to survive production reality." />

      {/* Section Heading */}
      <div className="mb-12">
        <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] flex items-center gap-2 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>— ENGINEERING TELEMETRY & MANIFESTO</span>
        </span>
        <BlurRevealText
          text="Numbers Behind the Architecture."
          gradientHighlight="Architecture."
          className="fx-h2 text-4xl sm:text-5xl lg:text-6xl"
        />
      </div>

      {/* Asymmetric 10x10 Dot Matrix Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
        {/* Left: Giant Stat + Interactive Metric Tabs + Narrative (Cols 1-6) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            {/* Mode Switcher */}
            <div className="inline-flex flex-wrap gap-2 mb-6">
              {MATRIX_METRICS.map((m, i) => (
                <button
                  key={m.id}
                  onClick={() => setActiveMetricIdx(i)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    activeMetricIdx === i
                      ? 'bg-white text-[#0b0b0f] border-white shadow-[0_0_20px_-4px_rgba(255,255,255,0.45)]'
                      : 'bg-[#0e0e12] text-[#b9b9c0] border-white/10 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {m.title}
                </button>
              ))}
            </div>

            {/* Oversized Gradient Metric */}
            <motion.div
              key={currentMetric.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="font-sans font-extrabold text-[64px] sm:text-[84px] leading-none tracking-[-0.04em] fx-grad-text">
                {currentMetric.label}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#f5f5f7] mt-2">
                {currentMetric.title}
              </h3>
              <p className="text-sm sm:text-base text-[#b9b9c0] mt-2 leading-relaxed max-w-xl">
                {currentMetric.detail}
              </p>
            </motion.div>
          </div>

          {/* Education Dark Card */}
          <div className="fx-card rounded-2xl p-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff9a45]/20 via-[#e864a8]/20 to-[#8f6cf0]/20 border border-white/10 flex items-center justify-center text-[#ff9a45] shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold text-[#ff8a3d] uppercase tracking-wider">
                Education · 2025 – 2029
              </div>
              <h4 className="font-sans font-bold text-base sm:text-lg text-[#f5f5f7] mt-1">
                Lovely Professional University (LPU)
              </h4>
              <p className="text-xs sm:text-sm text-[#b9b9c0] mt-0.5">
                B.Tech CSE (Specialization: Artificial Intelligence &amp; Machine Learning)
              </p>
              <div className="text-xs font-mono text-[#71717a] mt-2">
                Jalandhar, Punjab, India · First-Principles Engineering Track
              </div>
            </div>
          </div>
        </div>

        {/* Right: 10x10 Interactive Animated Dot Matrix Card (Cols 7-12) */}
        <div className="lg:col-span-6 fx-card-glow rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="font-mono text-xs uppercase tracking-wider text-[#b9b9c0]">
              MATRIX TELEMETRY // 10×10 GRID
            </span>
            <span className="font-mono text-xs font-bold text-[#ff9a45]">
              {currentMetric.pct} / 100 NODES ACTIVE
            </span>
          </div>

          {/* 100 Dots Grid */}
          <div className="grid grid-cols-10 gap-2.5 sm:gap-3.5 my-7 mx-auto w-full max-w-[380px]">
            {Array.from({ length: 100 }).map((_, idx) => {
              const isActive = idx < currentMetric.pct;
              const color = isActive ? getDotColor(idx) : 'rgba(255,255,255,0.1)';
              return (
                <motion.div
                  key={`${currentMetric.id}-${idx}`}
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.25,
                    delay: (idx % 20) * 0.015,
                  }}
                  whileHover={{ scale: 1.45 }}
                  className="aspect-square rounded-full transition-shadow"
                  style={{
                    backgroundColor: color,
                    boxShadow: isActive ? `0 0 10px ${color}80` : 'none',
                  }}
                />
              );
            })}
          </div>

          {/* Matrix Legend */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#f5f5f7] font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#ff9a45] via-[#e864a8] to-[#8f6cf0]" />
              <span>{currentMetric.activeLegend}</span>
            </div>
            <div className="flex items-center gap-2 text-[#71717a]">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span>{currentMetric.dimLegend}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Compact Metric Pills Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="fx-card rounded-2xl p-5 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="p-2 rounded-xl bg-white/[0.05] border border-white/10 group-hover:border-[#e864a8]/40 transition-colors">
                {item.icon}
              </span>
              <span className="text-[10px] font-mono text-[#71717a] font-bold uppercase tracking-wider">
                VERIFIED
              </span>
            </div>
            <div>
              <div className="font-sans font-extrabold text-2xl text-white">
                {item.label === 'Automated Tests' ? (
                  <AnimatedNumber value={90} suffix="+" />
                ) : item.label === 'Inference Latency' ? (
                  <AnimatedNumber value={42} prefix="<" suffix="ms" />
                ) : (
                  item.value
                )}
              </div>
              <div className="text-xs font-bold text-[#f5f5f7] mt-1">{item.label}</div>
              <p className="text-[11px] text-[#b9b9c0] mt-1 leading-snug">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
