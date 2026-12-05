import React, { useState } from 'react';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';

export const MinimalFooter: React.FC = () => {
  const [coords, setCoords] = useState({ x: 50, y: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, hovered: true });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, hovered: false }));
  };

  return (
    <footer className="border-t border-white/10 bg-black pt-14 pb-10 px-5 sm:px-10 overflow-hidden">
      {/* Giant Hollow Outlined Wordmark with True Stroke Cursor Spotlight */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="max-w-7xl mx-auto pb-12 mb-10 border-b border-white/10 select-none relative cursor-default overflow-hidden"
      >
        {/* Base Dim Hollow Stroke */}
        <div
          className="font-sans font-extrabold text-[11.2vw] sm:text-[10.2vw] lg:text-[124px] leading-[0.9] tracking-[-0.05em] text-center uppercase"
          style={{
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.18)',
            color: 'transparent',
          }}
        >
          ABHINAV ANAND
        </div>

        {/* Cursor-Masked Glowing Hollow Stroke (interior stays 100% transparent black) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 font-sans font-extrabold text-[11.2vw] sm:text-[10.2vw] lg:text-[124px] leading-[0.9] tracking-[-0.05em] text-center uppercase transition-opacity duration-200"
          style={{
            opacity: coords.hovered ? 1 : 0.45,
            WebkitTextStroke: '1.8px #e864a8',
            color: 'transparent',
            maskImage: `radial-gradient(circle 260px at ${coords.x}% ${coords.y}%, black 0%, rgba(0,0,0,0.45) 45%, transparent 80%)`,
            WebkitMaskImage: `radial-gradient(circle 260px at ${coords.x}% ${coords.y}%, black 0%, rgba(0,0,0,0.45) 45%, transparent 80%)`,
            filter: 'drop-shadow(0 0 18px rgba(255, 154, 69, 0.5))',
          }}
        >
          ABHINAV ANAND
        </div>

        <div className="text-center font-mono text-[10px] tracking-[0.25em] uppercase text-[#71717a] mt-3">
          MOVE CURSOR ACROSS WORDMARK · APPLIED AI &amp; SYSTEMS ENGINEERING
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#0e0e12] border border-white/15 flex items-center justify-center font-sans font-extrabold text-sm text-white">
            AA
          </span>
          <div className="text-xs text-[#b9b9c0]">
            <span className="font-bold text-white">Abhinav Anand</span> · AI/ML Engineering &amp; Systems
          </div>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/abhinavbuilds2005"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#b9b9c0] hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/abhinav-anand-865926300"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#b9b9c0] hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/cse.abhinav/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#b9b9c0] hover:text-[#e864a8] transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="mailto:abhinavanand9996@gmail.com"
            className="text-[#b9b9c0] hover:text-[#ff9a45] transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <div className="text-xs text-[#71717a] pr-12 sm:pr-14">
          © {new Date().getFullYear()} Abhinav Anand
        </div>
      </div>
    </footer>
  );
};
