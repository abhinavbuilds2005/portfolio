import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  ArrowRight,
  Code,
  Trophy,
  ShoppingCart,
  Cpu,
  Sparkles,
  Zap,
  ShieldCheck,
  Database,
  Fingerprint,
  TrendingUp,
} from 'lucide-react';
import { Project } from '../../lib/types';
import { PROJECTS } from '../../data/projects';
import { BlurRevealText } from '../effects/BlurRevealText';

interface FeaturedProjectsProps {
  onOpenCaseStudy: (project: Project) => void;
}

/**
 * Live continuous mini-UI simulations inside each of the 6 3x2 Project Cards.
 */
const ProjectSimulationCanvas: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'docushield':
      return (
        <div
          className="h-44 p-4 relative overflow-hidden flex flex-col justify-between border-b border-white/10"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(239,68,68,0.32), #0a0a0e 75%)' }}
        >
          {/* Sweeping Laser Line */}
          <motion.div
            animate={{ top: ['10%', '88%', '10%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff9a45] to-transparent shadow-[0_0_12px_#ff9a45]"
          />
          <div className="bg-black/75 border border-white/10 rounded-xl p-2.5 font-mono text-[11px] flex items-center justify-between">
            <span className="text-zinc-300">ela_check(aadhaar_img)</span>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">✗ Bypass Blocked</span>
          </div>
          <div className="bg-black/85 border border-emerald-500/40 rounded-xl p-2.5 font-mono text-[11px] flex items-center justify-between shadow-lg">
            <span className="text-white">verhoeff_d5(uid)</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">✓ Valid &lt;42ms</span>
          </div>
        </div>
      );

    case 'smartcart':
      return (
        <div
          className="h-44 p-4 relative overflow-hidden flex flex-col justify-between border-b border-white/10"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(16,185,129,0.3), #0a0a0e 75%)' }}
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold">
              PCA 3D · 85% Var
            </span>
            <span className="text-[10px] font-mono text-[#b9b9c0]">K-Means Silhouette</span>
          </div>
          <div className="flex items-end gap-2 h-20 pt-2">
            {[45, 82, 60, 95, 70, 52, 88].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%`, animation: `fx-bxBar 2s ease-in-out ${i * 0.16}s infinite` }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-500/40 to-emerald-400 origin-bottom"
              />
            ))}
          </div>
        </div>
      );

    case 'ats-resume-analyzer':
      return (
        <div
          className="h-44 p-4 relative overflow-hidden flex flex-col justify-between border-b border-white/10"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(232,100,168,0.34), #0a0a0e 75%)' }}
        >
          {/* Sweeping NLP Embedding Scanner */}
          <motion.div
            animate={{ left: ['-18%', '108%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 bottom-0 w-10 bg-gradient-to-r from-transparent via-[#e864a8]/25 to-transparent pointer-events-none"
          />
          <div className="grid grid-cols-3 gap-2 relative z-10">
            {[
              { label: 'Semantic', pct: '94%', w: '94%', color: '#e864a8' },
              { label: 'Format', pct: '92%', w: '92%', color: '#ff9a45' },
              { label: 'Keywords', pct: '89%', w: '89%', color: '#8f6cf0' },
            ].map((item, i) => (
              <div key={item.label} className="bg-black/75 border border-white/10 rounded-xl p-2 text-center overflow-hidden">
                <div className="font-mono text-xs font-extrabold" style={{ color: item.color }}>
                  {item.pct}
                </div>
                <div className="text-[9px] text-[#b9b9c0] mt-0.5">{item.label}</div>
                <div className="h-1 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0.35 }}
                    animate={{ scaleX: [0.45, 1, 0.72, 1] }}
                    transition={{ duration: 2.4, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ backgroundColor: item.color, transformOrigin: 'left', width: item.w }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="bg-black/80 border border-[#e864a8]/40 rounded-xl px-3 py-2 flex items-center justify-between text-[11px] font-mono relative z-10">
            <span className="text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e864a8] animate-ping" />
              Rolling Chunks (MiniLM-L6)
            </span>
            <span className="text-[#e864a8] font-bold">92% ATS ✓</span>
          </div>
        </div>
      );

    case 'attendpro':
      return (
        <div
          className="h-44 p-4 relative overflow-hidden flex items-center justify-between gap-2 border-b border-white/10"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(6,182,212,0.3), #0a0a0e 75%)' }}
        >
          {/* FaceNet 128D with continuous vertical biometric scan line */}
          <div className="flex-1 h-24 rounded-xl bg-black/75 border border-cyan-400/40 flex flex-col items-center justify-center p-2 relative overflow-hidden">
            <motion.div
              animate={{ top: ['8%', '86%', '8%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee]"
            />
            <Fingerprint className="w-6 h-6 text-cyan-400" />
            <span className="font-mono text-[9px] text-white mt-1.5">FaceNet 128D</span>
          </div>

          {/* Animated fusion packet traveling across modality bridge */}
          <div className="relative w-8 flex items-center justify-center">
            <div className="w-full h-px bg-gradient-to-r from-cyan-400/50 to-[#8f6cf0]/50" />
            <motion.span
              animate={{ x: [-12, 12, -12] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]"
            />
          </div>

          {/* Voiceprint with continuous multi-band equalizer bars */}
          <div className="flex-1 h-24 rounded-xl bg-black/75 border border-[#8f6cf0]/45 flex flex-col items-center justify-center p-2">
            <div className="flex items-end gap-1 h-6">
              {[45, 90, 65, 100, 55].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%`, animation: `fx-bxBar 1.2s ease-in-out ${i * 0.14}s infinite` }}
                  className="w-1 rounded-full bg-gradient-to-t from-[#8f6cf0] to-cyan-300 origin-bottom"
                />
              ))}
            </div>
            <span className="font-mono text-[9px] text-white mt-1.5">Voiceprint</span>
          </div>
        </div>
      );

    case 'creditwise':
      return (
        <div
          className="h-44 p-4 relative overflow-hidden flex flex-col justify-between border-b border-white/10"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(59,130,246,0.34), #0a0a0e 75%)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {['SMOTE', 'PR-AUC 0.89', 'SHAP'].map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 font-mono text-[9px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping shrink-0" />
          </div>

          {/* Live animated SHAP Risk Attribution Bars + Gliding Threshold Cursor */}
          <div className="relative flex items-end gap-1.5 h-14 px-2 pt-1">
            {[38, 62, 48, 86, 72, 92, 58, 80].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%`, animation: `fx-bxBar 1.9s ease-in-out ${i * 0.13}s infinite` }}
                className="flex-1 rounded-t bg-gradient-to-t from-blue-600/40 via-sky-400/80 to-emerald-400 origin-bottom"
              />
            ))}
            <motion.div
              animate={{ left: ['10%', '86%', '10%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 bottom-0 w-0.5 bg-sky-300/80 shadow-[0_0_8px_#38bdf8] pointer-events-none"
            />
          </div>

          <div className="bg-black/80 border border-white/15 rounded-xl p-2 flex items-center justify-between font-mono text-[11px]">
            <span className="text-zinc-300">Default Risk Model</span>
            <span className="text-emerald-400 font-bold">0% CV Leakage ✓</span>
          </div>
        </div>
      );

    default:
      return (
        <div
          className="h-44 p-4 relative overflow-hidden flex flex-col justify-between border-b border-white/10"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,154,69,0.3), #0a0a0e 75%)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-[10px] text-zinc-400 ml-1">portfolio.build()</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff9a45] animate-ping" />
          </div>
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="px-2.5 py-1.5 rounded-lg bg-black/75 border border-white/10 text-zinc-300 flex items-center justify-between">
              <span>$ tsc --noEmit &amp;&amp; vite build</span>
              <span className="text-[#ff9a45] animate-pulse">●</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold relative overflow-hidden">
              <motion.div
                animate={{ x: ['-100%', '220%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent pointer-events-none"
              />
              <span className="relative z-10">✓ Serverless + UI Verified</span>
            </div>
          </div>
        </div>
      );
  }
};

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onOpenCaseStudy }) => {
  const [selectedView, setSelectedView] = useState<'bento' | 'flagship'>('bento');

  const techPills = [
    'Python',
    'PyTorch',
    'OpenCV',
    'EasyOCR',
    'FastAPI',
    'Scikit-Learn',
    'SMOTE',
    'PCA',
    'Sentence Transformers',
    'spaCy',
    'Groq Llama 3',
    'Docker',
    'PostgreSQL',
    'CI/CD',
  ];

  const targetOutcomes = [
    {
      role: 'AI / ML Engineer',
      stack: 'LogReg · SMOTE · PR-AUC · SHAP',
      outcome: 'Calibrated risk pipelines with 0% cross-validation data leakage.',
      icon: <Cpu className="w-5 h-5 text-[#ff9a45]" />,
    },
    {
      role: 'Computer Vision Engineer',
      stack: 'OpenCV · ELA · ORB · FaceNet 128D',
      outcome: 'Pixel-level tamper detection unified with deterministic check digits.',
      icon: <ShieldCheck className="w-5 h-5 text-[#e864a8]" />,
    },
    {
      role: 'Applied GenAI Builder',
      stack: 'Groq LPU · MiniLM-L6 · spaCy · RAG',
      outcome: 'Zero-truncation rolling chunk retrieval + deterministic fallbacks.',
      icon: <Sparkles className="w-5 h-5 text-[#8f6cf0]" />,
    },
    {
      role: 'AI Backend Engineer',
      stack: 'FastAPI · Docker · ONNX · Postgres',
      outcome: 'Decoupled async REST microservices benchmarked under 42ms.',
      icon: <Database className="w-5 h-5 text-emerald-600" />,
    },
  ];

  const getBadgeIcon = (id: string) => {
    switch (id) {
      case 'docushield':
        return <Trophy className="w-4 h-4 text-[#ff9a45]" />;
      case 'smartcart':
        return <ShoppingCart className="w-4 h-4 text-emerald-400" />;
      case 'ats-resume-analyzer':
        return <Cpu className="w-4 h-4 text-[#e864a8]" />;
      case 'attendpro':
        return <Fingerprint className="w-4 h-4 text-cyan-400" />;
      case 'creditwise':
        return <TrendingUp className="w-4 h-4 text-blue-400" />;
      default:
        return <Code className="w-4 h-4 text-[#ff9a45]" />;
    }
  };

  const docushield = PROJECTS.find((p) => p.id === 'docushield') || PROJECTS[0];

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-white/10">
      <div className="px-5 sm:px-10 max-w-7xl mx-auto">
        {/* 1. HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] block mb-3">
              — WHAT I&apos;VE SHIPPED
            </span>
            <BlurRevealText
              text="Build 6+ Deployed AI Systems."
              gradientHighlight="6+ Deployed"
              className="fx-h2 text-4xl sm:text-5xl lg:text-6xl"
            />
            <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mt-3 leading-relaxed">
              Every card below runs a live simulation preview of the underlying engineering architecture. Click any card to inspect full benchmarks, tradeoffs, and live links.
            </p>
          </div>

          <div className="inline-flex items-center bg-[#0e0e12] border border-white/15 rounded-full p-1 text-xs font-semibold self-start md:self-auto">
            <button
              onClick={() => setSelectedView('bento')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                selectedView === 'bento'
                  ? 'bg-gradient-to-r from-[#ff9a45] via-[#e864a8] to-[#8f6cf0] text-black font-bold'
                  : 'text-[#b9b9c0] hover:text-white'
              }`}
            >
              3×2 Simulation Grid
            </button>
            <button
              onClick={() => setSelectedView('flagship')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                selectedView === 'flagship'
                  ? 'bg-gradient-to-r from-[#ff9a45] via-[#e864a8] to-[#8f6cf0] text-black font-bold'
                  : 'text-[#b9b9c0] hover:text-white'
              }`}
            >
              Flagship Spotlight
            </button>
          </div>
        </div>

        {/* 2A. EXACT 3x2 SIMULATION BENTO GRID */}
        {selectedView === 'bento' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onOpenCaseStudy(proj)}
                className="fx-card rounded-3xl overflow-hidden hover:border-[#e864a8]/50 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <ProjectSimulationCanvas id={proj.id} />

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                          {getBadgeIcon(proj.id)}
                        </span>
                        <h3 className="font-sans font-extrabold text-lg text-white group-hover:text-[#ff9a45] transition-colors">
                          {proj.title}
                        </h3>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#71717a] group-hover:text-white transition-colors" />
                    </div>

                    <p className="text-xs text-[#b9b9c0] leading-relaxed line-clamp-2">{proj.tagline}</p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#ff9a45] font-semibold">
                    {proj.metrics[0]?.value || proj.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-white group-hover:text-[#e864a8] transition-colors">
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2B. DOCUSHIELD FLAGSHIP SPOTLIGHT MODE */}
        {selectedView === 'flagship' && (
          <div className="fx-card-glow rounded-3xl p-6 sm:p-10 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 bg-[#4b1e0e] border border-[#e8602e] px-3 py-1 rounded-full text-xs font-bold text-[#ff9a45]">
                <Trophy className="w-3.5 h-3.5" />
                <span>SIH 2026 FLAGSHIP · SIH26188</span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white">{docushield.title}</h3>
              <p className="text-sm sm:text-base text-[#b9b9c0] leading-relaxed">{docushield.summary}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button onClick={() => onOpenCaseStudy(docushield)} className="fx-btn-primary text-xs px-5 py-2.5">
                  <span>View Full Architecture Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={docushield.repoUrl || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fx-btn-gradient text-xs px-5 py-2.5"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-black">
                <img src="/project_docushield_minimal.jpg" alt="DocuShield Forensics" className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* 3. TWINKLING GRID BANNER */}
        <div className="fx-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <h4 className="font-sans font-extrabold text-2xl sm:text-3xl text-white">
                <span className="fx-grad-text">6+</span> Production AI Repositories
              </h4>
              <p className="text-xs sm:text-sm text-[#b9b9c0] mt-2 leading-relaxed max-w-xl">
                Every pipeline combines clean Python architecture, automated verification tests, mathematical validation, and cloud deployment.
              </p>
            </div>

            {/* Right Twinkling Square Matrix with spotlight cursor glow */}
            <div className="lg:col-span-5 grid grid-cols-8 gap-2">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${(i % 8) * 0.28}s` }}
                  className="aspect-square rounded-md bg-gradient-to-br from-[#ff9a45]/60 via-[#e864a8]/45 to-[#8f6cf0]/55 animate-fx-tw"
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-7 pt-6 border-t border-white/10">
            {techPills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full bg-black/70 border border-white/10 text-xs font-medium text-[#f5f5f7] hover:border-[#e864a8]/55 transition-colors"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => onOpenCaseStudy(docushield)}
              className="fx-btn-primary text-xs px-5 py-2.5"
            >
              <span>Inspect Flagship Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. FULL-BLEED TRI-COLOR GRADIENT BAND WITH FIXED SINGLE-LINE TICKER */}
      <div className="mt-20 fx-grad-surface text-[#0b0b0f] py-16 sm:py-20 px-5 sm:px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-black/75 block mb-2">
                — WHERE MY SYSTEMS RUN
              </span>
              <h3 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] leading-[1.04] text-[#0b0b0f] max-w-2xl">
                Built for Production Engineering Teams.
              </h3>
            </div>

            {/* Single-line clipped-safe ticker box */}
            <div className="bg-black/90 text-white rounded-2xl px-5 py-3.5 border border-white/20 shadow-xl w-full sm:w-auto sm:min-w-[330px] shrink-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#ff9a45] mb-1">
                VERIFIED FOCUS METRIC
              </div>
              <div className="h-7 overflow-hidden relative">
                <div className="animate-fx-rup font-sans font-bold text-sm text-white">
                  <div className="h-7 leading-7 flex items-center gap-2 whitespace-nowrap">
                    <Zap className="w-3.5 h-3.5 text-[#ff9a45] shrink-0" />
                    <span>Sub-42ms Inference Runtimes</span>
                  </div>
                  <div className="h-7 leading-7 flex items-center gap-2 whitespace-nowrap">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#e864a8] shrink-0" />
                    <span>90+ Automated Test Suites</span>
                  </div>
                  <div className="h-7 leading-7 flex items-center gap-2 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 text-[#8f6cf0] shrink-0" />
                    <span>Zero-Leakage Cross Validation</span>
                  </div>
                  <div className="h-7 leading-7 flex items-center gap-2 whitespace-nowrap">
                    <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Fault-Tolerant Fallback APIs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {targetOutcomes.map((item, idx) => (
              <div
                key={item.role}
                className="bg-white text-[#0b0b0f] rounded-2xl p-5 shadow-[0_20px_40px_rgba(0,0,0,0.16)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="font-mono text-[10px] font-bold text-slate-400">ROLE 0{idx + 1}</span>
                  </div>
                  <h4 className="font-sans font-extrabold text-lg text-[#0b0b0f]">{item.role}</h4>
                  <div className="font-mono text-[10px] font-bold text-slate-500 mt-1">{item.stack}</div>
                </div>
                <p className="text-xs text-slate-700 mt-3 pt-3 border-t border-slate-100 leading-relaxed">
                  {item.outcome}
                </p>
              </div>
            ))}
          </div>

          {/* Dual CTAs below white cards with spotlight cursor glow */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <a href="#skills" className="fx-btn-primary text-xs px-6 py-3">
              <span>Inspect Technical Ecosystem</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-xs font-mono uppercase tracking-widest text-black/75 font-bold">or</span>
            <a href="#contact" className="fx-btn-gradient text-xs px-6 py-3">
              <span>Contact Abhinav</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
