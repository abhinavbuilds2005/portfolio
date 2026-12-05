import React, { useEffect, useRef } from 'react';

interface PlasmaHorizonCanvasProps {
  sectionRef: React.RefObject<HTMLElement | HTMLDivElement | null>;
}

/**
 * Interactive Web-Canvas Planetary Horizon Ring matching glowing pink/magenta arc
 * with fluid cursor-tracking plasma wave deformation and flare.
 */
export const PlasmaHorizonCanvas: React.FC<PlasmaHorizonCanvasProps> = ({ sectionRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;
    let isVisible = true;
    const isLowPower = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;

    // Cursor tracking relative to canvas
    const pointer = {
      x: 0.5, // normalized [0..1]
      y: 0.65,
      targetX: 0.5,
      targetY: 0.65,
      velocity: 0,
      active: false,
      energy: 0,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = isLowPower ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const nowVis = entries[0]?.isIntersecting ?? true;
        if (nowVis && !isVisible && !document.hidden) {
          isVisible = true;
          animId = requestAnimationFrame(draw);
        } else {
          isVisible = nowVis;
        }
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden && isVisible) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const host = sectionRef.current || canvas.parentElement;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const dx = nx - pointer.targetX;
      pointer.velocity = Math.min(1, pointer.velocity + Math.abs(dx) * 8);
      pointer.targetX = Math.max(0, Math.min(1, nx));
      pointer.targetY = Math.max(0, Math.min(1, ny));
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const hostEl = sectionRef.current || window;
    hostEl.addEventListener('mousemove', onMouseMove as EventListener);
    hostEl.addEventListener('mouseleave', onMouseLeave as EventListener);

    const draw = () => {
      if (!isVisible || document.hidden) return;
      const parent = canvas.parentElement;
      if (!parent) {
        animId = requestAnimationFrame(draw);
        return;
      }

      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Smooth pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      pointer.velocity *= 0.92;
      pointer.energy += ((pointer.active ? 1 : 0) - pointer.energy) * 0.08;

      // Planetary circle geometry: steep smooth circle plunging left & right beneath hero copy
      const apexY = h * 0.62;
      const edgeDropY = h * 1.03;
      const radius = (Math.pow(w * 0.56, 2) + Math.pow(edgeDropY - apexY, 2)) / (2 * (edgeDropY - apexY));
      const cx = w * 0.5;
      const cy = apexY + radius;

      // 1. Deep Atmospheric Horizon Bloom underneath & around the rim
      const cursorWorldX = pointer.x * w;
      const glowX = cx + (cursorWorldX - cx) * 0.35 * pointer.energy;
      const gradBg = ctx.createRadialGradient(glowX, apexY + 40, 20, cx, apexY + 120, Math.max(w * 0.65, 520));
      gradBg.addColorStop(0, `rgba(232, 100, 168, ${0.28 + pointer.energy * 0.12})`);
      gradBg.addColorStop(0.32, 'rgba(190, 45, 130, 0.16)');
      gradBg.addColorStop(0.65, 'rgba(110, 35, 160, 0.07)');
      gradBg.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.save();
      ctx.fillStyle = gradBg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Build deformed plasma curve points along top semicircle visible across [0 .. w]
      const segments = isLowPower ? 72 : 160;
      const points: { x: number; y: number }[] = [];

      for (let i = 0; i <= segments; i++) {
        const px = (i / segments) * w;
        const dxCenter = px - cx;
        const underSqrt = Math.max(0, radius * radius - dxCenter * dxCenter);
        let py = cy - Math.sqrt(underSqrt);

        // Ambient idle plasma shimmer wave along the rim
        const idleWave =
          Math.sin(px * 0.012 - time * 0.035) * 1.4 +
          Math.cos(px * 0.022 + time * 0.025) * 0.8;

        // Cursor hover localized plasma ripple & magnetic pull
        let hoverDisplacement = 0;
        if (pointer.energy > 0.01) {
          const distCursor = Math.abs(px - cursorWorldX);
          const spread = 140 + pointer.velocity * 90;
          const envelope = Math.exp(-(distCursor * distCursor) / (2 * spread * spread));
          const ripple = Math.sin(distCursor * 0.055 - time * 0.14) * (10 + pointer.velocity * 14);
          const lift = (pointer.y < 0.7 ? -10 : 6) * envelope;
          hoverDisplacement = envelope * (ripple + lift) * pointer.energy;
        }

        py += idleWave + hoverDisplacement;
        points.push({ x: px, y: py });
      }

      // Helper to trace smooth curve
      const traceArc = () => {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
      };

      // 2. Wide Outer Neon Pink/Crimson Halo (translucent multi-stroke avoids mobile shadowBlur stalls)
      ctx.save();
      traceArc();
      ctx.lineCap = 'round';
      if (isLowPower) {
        ctx.lineWidth = 34;
        ctx.strokeStyle = 'rgba(232, 100, 168, 0.14)';
        ctx.stroke();
        ctx.lineWidth = 18;
        ctx.strokeStyle = 'rgba(232, 100, 168, 0.28)';
        ctx.stroke();
      } else {
        ctx.lineWidth = 18;
        ctx.strokeStyle = 'rgba(232, 100, 168, 0.28)';
        ctx.shadowBlur = 42;
        ctx.shadowColor = '#e864a8';
        ctx.stroke();
      }
      ctx.restore();

      // 3. Vibrant Mid Tri-Color Gradient Laser Glow (Violet -> Hot Pink -> Warm Coral/Orange -> Hot Pink)
      const rimGrad = ctx.createLinearGradient(0, apexY, w, apexY);
      rimGrad.addColorStop(0, 'rgba(143, 108, 240, 0.35)');
      rimGrad.addColorStop(0.25, '#e864a8');
      rimGrad.addColorStop(0.5, '#ff9a76');
      rimGrad.addColorStop(0.75, '#e864a8');
      rimGrad.addColorStop(1, 'rgba(143, 108, 240, 0.35)');

      ctx.save();
      traceArc();
      ctx.lineWidth = 7;
      ctx.strokeStyle = rimGrad;
      if (!isLowPower) {
        ctx.shadowBlur = 22;
        ctx.shadowColor = '#f472b6';
      }
      ctx.stroke();
      ctx.restore();

      // 4. Razor-Sharp White-Hot Core Horizon Line
      const coreGrad = ctx.createLinearGradient(0, apexY, w, apexY);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
      coreGrad.addColorStop(0.22, 'rgba(255, 220, 240, 0.92)');
      coreGrad.addColorStop(0.5, '#ffffff');
      coreGrad.addColorStop(0.78, 'rgba(255, 220, 240, 0.92)');
      coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0.15)');

      ctx.save();
      traceArc();
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = coreGrad;
      if (!isLowPower) {
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#ffffff';
      }
      ctx.stroke();
      ctx.restore();

      // 5. Cursor Hotspot Flare directly along the Horizon Arc where user hovers
      if (pointer.energy > 0.05) {
        const nearestIdx = Math.min(segments, Math.max(0, Math.round(pointer.x * segments)));
        const pt = points[nearestIdx];
        const flareRadius = 110 + pointer.velocity * 60;
        const flare = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, flareRadius);
        flare.addColorStop(0, `rgba(255, 255, 255, ${0.85 * pointer.energy})`);
        flare.addColorStop(0.25, `rgba(255, 154, 69, ${0.48 * pointer.energy})`);
        flare.addColorStop(0.6, `rgba(232, 100, 168, ${0.24 * pointer.energy})`);
        flare.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = flare;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, flareRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      time += 1;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      hostEl.removeEventListener('mousemove', onMouseMove as EventListener);
      hostEl.removeEventListener('mouseleave', onMouseLeave as EventListener);
    };
  }, [sectionRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
};
