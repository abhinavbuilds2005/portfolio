import React, { useEffect, useRef, useState } from 'react';

interface ScrollStatementBandProps {
  statement: string;
}

/**
 * Scroll-driven word-by-word illumination band without Framer Motion target-scroll warnings.
 * Smoothly transitions each word from dimmed zinc (#52525b) to crisp display white (#f5f5f7).
 */
export const ScrollStatementBand: React.FC<ScrollStatementBandProps> = ({ statement }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    let isInView = false;

    const updateProgress = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.85;
      const endY = vh * 0.3;
      const next = Math.round(Math.max(0.15, Math.min(1, (startY - rect.top) / (startY - endY))) * 40) / 40;
      setProgress((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!isInView) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? false;
        if (isInView) updateProgress();
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(el);

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const words = statement.split(' ');

  return (
    <div ref={containerRef} className="relative py-12 sm:py-16 border-b border-white/10 mb-14">
      <p className="font-sans font-extrabold text-[26px] sm:text-[40px] lg:text-[48px] tracking-[-0.03em] leading-[1.16] max-w-5xl">
        {words.map((word, idx) => {
          const threshold = idx / words.length;
          const lit = Math.max(0, Math.min(1, (progress - threshold * 0.85) / 0.18));
          const opacity = 0.22 + lit * 0.78;
          return (
            <span
              key={idx}
              style={{
                opacity,
                color: lit > 0.45 ? '#f5f5f7' : '#71717a',
                transition: 'opacity 140ms linear, color 140ms linear',
              }}
              className="inline-block mr-[0.26em]"
            >
              {word}
            </span>
          );
        })}
      </p>
    </div>
  );
};
