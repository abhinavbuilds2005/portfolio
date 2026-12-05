import React, { useState } from 'react';
import { Cpu, Zap, ShieldCheck, Layers, GitBranch } from 'lucide-react';
import { BlurRevealText } from '../effects/BlurRevealText';

/**
 * 5-card Animated Engineering Bento Grid ("What I Bring to Your Team").
 * Features live continuous micro-simulations inside every card inside each modular card.
 */
const SparkleDot: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
  </svg>
);

export const CapabilitiesBento: React.FC = () => {
  const [chartTab, setChartTab] = useState<'CV' | 'ML' | 'NLP'>('CV');

  const chartData: Record<'CV' | 'ML' | 'NLP', number[]> = {
    CV: [42, 65, 58, 82, 76, 94, 88, 96],
    ML: [50, 60, 74, 68, 86, 89, 92, 91],
    NLP: [38, 55, 72, 80, 77, 88, 92, 95],
  };

  const chartScore: Record<'CV' | 'ML' | 'NLP', string> = {
    CV: '94% ROC-AUC · <42ms',
    ML: '87.5% CV · 0% Leakage',
    NLP: '92% Semantic Match',
  };

  return (
    <section id="guarantees" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center mb-12">
        <span className="inline-flex items-center justify-center gap-2 font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] mb-2">
          <SparkleDot className="text-[#ff8a3d]" />
          ENGINEERING GUARANTEES
        </span>
        <BlurRevealText
          text="What ships with every project."
          gradientHighlight="every project."
          className="fx-h2 text-4xl sm:text-5xl lg:text-6xl"
        />
        <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mx-auto mt-3">
          Live architectural guarantees engineered into every AI pipeline—from mathematical auditability to sub-42ms production deployment.
        </p>
      </div>

      {/* Top 3-Column Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        {/* Card 1: Overlapping Pulsing Core Modules */}
        <div className="fx-card rounded-3xl p-6 flex flex-col justify-between min-h-[260px] overflow-hidden group hover:border-[#ff9a45]/45 transition-colors">
          <div className="h-32 flex items-center justify-center relative">
            <div className="flex items-center -space-x-3">
              {[
                { label: 'PY', bg: 'from-[#3776AB] to-[#FFD43B]', text: 'text-white' },
                { label: 'CV', bg: 'from-[#ff9a45] to-[#e864a8]', text: 'text-black' },
                { label: 'ML', bg: 'from-[#e864a8] to-[#8f6cf0]', text: 'text-white' },
                { label: 'API', bg: 'from-emerald-400 to-teal-600', text: 'text-black' },
              ].map((node, i) => (
                <div
                  key={node.label}
                  style={{ animationDelay: `${i * 0.35}s` }}
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${node.bg} p-[2px] shadow-xl animate-fx-bob`}
                >
                  <div className="w-full h-full rounded-full bg-[#0b0b0f] flex items-center justify-center font-mono text-xs font-extrabold text-white border border-white/10">
                    {node.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-sans font-extrabold text-lg text-white">Multimodal Fusion</h3>
            <p className="text-xs text-[#b9b9c0] mt-1 leading-relaxed">
              Combines computer vision, OCR extraction, and deterministic check-digit engines into unified inference graphs.
            </p>
          </div>
        </div>

        {/* Card 2: Live Inference & Fallback Simulator */}
        <div className="fx-card rounded-3xl p-6 flex flex-col justify-between min-h-[260px] overflow-hidden group hover:border-[#e864a8]/45 transition-colors">
          <div className="space-y-2.5 my-auto pb-4">
            <div className="bg-black/70 border border-white/10 rounded-xl px-3.5 py-2 text-[11px] font-mono text-[#b9b9c0] flex items-center justify-between">
              <span className="truncate">POST /api/verify-doc · Aadhaar</span>
              <span className="text-[#ff9a45] font-bold shrink-0 ml-2">REQ</span>
            </div>

            <div className="bg-gradient-to-r from-[#ff9a45]/15 via-[#e864a8]/15 to-[#8f6cf0]/15 border border-[#e864a8]/35 rounded-xl px-3.5 py-2.5 text-[11px] font-mono text-white flex items-center justify-between shadow-lg">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Verhoeff D5 + ELA: Valid ✓</span>
              </span>
              <span className="text-emerald-400 font-bold">38ms</span>
            </div>

            <div className="flex items-center gap-1.5 px-2 text-[10px] font-mono text-[#71717a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff9a45] animate-pulse" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#e864a8] animate-pulse" style={{ animationDelay: '0.2s' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8f6cf0] animate-pulse" style={{ animationDelay: '0.4s' }} />
              <span className="ml-1">Deterministic fallback armed</span>
            </div>
          </div>

          <div>
            <h3 className="font-sans font-extrabold text-lg text-white">Fault-Tolerant Latency</h3>
            <p className="text-xs text-[#b9b9c0] mt-1 leading-relaxed">
              Sub-42ms ONNX runtime + automatic rule-based fallbacks whenever external LLMs hit rate limits.
            </p>
          </div>
        </div>

        {/* Card 3: Interactive CV / ML / NLP Benchmark Bars */}
        <div className="fx-card rounded-3xl p-6 flex flex-col justify-between min-h-[260px] overflow-hidden group hover:border-[#8f6cf0]/45 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] font-bold text-[#ff9a45] uppercase tracking-wider">
                {chartScore[chartTab]}
              </span>
              <div className="inline-flex bg-black/60 border border-white/10 rounded-full p-0.5 text-[10px] font-mono">
                {(['CV', 'ML', 'NLP'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setChartTab(tab)}
                    className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                      chartTab === tab ? 'bg-white text-black font-bold' : 'text-[#71717a] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-24 flex items-end gap-2 px-2 pt-2">
              {chartData[chartTab].map((val, i) => (
                <div
                  key={`${chartTab}-${i}`}
                  style={{ height: `${val}%` }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-[#ff9a45]/60 via-[#e864a8] to-[#8f6cf0] transition-all duration-500 ease-out"
                />
              ))}
            </div>
          </div>

          <div className="pt-3">
            <h3 className="font-sans font-extrabold text-lg text-white">Benchmark Audited</h3>
            <p className="text-xs text-[#b9b9c0] mt-1 leading-relaxed">
              Every pipeline is evaluated with PR-AUC frontiers, SHAP attributions, and 90+ automated test cases.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom 2-Card Asymmetric Row (1 + 2 Split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card 4: Hub-and-Spoke Deployment Constellation */}
        <div className="lg:col-span-5 fx-card rounded-3xl p-6 flex flex-col justify-between min-h-[240px]">
          <div className="h-32 relative flex items-center justify-center">
            <svg viewBox="0 0 260 110" className="w-full h-full max-w-[260px]">
              <line x1="130" y1="55" x2="45" y2="25" stroke="rgba(255,154,69,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="130" y1="55" x2="215" y2="25" stroke="rgba(232,100,168,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="130" y1="55" x2="45" y2="85" stroke="rgba(143,108,240,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="130" y1="55" x2="215" y2="85" stroke="rgba(16,185,129,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />

              {/* Center Hub */}
              <circle cx="130" cy="55" r="20" fill="#0b0b0f" stroke="#e864a8" strokeWidth="2" />
              <text x="130" y="59" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
                FASTAPI
              </text>

              {/* Satellite Nodes */}
              {[
                { x: 45, y: 25, label: 'DOCKER', color: '#38BDF8' },
                { x: 215, y: 25, label: 'ONNX', color: '#ff9a45' },
                { x: 45, y: 85, label: 'POSTGRES', color: '#8f6cf0' },
                { x: 215, y: 85, label: 'CI/CD', color: '#10b981' },
              ].map((n) => (
                <g key={n.label}>
                  <rect x={n.x - 26} y={n.y - 11} width="52" height="22" rx="6" fill="#16161d" stroke={n.color} strokeWidth="1" />
                  <text x={n.x} y={n.y + 3} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div>
            <h3 className="font-sans font-extrabold text-lg text-white">Production Cloud Ready</h3>
            <p className="text-xs text-[#b9b9c0] mt-1 leading-relaxed">
              Containerized via Docker with PostgreSQL Row-Level Security and Netlify/Render live endpoints.
            </p>
          </div>
        </div>

        {/* Card 5: 4-Stage Pipeline Stepper Timeline */}
        <div className="lg:col-span-7 fx-card-glow rounded-3xl p-6 flex flex-col justify-between min-h-[240px]">
          <div className="my-auto py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative">
              {[
                { step: '01', name: 'Data Ingest', sub: 'OpenCV / spaCy', icon: <Layers className="w-4 h-4 text-[#ff9a45]" /> },
                { step: '02', name: 'Feature Pipe', sub: 'PCA / SMOTE', icon: <GitBranch className="w-4 h-4 text-[#e864a8]" /> },
                { step: '03', name: 'Rigorous Eval', sub: 'PR-AUC / ELA', icon: <ShieldCheck className="w-4 h-4 text-[#8f6cf0]" /> },
                { step: '04', name: 'Edge Ship', sub: 'Docker / <42ms', icon: <Zap className="w-4 h-4 text-emerald-400" /> },
              ].map((s, idx) => (
                <div
                  key={s.step}
                  className="bg-black/60 border border-white/10 rounded-2xl p-3.5 relative hover:border-[#e864a8]/45 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="p-1.5 rounded-lg bg-white/[0.06]">{s.icon}</span>
                    <span
                      className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                      style={{ animationDelay: `${idx * 0.35}s` }}
                    />
                  </div>
                  <div className="font-mono text-[10px] text-[#71717a]">{s.step}</div>
                  <div className="font-sans font-bold text-xs text-white mt-0.5">{s.name}</div>
                  <div className="font-mono text-[10px] text-[#b9b9c0] mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-white/10">
            <div>
              <h3 className="font-sans font-extrabold text-lg text-white">First Principles to Live Ship</h3>
              <p className="text-xs text-[#b9b9c0] mt-0.5">
                Every stage follows reproducible data contracts—zero notebook spaghetti, zero silent leakage.
              </p>
            </div>
            <Cpu className="w-5 h-5 text-[#ff9a45] shrink-0 hidden sm:block" />
          </div>
        </div>
      </div>

      {/* "Also Included / Engineering Standards" Glowing 4-Column Bar */}
      <div className="mt-6 fx-card-glow rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#e864a8] font-bold">
            <SparkleDot />
            <span>Also Included In Every Engagement</span>
          </div>
          <span className="font-mono text-[11px] text-[#71717a]">
            Production-ready defaults · Zero boilerplate debt
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Clean Modular Architecture', desc: 'Typed service layers, strict schema validation, and Dockerized reproducible builds.', accent: 'text-[#ff9a45]' },
            { title: '90+ Passing Pytest Suites', desc: 'Unit, integration, and cryptographic checksum invariants verified before release.', accent: 'text-[#e864a8]' },
            { title: 'Sub-42ms API Inference', desc: 'Quantized ONNX runtimes paired with deterministic FastAPI fallback routing.', accent: 'text-[#8f6cf0]' },
            { title: 'Zero-Leakage ML Runtimes', desc: 'Split-isolated scalers, PII redaction, and SHA-256 frozen validation sets.', accent: 'text-emerald-400' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl bg-black/55 border border-white/10 p-4 hover:border-white/25 transition-colors">
              <div className={`font-sans font-extrabold text-sm ${item.accent} mb-1.5`}>{item.title}</div>
              <p className="text-xs text-[#b9b9c0] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
