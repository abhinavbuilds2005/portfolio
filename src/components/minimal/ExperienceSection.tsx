import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ArrowUpRight, Compass, Cpu, Eye, Sparkles, Server } from 'lucide-react';
import { BlurRevealText } from '../effects/BlurRevealText';

interface SpecializationPanel {
  num: string;
  title: string;
  accent: string;
  glow: string;
  border: string;
  icon: React.ReactNode;
  summary: string;
  deliverables: string[];
}

export const ExperienceSection: React.FC = () => {
  const [activePanel, setActivePanel] = useState(0);

  // Vertical Expanding Roles/Specializations Accordion
  const panels: SpecializationPanel[] = [
    {
      num: '01',
      title: 'AI / ML Engineer',
      accent: '#ff9a45',
      glow: 'radial-gradient(circle at 80% 20%, rgba(255,154,69,0.22), transparent 65%)',
      border: 'rgba(255,154,69,0.45)',
      icon: <Cpu className="w-5 h-5 text-[#ff9a45]" />,
      summary:
        'Architecting end-to-end statistical classifiers, unsupervised clustering pipelines, and regularized models audited via PR-AUC & SHAP rather than misleading raw accuracy.',
      deliverables: [
        'Eliminated leakage with in-fold SMOTE',
        'PCA sparsity compression >85% variance',
        'Real-time risk & underwriting scorecards',
      ],
    },
    {
      num: '02',
      title: 'Computer Vision Engineer',
      accent: '#e864a8',
      glow: 'radial-gradient(circle at 80% 20%, rgba(232,100,168,0.22), transparent 65%)',
      border: 'rgba(232,100,168,0.45)',
      icon: <Eye className="w-5 h-5 text-[#e864a8]" />,
      summary:
        'Combining pixel-level forensic algorithms (Error Level Analysis, ORB + RANSAC copy-move detection) with 128-D FaceNet metric embeddings and deterministic checksum validation.',
      deliverables: [
        '5-level multimodal forensic fusion engine',
        'ICAO 7-3-1 & Verhoeff D5 check digits',
        'Anti-spoofing dual Face + Voice sensors',
      ],
    },
    {
      num: '03',
      title: 'GenAI & NLP Builder',
      accent: '#8f6cf0',
      glow: 'radial-gradient(circle at 80% 20%, rgba(143,108,240,0.24), transparent 65%)',
      border: 'rgba(143,108,240,0.45)',
      icon: <Sparkles className="w-5 h-5 text-[#8f6cf0]" />,
      summary:
        'Engineering rolling-chunk semantic embeddings (Sentence Transformers), layout-aware spaCy extraction, and ultra-fast Groq Llama 3 critiques with deterministic heuristics fallback.',
      deliverables: [
        'Zero 512-token truncation on CVs',
        'Automatic fallback under LLM rate limits',
        'LangChain & vector retrieval pipelines',
      ],
    },
    {
      num: '04',
      title: 'Backend & MLOps',
      accent: '#10b981',
      glow: 'radial-gradient(circle at 80% 20%, rgba(16,185,129,0.20), transparent 65%)',
      border: 'rgba(16,185,129,0.45)',
      icon: <Server className="w-5 h-5 text-[#10b981]" />,
      summary:
        'Wrapping inference models into async FastAPI REST APIs, Pydantic validation contracts, Docker containers, PostgreSQL ACID ledgers, and serverless edge endpoints.',
      deliverables: [
        '<42ms FastAPI + ONNX inference runtime',
        'Supabase Row-Level Security & JWT',
        '90+ automated module verification tests',
      ],
    },
  ];

  const experiences = [
    {
      period: '2026 · Present',
      role: 'Team Lead & Core ML Engineer',
      organization: 'DocuShield AI · Smart India Hackathon 2026',
      badge: 'SIH26188',
      description:
        'Architecting an enterprise multimodal forensic screening system for 5 ID document categories. Engineered Error Level Analysis (ELA), ORB copy-move homography, and Verhoeff D5 cryptographic checksum engines.',
      highlights: [
        'Built 90-test automated verification suite passing 100% assertions',
        'Decoupled high-throughput FastAPI backend with sub-42ms latency',
        'Eliminated single-modality forgery bypasses via 5-level evidence fusion',
      ],
      link: 'https://github.com/abhinavbuilds2005/DocuShield',
    },
    {
      period: '2025 · Present',
      role: 'B.Tech CSE (AI & Machine Learning)',
      organization: 'Lovely Professional University (LPU)',
      badge: 'Academic Track',
      description:
        'Specializing in machine learning internals, computer vision, data structures in C++, and production backend development.',
      highlights: [
        'Completed 150-Hour intensive C programming & memory architecture course',
        'Developed end-to-end predictive pipelines for loan risk & retail segmentation',
        'Certified in Python 101 for Data Science by IBM & NPTEL LLMs (IIT Madras)',
      ],
    },
    {
      period: '2025 · Present',
      role: 'Open-Source AI Systems Builder',
      organization: 'GitHub Engineering Repositories',
      badge: 'GitHub Active',
      description:
        'Shipping reproducible AI workflows, automated ATS evaluation platforms, and interactive forensic consoles.',
      highlights: [
        'Built ATS Resume Analyzer with Groq Llama 3 & Supabase authentication',
        'Trained CreditWise Risk Scorer reporting zero cross-validation leakage',
        'Earned 5★ Gold Badge in Advanced SQL on HackerRank',
      ],
      link: 'https://github.com/abhinavbuilds2005',
    },
  ];

  return (
    <section id="experience" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10">
      {/* 1. Interactive Vertical Expanding Accordion */}
      <div className="mb-16">
        <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] flex items-center gap-2 mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>— CORE SPECIALIZATIONS</span>
        </span>
        <BlurRevealText
          text="The Roles I Engineer For."
          gradientHighlight="Engineer For."
          className="fx-h2 text-4xl sm:text-5xl lg:text-6xl mb-4"
        />
        <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mb-10">
          Click any specialization panel below to inspect the exact algorithms, latency targets, and production architectures I ship.
        </p>

        {/* Horizontal 4-Panel Expanding Deck on lg+ / Stacked on mobile */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[380px]">
          {panels.map((panel, idx) => {
            const isOpen = activePanel === idx;
            return (
              <div
                key={panel.num}
                onClick={() => setActivePanel(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActivePanel(idx);
                }}
                style={{
                  background: isOpen
                    ? `${panel.glow}, linear-gradient(165deg, #1d1b25 0%, #0b0b0f 100%)`
                    : 'linear-gradient(165deg, #121218 0%, #09090c 100%)',
                  borderColor: isOpen ? panel.border : 'rgba(255,255,255,0.1)',
                }}
                className={`relative rounded-3xl border overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen
                    ? 'lg:flex-[3.4] p-6 sm:p-8 shadow-2xl'
                    : 'lg:flex-[0.65] p-5 hover:border-white/25'
                }`}
              >
                {/* Collapsed Desktop Vertical View */}
                {!isOpen && (
                  <div className="h-full flex lg:flex-col items-center justify-between">
                    <span className="font-mono text-xs font-bold" style={{ color: panel.accent }}>
                      {panel.num}
                    </span>
                    <span className="font-sans font-bold text-base text-[#f5f5f7] lg:-rotate-90 whitespace-nowrap tracking-tight">
                      {panel.title}
                    </span>
                    <span className="p-2 rounded-full bg-white/[0.04] border border-white/10">
                      {panel.icon}
                    </span>
                  </div>
                )}

                {/* Expanded Active View */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-full bg-white/[0.06] border"
                            style={{ color: panel.accent, borderColor: panel.border }}
                          >
                            {panel.num} // ACTIVE DOMAIN
                          </span>
                        </div>
                        <span className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          {panel.icon}
                        </span>
                      </div>

                      <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                        {panel.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#b9b9c0] mt-3 leading-relaxed max-w-xl">
                        {panel.summary}
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-white/10">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#71717a] mb-2.5">
                        WHAT I BUILD IN THIS DOMAIN
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {panel.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-[#f5f5f7]"
                          >
                            <span className="text-xs" style={{ color: panel.accent }}>→</span>
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Experience & Verified Track Record Timeline */}
      <div className="pt-10 border-t border-white/10">
        <div className="mb-8">
          <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#e864a8] block mb-2">
            — EXPERIENCE &amp; TRACK RECORD
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f5f5f7] tracking-tight font-sans">
            Proven Execution.
          </h3>
        </div>

        <div className="space-y-5">
          {experiences.map((exp) => (
            <div
              key={exp.role}
              className="fx-card rounded-3xl p-6 sm:p-8 hover:border-[#e864a8]/45 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-sans font-bold text-lg sm:text-xl text-white">
                    {exp.role}
                  </span>
                  <span className="bg-[#e864a8]/15 border border-[#e864a8]/35 text-[#e864a8] px-3 py-0.5 rounded-full text-xs font-bold">
                    {exp.badge}
                  </span>
                </div>
                <span className="text-xs font-mono font-semibold text-[#b9b9c0] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#ff9a45]" />
                  <span>{exp.period}</span>
                </span>
              </div>

              <div className="text-sm font-semibold text-[#f5f5f7] mb-3 flex items-center gap-2">
                <span>{exp.organization}</span>
                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#b9b9c0] hover:text-[#ff9a45] transition-colors"
                    aria-label={exp.organization}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              <p className="text-sm text-[#b9b9c0] leading-relaxed mb-5">
                {exp.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                {exp.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#f5f5f7]/90">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ff9a45] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
