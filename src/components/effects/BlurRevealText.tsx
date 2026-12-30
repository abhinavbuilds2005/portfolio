import React, { useEffect, useRef, useState } from 'react';

interface BlurRevealTextProps {
  text: string;
  gradientHighlight?: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  staggerMs?: number;
}

/**
 * blur-staggered character reveal heading.
 * Uses resilient IntersectionObserver with immediate fallback so text never gets stuck hidden.
 */
export const BlurRevealText: React.FC<BlurRevealTextProps> = ({
  text,
  gradientHighlight,
  className = '',
  as: Tag = 'h2',
  staggerMs = 18,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(false);
  const useBlur = typeof window !== 'undefined' && window.innerWidth >= 768 && !window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(el);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      setRevealed(true);
    }

    return () => io.disconnect();
  }, []);

  const words = text.split(' ');
  let charCounter = 0;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, wIdx) => {
        const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
        const highlightTokens = (gradientHighlight || '')
          .replace(/[.,!?]/g, '')
          .toLowerCase()
          .split(' ')
          .filter(Boolean);
        const isGradient = highlightTokens.includes(cleanWord);

        return (
          <span
            key={wIdx}
            style={
              isGradient
                ? {
                    transitionDelay: `${Math.min(wIdx * 55, 320)}ms`,
                    opacity: revealed ? 1 : 0.25,
                    transform: revealed ? 'translateY(0)' : 'translateY(8px)',
                  }
                : undefined
            }
            className={`inline-block whitespace-nowrap mr-[0.26em] ${
              isGradient
                ? 'fx-grad-text transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]'
                : ''
            }`}
          >
            {word.split('').map((char, cIdx) => {
              const delayMs = Math.min(charCounter * staggerMs, 680);
              charCounter++;
              return (
                <span
                  key={cIdx}
                  style={{
                    transitionDelay: `${delayMs}ms`,
                    opacity: revealed ? 1 : 0.25,
                    ...(useBlur && !isGradient ? { filter: revealed ? 'blur(0px)' : 'blur(6px)' } : {}),
                    ...(!isGradient ? { transform: revealed ? 'translateY(0)' : 'translateY(8px)' } : {}),
                  }}
                  className={`${
                    isGradient ? 'inline' : 'inline-block'
                  } transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};
