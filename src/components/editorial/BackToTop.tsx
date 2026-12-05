import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? Math.round((window.scrollY / totalHeight) * 100) : 0;
      setScrollProgress(progress);
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="back-to-top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          className="fixed bottom-6 right-6 z-40 group"
        >
          <div className="absolute -top-8 right-0 font-mono text-[10px] bg-[#0c0c0c] border border-white/15 text-[#f5f5f7] px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
            TOP · {scrollProgress}%
          </div>

          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-[#0e0e12] text-white flex items-center justify-center border border-white/20 hover:border-[#e864a8] shadow-[0_10px_30px_-8px_rgba(232,100,168,0.55)] cursor-pointer transition-all duration-200 hover:-translate-y-1 active:scale-95"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4 text-[#ff9a45] group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
