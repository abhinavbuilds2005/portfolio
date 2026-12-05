import { useState, useEffect, Suspense, lazy } from 'react';
import { MinimalNavbar } from './components/minimal/MinimalNavbar';
import { MinimalHero } from './components/minimal/MinimalHero';
import { TechStrip } from './components/minimal/TechStrip';
import { FeaturedProjects } from './components/minimal/FeaturedProjects';
import { AboutSection } from './components/minimal/AboutSection';
import { MinimalJourneyMap } from './components/minimal/MinimalJourneyMap';
import { MinimalStack } from './components/minimal/MinimalStack';
import { MinimalLeetCode } from './components/minimal/MinimalLeetCode';
import { CapabilitiesBento } from './components/effects/CapabilitiesBento';
import { ExperienceSection } from './components/minimal/ExperienceSection';
import { CertificatesSection } from './components/minimal/CertificatesSection';
import { ContactSection } from './components/minimal/ContactSection';
import { MinimalFooter } from './components/minimal/MinimalFooter';
import { ScrollProgressBar } from './components/editorial/ScrollProgressBar';
import { CustomCursor } from './components/editorial/CustomCursor';
import { BackToTop } from './components/editorial/BackToTop';
import { Project } from './lib/types';

const EditorialCaseStudyModal = lazy(() =>
  import('./components/editorial/EditorialCaseStudyModal').then((m) => ({
    default: m.EditorialCaseStudyModal,
  }))
);
const EditorialResumeModal = lazy(() =>
  import('./components/editorial/EditorialResumeModal').then((m) => ({
    default: m.EditorialResumeModal,
  }))
);
const EditorialTerminalModal = lazy(() =>
  import('./components/editorial/EditorialTerminalModal').then((m) => ({
    default: m.EditorialTerminalModal,
  }))
);

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);

  // Dismiss critical splash overlay reliably on React mount
  useEffect(() => {
    const t = setTimeout(() => {
      const splash = document.getElementById('initial-splash');
      if (splash) splash.classList.add('splash-hidden');
    }, 280);
    return () => clearTimeout(t);
  }, []);

  // Global developer keyboard shortcuts (Ctrl+` or Ctrl+T to open terminal)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.key.toLowerCase() === 't' || e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleViewProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] selection:bg-[#e864a8] selection:text-white font-sans relative antialiased">
      {/* Top Viewport Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Interactive Smooth Custom Cursor for Desktop */}
      <CustomCursor />

      {/* 1. Header / Navigation */}
      <MinimalNavbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* 2. Main Content Flow */}
      <main id="main-content" className="relative z-10">
        {/* Section 0: Hero Section */}
        <MinimalHero
          onViewProjects={handleViewProjects}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* Section 1: Technology Strip */}
        <TechStrip />

        {/* Section 2: Featured Projects Section */}
        <FeaturedProjects onOpenCaseStudy={(proj) => setSelectedCaseStudy(proj)} />

        {/* Section 3: About Me */}
        <AboutSection />

        {/* Section 4: Interactive Traversal Map */}
        <MinimalJourneyMap />

        {/* Section 5: Technical Ecosystem & Skills (25+ Tools & Architectures) */}
        <MinimalStack />

        {/* Section 6: LeetCode & Algorithmic Rigor Telemetry */}
        <MinimalLeetCode />

        {/* Section 6B: Animated Engineering Perks Bento Grid */}
        <CapabilitiesBento />

        {/* Section 7: Experience & Achievements */}
        <ExperienceSection />

        {/* Section 8: Certificates & Accreditations (Click to View) */}
        <CertificatesSection />

        {/* Section 9: Contact */}
        <ContactSection />
      </main>

      {/* 3. Footer */}
      <MinimalFooter />

      {/* Floating Back to Top Control */}
      <BackToTop />

      {/* ======================================================================= */}
      {/* INTERACTIVE MODALS & PRESERVED CAPABILITIES                            */}
      {/* ======================================================================= */}

      {/* Deep Architecture Case Study Modal */}
      <Suspense fallback={null}>
        <EditorialCaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />

        {/* Official Latest Résumé Dossier Modal */}
        <EditorialResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Developer Terminal Modal (Ctrl+` or Ctrl+T) */}
        <EditorialTerminalModal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
        />
      </Suspense>
    </div>
  );
}

export default App;
