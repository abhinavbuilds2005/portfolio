import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, AlertTriangle, Layers, Activity } from 'lucide-react';
import { Project } from '../../lib/types';

interface EditorialCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const EditorialCaseStudyModal: React.FC<EditorialCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl fx-card-glow rounded-3xl text-[#f5f5f7] shadow-2xl my-8 overflow-hidden"
        >
          {/* Modal Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0b0b0f]/95 backdrop-blur-md border-b border-white/10">
            <div>
              <span className="font-mono text-xs font-bold tracking-wider uppercase text-[#ff9a45]">
                ENGINEERING ARCHITECTURE BRIEF
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close case study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Content */}
          <div className="p-6 sm:p-10 space-y-8 max-h-[75vh] overflow-y-auto">
            {/* Top Overview & Tagline */}
            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-bold fx-grad-text leading-snug">
                {project.tagline}
              </p>
              <p className="text-sm sm:text-base text-[#b9b9c0] leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Problem & Engineering Constraints */}
            <div className="bg-black/60 rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider font-bold text-[#ff9a45] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span>CORE PROBLEM &amp; CONSTRAINTS</span>
              </div>
              <p className="text-sm text-[#f5f5f7]/90 leading-relaxed font-sans">
                {project.problem}
              </p>
              {project.constraints && (
                <ul className="space-y-2 pt-3 border-t border-white/10">
                  {project.constraints.map((c, i) => (
                    <li key={i} className="text-xs sm:text-sm text-[#b9b9c0] flex items-start gap-2">
                      <span className="text-[#e864a8] font-mono font-bold">[{i + 1}]</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Decisions & Tradeoffs */}
            {project.decisionsAndTradeoffs && project.decisionsAndTradeoffs.length > 0 && (
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-wider font-bold text-[#e864a8] flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>AUDITED ARCHITECTURAL TRADEOFFS</span>
                </div>
                <div className="space-y-3">
                  {project.decisionsAndTradeoffs.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-black/50 rounded-2xl p-5 border border-white/10 space-y-2 font-sans"
                    >
                      <div className="text-sm sm:text-base font-bold text-white">
                        {item.decision}
                      </div>
                      <div className="text-xs sm:text-sm text-[#b9b9c0] leading-relaxed">
                        <strong className="text-white">Rationale:</strong> {item.rationale}
                      </div>
                      <div className="text-xs sm:text-sm text-[#b9b9c0] leading-relaxed">
                        <strong className="text-[#ff9a45]">Tradeoff:</strong> {item.tradeoff}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Benchmark Results */}
            {project.results && project.results.length > 0 && (
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-wider font-bold text-[#8f6cf0] flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>MEASURED EVALUATION BENCHMARKS</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.results.map((res, i) => (
                    <div key={i} className="bg-black/50 rounded-2xl p-4 border border-white/10 font-mono">
                      <div className="text-xs text-[#71717a] uppercase">{res.label}</div>
                      <div className="text-base sm:text-lg font-extrabold text-[#ff9a45] mt-1">
                        {res.value}
                      </div>
                      {res.notes && (
                        <div className="text-[11px] text-[#b9b9c0] mt-1 font-sans">
                          {res.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Links */}
          <div className="px-6 sm:px-10 py-4 bg-[#08080b] border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase font-bold">
            <div className="flex items-center gap-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#ff9a45] hover:underline"
                >
                  <span>LAUNCH LIVE SYSTEM</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#e864a8]"
                >
                  <span>INSPECT SOURCE CODE</span>
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="text-[#b9b9c0] hover:text-white cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
