import React, { useState, useEffect } from 'react';
import { Download, Menu, X, Sparkles } from 'lucide-react';
import { MagneticButton } from '../editorial/MagneticButton';

interface MinimalNavbarProps {
  onOpenResume: () => void;
  activeSection?: string;
}

export const MinimalNavbar: React.FC<MinimalNavbarProps> = ({
  onOpenResume,
  activeSection = 'home',
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState(activeSection);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const next = window.scrollY > 30;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    };

    const sections = ['home', 'about', 'experience', 'journey', 'projects', 'skills', 'leetcode', 'guarantees', 'certificates', 'contact'];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrentSection(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Manifesto', href: '#about', id: 'about' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Roadmap', href: '#journey', id: 'journey' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'LeetCode', href: '#leetcode', id: 'leetcode' },
    { label: 'Certs', href: '#certificates', id: 'certificates' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Left Brand: Monogram + Vertical Divider + Identity */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 group cursor-pointer shrink-0"
        >
          <span className="w-9 h-9 rounded-xl bg-[#0c0c0c] border border-white/15 flex items-center justify-center font-sans font-extrabold text-sm tracking-tight text-white shadow-[0_0_24px_-6px_rgba(232,100,168,0.55)] group-hover:border-[#e864a8]/60 transition-colors">
            AA
          </span>
          <span className="h-4 w-px bg-white/15 hidden sm:block" />
          <span className="font-sans font-semibold text-sm tracking-tight text-[#f5f5f7] hidden sm:block group-hover:text-white transition-colors">
            Abhinav Anand
          </span>
        </a>

        {/* Center Floating #0C0C0C Pill with 0.5px Gradient Border */}
        <div
          className={`hidden lg:block p-[0.5px] rounded-full transition-all duration-300 ${
            scrolled ? 'shadow-[0_12px_40px_rgba(0,0,0,0.75)]' : ''
          }`}
          style={{
            background:
              'linear-gradient(to left, rgba(255,255,255,0.28), rgba(255,255,255,0.04), rgba(255,255,255,0.28))',
          }}
        >
          <nav className="bg-[#0C0C0C]/92 lg:backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-[0.025em] transition-all relative ${
                    isActive
                      ? 'text-white bg-white/[0.08] font-semibold'
                      : 'text-[#b9b9c0] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gradient-to-r from-[#ff9a45] to-[#e864a8]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right Action Pills: Hire / Contact Pill + Official Resume */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wide bg-[#4b1e0e]/90 border border-[#e8602e] text-[#ff9a45] hover:bg-[#5e2612] hover:text-white transition-all shadow-[0_0_24px_-6px_rgba(232,96,46,0.55)]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </a>

          <MagneticButton strength={0.28}>
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 bg-[#0e0e12] text-white border border-white/20 hover:border-[#e864a8] px-4 py-2 rounded-full text-xs font-bold tracking-wide shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <span>Resume</span>
              <Download className="w-3.5 h-3.5 text-[#e864a8]" />
            </button>
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-full bg-[#0c0c0c] border border-white/15 text-white cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-2xl bg-[#0c0c0c] border border-white/15 p-5 shadow-xl space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  currentSection === link.id
                    ? 'bg-white/10 text-white'
                    : 'text-[#b9b9c0] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-white/10 flex items-center gap-2.5">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex-1 text-center py-2.5 rounded-full bg-[#4b1e0e] border border-[#e8602e] text-[#ff9a45] text-xs font-bold"
            >
              Hire Me
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-white text-[#0b0b0f] text-xs font-bold cursor-pointer"
            >
              <span>Resume</span>
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
