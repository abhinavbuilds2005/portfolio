import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Instagram,
  Code2,
  Layers,
  Rocket,
  Trophy,
  Terminal,
  ArrowDown,
  Cpu,
  Eye,
  Zap,
  Sparkles,
} from 'lucide-react';
import { DeveloperWaveCanvas } from './DeveloperWaveCanvas';
import { PlasmaHorizonCanvas } from '../effects/PlasmaHorizonCanvas';
import { TypewriterRole } from '../shared/TypewriterRole';
import { MagneticButton } from '../editorial/MagneticButton';
import { AnimatedNumber } from '../shared/AnimatedNumber';

interface MinimalHeroProps {
  onViewProjects?: () => void;
  onOpenResume?: () => void;
}

const HERO_THEMES = [
  { c1: '#ff9a45', c2: '#e864a8', c3: '#8f6cf0', eyebrow: '#ff9a45', cursor: 'bg-[#e864a8]' },
  { c1: '#38bdf8', c2: '#8f6cf0', c3: '#e864a8', eyebrow: '#38bdf8', cursor: 'bg-[#38bdf8]' },
  { c1: '#34d399', c2: '#22d3ee', c3: '#8f6cf0', eyebrow: '#34d399', cursor: 'bg-[#34d399]' },
  { c1: '#fbbf24', c2: '#ff6b9d', c3: '#c084fc', eyebrow: '#fbbf24', cursor: 'bg-[#fbbf24]' },
];

export const MinimalHero: React.FC<MinimalHeroProps> = ({
  onViewProjects,
  onOpenResume,
}) => {
  const [themeIdx, setThemeIdx] = useState(0);
  const activeTheme = HERO_THEMES[themeIdx];

  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) setThemeIdx((i) => (i + 1) % HERO_THEMES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);
  const scrollToProjects = () => {
    if (onViewProjects) {
      onViewProjects();
    } else {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 3D Spatial Mouse Parallax Tilt Physics for Hero Showcase
  const heroStageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 18, mass: 0.2 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 pb-16 px-5 sm:px-10 overflow-hidden bg-black"
    >
      {/* Subtle Fractal Noise Texture (desktop only to keep mobile touch scroll smooth) */}
      <div className="hidden sm:block absolute inset-0 fx-noise opacity-[0.04] pointer-events-none" />

      {/* =================================================================== */}
      {/* FIRST 100VH STAGE: CENTERED DISPLAY H1 + INTERACTIVE PINK HORIZON   */}
      {/* =================================================================== */}
      <div
        ref={heroStageRef}
        className="min-h-[86vh] flex flex-col items-center justify-center relative"
      >
        {/* Ambient Twinkling Micro-Stars */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { top: '12%', left: '14%', delay: '0s' },
            { top: '20%', left: '84%', delay: '0.7s' },
            { top: '40%', left: '10%', delay: '1.3s' },
            { top: '16%', left: '66%', delay: '1.9s' },
            { top: '44%', left: '88%', delay: '0.4s' },
            { top: '30%', left: '28%', delay: '2.2s' },
          ].map((star, idx) => (
            <span
              key={idx}
              style={{ top: star.top, left: star.left, animationDelay: star.delay }}
              className="absolute w-1 h-1 rounded-full bg-white animate-fx-tw"
            />
          ))}
        </div>

        {/* Interactive Canvas Glowing Pink Neon Horizon Circle + Cursor Wave Effect */}
        <PlasmaHorizonCanvas sectionRef={heroStageRef} />

        <div
          className="max-w-4xl mx-auto text-center relative z-10 py-6"
          style={
            {
              '--hc1': activeTheme.c1,
              '--hc2': activeTheme.c2,
              '--hc3': activeTheme.c3,
            } as React.CSSProperties
          }
        >
          {/* Auto-Cycling Dynamic Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4"
          >
            <span
              style={{ color: activeTheme.eyebrow }}
              className="font-sans font-bold text-[13px] sm:text-[15px] tracking-wide transition-colors duration-1000"
            >
              Abhinav Anand · AI/ML &amp; Computer Vision Portfolio
            </span>
          </motion.div>

          {/* 2-Line Display H1 + Auto-Switching Flowing Color Role */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <h1 className="font-sans font-extrabold text-white tracking-[-0.04em] leading-[1.02] text-[42px] sm:text-[64px] lg:text-[78px] [text-wrap:balance]">
              Abhinav Anand
              <span className="block mt-1.5 min-h-[1.18em] text-[28px] sm:text-[46px] lg:text-[58px] sm:whitespace-nowrap">
                <TypewriterRole
                  phrases={[
                    'AI/ML Engineer',
                    'Machine Learning Engineer',
                    'Computer Vision Engineer',
                    'Applied AI Engineer',
                    'Deep Learning Engineer',
                    'MLOps Engineer',
                  ]}
                  typingSpeed={58}
                  deletingSpeed={28}
                  pauseDuration={2100}
                  className="fx-hero-grad font-extrabold"
                  cursorClassName={`${activeTheme.cursor} w-[3px] transition-colors duration-1000`}
                />
              </span>
            </h1>
          </motion.div>

          {/* Muted High-Contrast Bio with Balanced Highlight */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="text-[16px] sm:text-[19px] text-[#c8c8d0] max-w-2xl mx-auto mt-5 leading-[1.55] font-medium"
          >
            Most AI stays trapped in notebooks. I build{' '}
            <span className="text-white/95 font-semibold">multimodal document forensics</span>, predictive ML pipelines, and{' '}
            <strong className="fx-hero-grad font-bold">sub-42ms production systems.</strong>
          </motion.p>

          {/* Dual CTAs with Embedded Coral-Pink Circle Badges (`↗`) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-8"
          >
            <MagneticButton strength={0.28}>
              <button
                onClick={scrollToProjects}
                className="fx-btn-primary pl-6 pr-2.5 py-2 group"
              >
                <span>Explore Deployed Work</span>
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff9a45] to-[#e864a8] text-white flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </button>
            </MagneticButton>

            <span className="text-xs font-mono uppercase tracking-widest text-[#b9b9c0] px-1">
              or
            </span>

            <MagneticButton strength={0.28}>
              <button
                onClick={onOpenResume}
                className="fx-btn-gradient pl-6 pr-2.5 py-2 group"
              >
                <span>Inspect Résumé</span>
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff9a45] to-[#e864a8] text-white flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Subtle Vertical Microcopy Ticker (`animate-fx-rup`) */}
          <div className="mt-6 h-5 overflow-hidden text-xs font-medium text-[#b9b9c0]/90">
            <div className="animate-fx-rup">
              <div className="h-5 leading-5">90 automated forensic tests passing</div>
              <div className="h-5 leading-5">Smart India Hackathon &apos;26 national qualifier</div>
              <div className="h-5 leading-5">Available for 2026/27 AI/ML internships</div>
              <div className="h-5 leading-5">Ctrl + ` launches interactive developer shell</div>
            </div>
          </div>

          {/* 3-Column Trust Strip floating cleanly inside the Pink Horizon Glow */}
          <div className="grid grid-cols-3 gap-4 sm:gap-10 max-w-2xl mx-auto mt-8 pt-6 text-center">
            <div>
              <div className="font-sans font-extrabold text-xl sm:text-2xl text-white">
                <AnimatedNumber value={6} duration={450} suffix="+" />
              </div>
              <div className="text-[11px] sm:text-xs text-[#b9b9c0] mt-0.5">Deployed AI Systems</div>
            </div>
            <div>
              <div className="font-sans font-extrabold text-xl sm:text-2xl fx-grad-text">SIH &apos;26</div>
              <div className="text-[11px] sm:text-xs text-[#b9b9c0] mt-0.5">National Qualifier</div>
            </div>
            <div>
              <div className="font-sans font-extrabold text-xl sm:text-2xl text-white">
                &lt;<AnimatedNumber value={42} duration={450} suffix="ms" />
              </div>
              <div className="text-[11px] sm:text-xs text-[#b9b9c0] mt-0.5">FastAPI Latency</div>
            </div>
          </div>

          {/* Social Row */}
          <div className="flex items-center justify-center gap-5 mt-5">
            {[
              { href: 'https://www.linkedin.com/in/abhinav-anand-865926300', label: 'LinkedIn', icon: <Linkedin className="w-4 h-4" />, hover: 'hover:text-white', ext: true },
              { href: 'https://github.com/abhinavbuilds2005', label: 'GitHub', icon: <Github className="w-4 h-4" />, hover: 'hover:text-white', ext: true },
              { href: 'https://www.instagram.com/cse.abhinav/', label: 'Instagram', icon: <Instagram className="w-4 h-4" />, hover: 'hover:text-[#e864a8]', ext: true },
              { href: 'mailto:abhinavanand9996@gmail.com', label: 'Email', icon: <Mail className="w-4 h-4" />, hover: 'hover:text-[#ff9a45]', ext: false },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.ext ? '_blank' : undefined}
                rel={s.ext ? 'noopener noreferrer' : undefined}
                className={`text-[#b9b9c0] ${s.hover} transition-transform hover:-translate-y-0.5 p-1`}
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* SECOND FOLD SHOWCASE CARD WITH FLOATING ORBITING 3D BADGES (00:10)  */}
      {/* =================================================================== */}
      <div
        ref={cardRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="mt-10 sm:mt-16 max-w-4xl mx-auto relative perspective-[1400px] z-10"
      >
        {/* 4 Floating 3D Glowing Tech Badges around the Console (floating telemetry badges) */}
        <div
          style={{ animationDelay: '0s' }}
          className="hidden md:flex absolute -left-8 top-10 z-20 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff9a45] to-[#e864a8] p-0.5 shadow-[0_16px_40px_rgba(255,154,69,0.45)] -rotate-12 animate-fx-bob pointer-events-none"
        >
          <div className="w-full h-full rounded-[14px] bg-[#0b0b0f]/90 flex flex-col items-center justify-center gap-0.5">
            <Cpu className="w-5 h-5 text-[#ff9a45]" />
            <span className="font-mono text-[9px] font-bold text-white">PyTorch</span>
          </div>
        </div>

        <div
          style={{ animationDelay: '0.8s' }}
          className="hidden md:flex absolute -right-7 top-6 z-20 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8f6cf0] to-[#e864a8] p-0.5 shadow-[0_16px_40px_rgba(143,108,240,0.45)] rotate-12 animate-fx-bob pointer-events-none"
        >
          <div className="w-full h-full rounded-[14px] bg-[#0b0b0f]/90 flex flex-col items-center justify-center gap-0.5">
            <Eye className="w-5 h-5 text-[#8f6cf0]" />
            <span className="font-mono text-[9px] font-bold text-white">OpenCV</span>
          </div>
        </div>

        <div
          style={{ animationDelay: '1.5s' }}
          className="hidden md:flex absolute -left-6 bottom-12 z-20 px-3.5 py-2 rounded-xl bg-[#0e0e12]/95 border border-[#e864a8]/45 shadow-[0_12px_32px_rgba(232,100,168,0.4)] rotate-6 animate-fx-bob items-center gap-2 pointer-events-none"
        >
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="font-mono text-[10px] font-bold text-white">FastAPI &lt;42ms</span>
        </div>

        <div
          style={{ animationDelay: '2.1s' }}
          className="hidden md:flex absolute -right-6 bottom-14 z-20 px-3.5 py-2 rounded-xl bg-[#0e0e12]/95 border border-[#ff9a45]/45 shadow-[0_12px_32px_rgba(255,154,69,0.4)] -rotate-6 animate-fx-bob items-center gap-2 pointer-events-none"
        >
          <Sparkles className="w-4 h-4 text-[#ff9a45]" />
          <span className="font-mono text-[10px] font-bold text-white">Groq Llama 3</span>
        </div>

        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="fx-card-glow rounded-3xl p-5 sm:p-8 relative overflow-hidden group"
        >
          <motion.div
            className="absolute -inset-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none rotate-45"
            style={{ left: glareX, top: glareY }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#ff9a45] via-[#e864a8] to-[#8f6cf0] flex items-center justify-center font-sans font-extrabold text-xs text-black">
                AA
              </span>
              <div>
                <span className="text-xs font-bold text-white block leading-none">
                  Abhinav Neural Telemetry Console
                </span>
                <span className="text-[10px] font-mono text-[#b9b9c0]">
                  Interactive 256-node tensor wave · Hover cursor to disturb terrain
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-1 rounded-full text-[11px] text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Production Live</span>
            </div>
          </div>

          <div className="my-2">
            <DeveloperWaveCanvas />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-center">
            {[
              { icon: <Code2 className="w-3.5 h-3.5 text-[#ff9a45] mb-1" />, val: <AnimatedNumber value={90} suffix=" Tests" />, sub: '100% Pass Suite' },
              { icon: <Layers className="w-3.5 h-3.5 text-[#e864a8] mb-1" />, val: <AnimatedNumber value={25} suffix="+" />, sub: 'AI / ML Toolchain' },
              { icon: <Rocket className="w-3.5 h-3.5 text-[#8f6cf0] mb-1" />, val: <AnimatedNumber value={5} suffix=" Modes" />, sub: 'Multimodal Forensics' },
              { icon: <Trophy className="w-3.5 h-3.5 text-amber-400 mb-1" />, val: '5★ Gold', sub: 'HackerRank SQL' },
            ].map((m, i) => (
              <div key={m.sub} className={`flex flex-col items-center ${i > 0 ? 'sm:border-l border-white/10' : ''}`}>
                {m.icon}
                <div className="font-sans font-bold text-sm text-white">{m.val}</div>
                <div className="text-[10px] text-[#b9b9c0]">{m.sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
            <a
              href="#journey"
              className="inline-flex items-center gap-1.5 text-[#ff9a45] hover:text-[#e864a8] font-semibold transition-colors"
            >
              <span>Watch: sticky engineering roadmap</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <span className="hidden sm:inline-flex items-center gap-1 text-[#71717a] font-mono text-[11px]">
              <Terminal className="w-3 h-3" />
              <span>Ctrl + ` for shell</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
