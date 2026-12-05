import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Clean Cursor Ring Reticle + subtle ambient glow halo.
 * Preserves crisp system pointer while adding reactive circle feedback (without distracting dots).
 */
export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Trailing Hollow Circle Ring for desktop viewports */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border pointer-events-none z-[9998]"
        animate={{
          x: pos.x - (isHovering ? 22 : 16),
          y: pos.y - (isHovering ? 22 : 16),
          width: isHovering ? 44 : 32,
          height: isHovering ? 44 : 32,
          backgroundColor: isHovering ? 'rgba(232, 100, 168, 0.12)' : 'rgba(255, 255, 255, 0)',
          borderColor: isHovering ? 'rgba(255, 154, 69, 0.85)' : 'rgba(255, 255, 255, 0.36)',
          scale: isClicking ? 0.82 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 26,
          stiffness: 320,
          mass: 0.45,
        }}
      />
    </>
  );
};
