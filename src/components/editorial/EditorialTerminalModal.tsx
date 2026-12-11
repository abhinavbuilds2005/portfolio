import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { PROJECTS } from '../../data/projects';

interface EditorialTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

const QUICK_COMMANDS = [
  'help',
  'neofetch',
  'projects',
  'skills',
  'resume',
  'sih',
  'certifications',
  'nptel',
  'c',
  'ibm',
  'metrics',
  'tamper-check',
  'whoami',
  'contact',
  'clear',
];

export const EditorialTerminalModal: React.FC<EditorialTerminalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [input, setInput] = useState('');
  const [cmdLog, setCmdLog] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState<number>(-1);
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1.5">
          <p className="font-bold text-white">
            Abhinav Anand — <span className="fx-grad-text">Neural Shell v2.5</span>
          </p>
          <p className="text-xs text-[#b9b9c0]">
            Type <span className="text-[#ff9a45] font-bold">help</span> or{' '}
            <span className="text-[#e864a8] font-bold">neofetch</span>, press{' '}
            <span className="text-[#8f6cf0] font-bold">Tab</span> to autocomplete, or click any pill above.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 90);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onEsc);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleExecute = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    setCmdLog((prev) => [cmdStr.trim(), ...prev].slice(0, 30));
    setHistCursor(-1);

    let outputNode: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 text-xs">
            <p className="text-[#e864a8] font-bold tracking-wider">AVAILABLE COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[#b9b9c0] pt-1">
              {[
                ['neofetch', 'System & stack telemetry card'],
                ['projects', 'List 6+ deployed AI systems'],
                ['resume', 'Output dossier & PDF link'],
                ['sih', "Smart India Hackathon '26 details"],
                ['certifications', '6 verified technical credentials'],
                ['skills', 'Core AI, CV, NLP & backend stack'],
                ['metrics', 'Latency & accuracy benchmarks'],
                ['tamper-check', 'Run DocuShield ELA scan'],
                ['whoami', 'Candidate bio & credentials'],
                ['contact', 'Email, LinkedIn, GitHub, Instagram'],
                ['clear', 'Clear terminal buffer'],
              ].map(([cmd, desc]) => (
                <div key={cmd}>
                  <button
                    type="button"
                    onClick={() => handleExecute(cmd)}
                    className="text-[#ff9a45] hover:underline font-bold cursor-pointer"
                  >
                    {cmd}
                  </button>{' '}
                  — {desc}
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'neofetch':
        outputNode = (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs border border-white/10 rounded-2xl bg-black/50 p-3.5">
            <div className="sm:col-span-4 font-mono font-extrabold text-sm leading-tight fx-grad-text flex flex-col justify-center">
              <span>   ▄▀█ ▄▀█</span>
              <span>   █▀█ █▀█</span>
              <span className="text-[10px] text-[#71717a] font-normal mt-1">NEURAL OS v2.5</span>
            </div>
            <div className="sm:col-span-8 space-y-1 text-[#b9b9c0]">
              <div><span className="text-[#ff9a45] font-bold">User:</span> Abhinav Anand (LPU B.Tech AI/ML)</div>
              <div><span className="text-[#e864a8] font-bold">Core:</span> Python · PyTorch · OpenCV · FastAPI</div>
              <div><span className="text-[#8f6cf0] font-bold">Latency:</span> &lt;42ms ONNX Inference Runtime</div>
              <div><span className="text-emerald-400 font-bold">Honors:</span> Smart India Hackathon &apos;26 Qualifier</div>
              <div><span className="text-white font-bold">Status:</span> Open for 2026/27 AI &amp; Backend Internships</div>
            </div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-xs">
            <p className="text-[#e864a8] font-bold tracking-wider">VERIFIED PRODUCTION SYSTEMS:</p>
            {PROJECTS.map((p, i) => (
              <div key={p.id} className="border-l-2 border-[#e864a8]/70 pl-2.5 text-[#b9b9c0]">
                <span className="text-white font-bold">{i + 1}. {p.title}</span>{' '}
                <span className="text-[#ff9a45]">— {p.categoryLabel}</span>
                <div className="text-[11px] text-[#71717a]">{p.tagline}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'resume':
        outputNode = (
          <div className="space-y-1.5 text-xs text-[#b9b9c0]">
            <p className="text-emerald-400 font-bold">RÉSUMÉ DOSSIER // ABHINAV ANAND</p>
            <p>Role: AI/ML &amp; Backend Systems Intern (Python, CV, NLP, FastAPI)</p>
            <p>Education: B.Tech CSE (AI/ML) · Lovely Professional University (Aug 2025 – Aug 2029)</p>
            <p>Location: Jalandhar, Punjab, India · abhinavanand9996@gmail.com</p>
            <p>Flagship: DocuShield AI (SIH &apos;26, 96% accuracy) &amp; ATS Resume Analyzer (70% lower MAE)</p>
            <div className="pt-1.5">
              <a
                href="/Abhinav_Anand_Resume_AIML_Specialized.pdf"
                download="Abhinav_Anand_Resume.pdf"
                className="inline-flex items-center gap-1.5 fx-btn-gradient text-white px-3.5 py-1.5 rounded-full font-mono text-[11px] font-bold"
              >
                DOWNLOAD OFFICIAL RESUME (PDF) ↗
              </a>
            </div>
          </div>
        );
        break;

      case 'sih':
        outputNode = (
          <div className="space-y-1 text-xs text-[#b9b9c0]">
            <p className="text-[#ff9a45] font-bold">SMART INDIA HACKATHON 2026 // NATIONAL QUALIFIER</p>
            <p>Problem Statement: <span className="text-white font-bold">SIH26188</span></p>
            <p>Project: <span className="text-white font-bold">DocuShield AI</span> — Automated Forensic Screening System</p>
            <p>Modules: Error Level Analysis (95% recompression), ORB + RANSAC Copy-Move, ICAO Doc 9303, Verhoeff D5 checksum.</p>
            <p className="text-emerald-400">Performance: 90+ automated forensic tests (100% pass), &lt;42ms inference, 5 ID classes.</p>
            <div className="pt-1.5">
              <a
                href="/certificates/sih_gateway_certificate.pdf"
                download="Abhinav_Anand_SIH_Certificate_510168.pdf"
                className="inline-block fx-btn-gradient text-white px-3 py-1 rounded-full font-mono text-[11px] font-bold"
              >
                DOWNLOAD SIH CERTIFICATE PDF ↗
              </a>
            </div>
          </div>
        );
        break;

      case 'nptel':
        outputNode = (
          <div className="space-y-1.5 text-xs text-[#b9b9c0]">
            <p className="text-[#8f6cf0] font-bold">NPTEL &amp; IIT MADRAS // LARGE LANGUAGE MODELS (LLMS)</p>
            <p>Course: <span className="text-white font-bold">Introduction to Large Language Models (LLMs)</span></p>
            <p>Roll No: <span className="text-white font-bold">NPTEL26CS171MANUAL0000154</span> · 4 Academic Credits</p>
            <p>Score: 57% Consolidated (Assignments: 23.16/25 | Proctored Exam: 33.75/75)</p>
            <div className="pt-1">
              <a
                href="/certificates/nptel_llm_certificate.pdf"
                download="Abhinav_Anand_NPTEL_LLM_Certificate.pdf"
                className="inline-block fx-btn-gradient text-white px-3 py-1 rounded-full font-mono text-[11px] font-bold"
              >
                DOWNLOAD IIT MADRAS PDF ↗
              </a>
            </div>
          </div>
        );
        break;

      case 'c':
      case 'c-prog':
        outputNode = (
          <div className="space-y-1.5 text-xs text-[#b9b9c0]">
            <p className="text-[#ff9a45] font-bold">LOVELY PROFESSIONAL UNIVERSITY &amp; IAMNEO // C PROGRAMMING (150H)</p>
            <p>Certificate No: <span className="text-white font-bold">23dK7aL4bM5Dj3Dk3BIl</span></p>
            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href="https://lpucolab438.examly.io/certificate/U2FsdGVkX1%2B%2FuDSBq1oWD2CCNJq0i3IvFc%2F92Re%2F%2F6I%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block fx-btn-gradient text-white px-3 py-1 rounded-full font-mono text-[11px] font-bold"
              >
                VERIFY ON EXAMLY ↗
              </a>
              <a
                href="/certificates/c_programming_certificate.pdf"
                download="Abhinav_Anand_C_Programming_Certificate.pdf"
                className="inline-block bg-white text-black px-3 py-1 rounded-full font-mono text-[11px] font-bold"
              >
                DOWNLOAD PDF ↗
              </a>
            </div>
          </div>
        );
        break;

      case 'ibm':
        outputNode = (
          <div className="space-y-1.5 text-xs text-[#b9b9c0]">
            <p className="text-[#e864a8] font-bold">IBM &amp; COGNITIVE CLASS // PYTHON 101 FOR DATA SCIENCE</p>
            <p>Course: <span className="text-white font-bold">Python 101 for Data Science (PY0101EN)</span></p>
            <p>Hash: <span className="text-white font-bold">ebedc993179f41149ed2a7fb0c83b612</span> (Issued Jun 20, 2026)</p>
            <div className="pt-1">
              <a
                href="https://courses.cognitiveclass.ai/certificates/ebedc993179f41149ed2a7fb0c83b612"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block fx-btn-gradient text-white px-3 py-1 rounded-full font-mono text-[11px] font-bold"
              >
                VERIFY ON COGNITIVE CLASS ↗
              </a>
            </div>
          </div>
        );
        break;

      case 'certifications':
        outputNode = (
          <div className="space-y-1.5 text-xs text-[#b9b9c0]">
            <p className="text-[#e864a8] font-bold">VERIFIED TECHNICAL ACCREDITATIONS (6 TOTAL):</p>
            <p>1. <span className="text-white font-bold">Smart India Hackathon (LPU)</span> — Gear UP Season 5: Gateway to SIH · Cert No: 510168</p>
            <p>2. <span className="text-white font-bold">NPTEL &amp; IIT Madras</span> — Introduction to Large Language Models (LLMs)</p>
            <p>3. <span className="text-white font-bold">LPU &amp; iamneo (NIIT)</span> — Computer Programming in C (150 Hours)</p>
            <p>4. <span className="text-white font-bold">IBM &amp; Cognitive Class</span> — Python 101 for Data Science (PY0101EN)</p>
            <p>5. <span className="text-white font-bold">HackerRank SQL (Advanced)</span> — ID: 3E7A4B934211</p>
            <p>6. <span className="text-white font-bold">Infosys Springboard</span> — Introduction to Python</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-1 text-xs text-[#b9b9c0]">
            <p className="text-[#ff9a45] font-bold">CORE TECHNICAL STACK:</p>
            <p>• Python, C++, SQL, TypeScript</p>
            <p>• PyTorch, OpenCV, Scikit-Learn, Sentence Transformers, spaCy</p>
            <p>• FastAPI, ONNX Runtime, Docker, PostgreSQL, Supabase, React</p>
          </div>
        );
        break;

      case 'metrics':
      case 'stats':
        outputNode = (
          <div className="space-y-1 text-xs text-[#b9b9c0]">
            <p className="text-[#8f6cf0] font-bold">PRODUCTION INVARIANTS &amp; BENCHMARKS:</p>
            <p>• DocuShield Inference: &lt;42ms via FastAPI + ONNX Runtime</p>
            <p>• Test Coverage: 90+ Automated Unit &amp; Integration Tests (100% Pass)</p>
            <p>• ATS Analyzer: 70% MAE reduction (0.156 → 0.047) on fine-tuned MPNet</p>
            <p>• CreditWise Classifier: 86.5% accuracy (SMOTE in-fold, 0% leakage)</p>
          </div>
        );
        break;

      case 'tamper-check':
        outputNode = (
          <div className="space-y-1 text-xs border-l-2 border-emerald-400 pl-3">
            <p className="text-emerald-400 font-bold">[DocuShield AI] ELA + CHECKSUM DIAGNOSTIC...</p>
            <p className="text-[#b9b9c0]">✓ 95% JPEG Recompression Differential: 0.042 RMSE</p>
            <p className="text-[#b9b9c0]">✓ ICAO Doc 9303 Checksum: 7-3-1 VALID</p>
            <p className="text-[#b9b9c0]">✓ Verhoeff D5 Dihedral Check: PASS</p>
            <p className="text-white font-bold">VERDICT: <span className="text-emerald-400">AUTHENTIC</span> (Composite Risk: 4.2%)</p>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1 text-xs text-[#b9b9c0]">
            <p className="text-white font-bold">Abhinav Anand</p>
            <p>AI/ML &amp; Backend Systems Engineer · B.Tech CSE (AI/ML), LPU</p>
            <p className="text-[#ff9a45]">Smart India Hackathon (SIH 2026) National Qualifier (PS SIH26188)</p>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-xs text-[#b9b9c0]">
            <p>Email: <span className="text-white font-bold">abhinavanand9996@gmail.com</span></p>
            <p>Location: <span className="text-white font-bold">Jalandhar, Punjab, India</span></p>
            <p>GitHub: github.com/abhinavbuilds2005</p>
            <p>LinkedIn: linkedin.com/in/abhinav-anand-865926300</p>
            <p>Instagram: instagram.com/cse.abhinav</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        outputNode = (
          <p className="text-rose-400 text-xs">
            zsh: command not found: {trimmed}. Type <span className="underline font-bold text-white">help</span> for available options.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmdStr, output: outputNode }]);
    setInput('');
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = QUICK_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp' && cmdLog.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(cmdLog.length - 1, histCursor + 1);
      setHistCursor(nextIdx);
      setInput(cmdLog[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histCursor <= 0) {
        setHistCursor(-1);
        setInput('');
      } else {
        const nextIdx = histCursor - 1;
        setHistCursor(nextIdx);
        setInput(cmdLog[nextIdx]);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleExecute(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 md:backdrop-blur-md"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-3xl bg-[#09090d] text-[#f5f5f7] fx-card-glow rounded-3xl shadow-2xl flex flex-col max-h-[85vh] min-h-[420px] overflow-hidden"
          >
            {/* Window Title Bar with Traffic Lights */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0e0e14] border-b border-white/10 select-none">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-3 h-3 rounded-full bg-rose-500/85 hover:bg-rose-400 transition-colors cursor-pointer"
                    aria-label="Close terminal"
                  />
                  <span className="w-3 h-3 rounded-full bg-amber-400/75" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/75" />
                </div>
                <div className="h-3.5 w-px bg-white/15 hidden sm:block" />
                <div className="flex items-center gap-2 font-mono text-xs text-[#b9b9c0]">
                  <TerminalIcon className="w-3.5 h-3.5 text-[#e864a8]" />
                  <span className="font-bold text-white">abhinav@neural-shell</span>
                  <span className="hidden sm:inline text-[#71717a]">~/portfolio (zsh)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden md:inline font-mono text-[10px] text-[#71717a]">
                  TAB autocomplete · ↑↓ history · ESC close
                </span>
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close terminal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Wrapping Command Pill Bar (zero horizontal scrollbar) */}
            <div className="flex flex-wrap items-center gap-1.5 px-5 py-3 bg-[#0c0c12] border-b border-white/10 text-[11px] font-mono">
              <span className="text-[#ff9a45] font-bold uppercase tracking-wider text-[10px] mr-1">
                QUICK:
              </span>
              {QUICK_COMMANDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleExecute(c)}
                  className="px-2.5 py-0.5 rounded-full bg-white/[0.04] hover:bg-[#e864a8]/20 text-[#b9b9c0] hover:text-white border border-white/10 hover:border-[#e864a8]/55 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Terminal Log Area */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4 font-mono text-xs sm:text-sm cursor-text"
            >
              {history.map((h, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#71717a]">
                    <span className="text-emerald-400 font-semibold">visitor@portfolio</span>
                    <span>:</span>
                    <span className="text-[#e864a8]">~</span>
                    <span className="text-[#ff9a45]">$</span>
                    <span className="text-white font-semibold">{h.command}</span>
                  </div>
                  <div className="pl-3.5">{h.output}</div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Bottom Prompt Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-5 py-3.5 bg-[#0e0e14] border-t border-white/10 font-mono text-xs sm:text-sm"
            >
              <span className="text-emerald-400 font-semibold">visitor@portfolio</span>
              <span className="text-[#71717a]">:</span>
              <span className="text-[#e864a8]">~</span>
              <span className="text-[#ff9a45]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="type 'help', 'neofetch', or press Tab..."
                className="flex-1 bg-transparent text-white outline-none placeholder:text-[#52525b]"
              />
              <button
                type="submit"
                className="p-1.5 rounded-full bg-white/[0.06] hover:bg-[#e864a8]/25 text-[#e864a8] hover:text-white transition-colors cursor-pointer"
                aria-label="Submit command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
