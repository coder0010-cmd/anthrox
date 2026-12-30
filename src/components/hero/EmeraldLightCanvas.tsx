import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  tint: boolean;
}

export const EmeraldLightCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1 : 1.5);

    let w = window.innerWidth;
    let h = window.innerHeight;

    const particles: Particle[] = [];
    const pCount = isCoarse ? 36 : 82;
    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < pCount; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.05 - Math.random() * 0.14,
          r: 0.7 + Math.random() * 1.45,
          a: 0.16 + Math.random() * 0.45,
          tint: i % 3 === 0,
        });
      }
    };

    const resize = () => {
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) initParticles();
    };
    resize();

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 140);
    });
    ro.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    let mx = 0.5;
    let my = 0.5;
    let tMx = 0.5;
    let tMy = 0.5;
    const onMove = (e: PointerEvent) => {
      tMx = e.clientX / Math.max(window.innerWidth, 1);
      tMy = e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;
    let last = performance.now();
    let rafId = 0;

    const drawRibbonSet = (
      strands: number,
      baseYFrac: number,
      ampBase: number,
      freq: number,
      speed: number,
      spread: number,
      maxAlpha: number,
      bright: boolean
    ) => {
      const steps = isCoarse ? 56 : 96;
      const dx = (w + 80) / steps;
      const shiftY = (my - 0.5) * 44;
      const shiftX = (mx - 0.5) * 28;

      for (let s = 0; s < strands; s++) {
        const u = s / Math.max(1, strands - 1); // 0 -> 1
        const centerDist = Math.abs(u - 0.5) * 2;
        const alpha = maxAlpha * (1 - centerDist * 0.72);
        const phase = t * speed + u * 2.15;

        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const x = -40 + i * dx;
          const nx = i / steps;
          const envelope = Math.sin(nx * Math.PI);
          const wave1 = Math.sin(nx * Math.PI * freq + phase + shiftX * 0.01) * ampBase;
          const wave2 = Math.cos(nx * Math.PI * (freq * 0.55) - phase * 0.7) * (ampBase * 0.42);
          const y =
            h * baseYFrac +
            shiftY +
            (u - 0.5) * spread * (0.45 + 0.9 * envelope) +
            (wave1 + wave2) * (0.35 + 0.85 * envelope);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const grad = ctx.createLinearGradient(0, 0, w, 0);
        if (bright) {
          grad.addColorStop(0, 'rgba(22, 199, 132, 0)');
          grad.addColorStop(0.28, `rgba(22, 199, 132, ${(alpha * 0.65).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(85, 230, 165, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.82, `rgba(22, 199, 132, ${(alpha * 0.48).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(22, 199, 132, 0)');
        } else {
          grad.addColorStop(0, 'rgba(22, 199, 132, 0)');
          grad.addColorStop(0.35, `rgba(22, 199, 132, ${(alpha * 0.75).toFixed(3)})`);
          grad.addColorStop(0.7, `rgba(241, 245, 242, ${(alpha * 0.25).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(22, 199, 132, 0)');
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = s === Math.floor(strands / 2) ? 1.55 : 0.85;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden || !visible) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!prefersReduced) t += dt;

      mx += (tMx - mx) * 0.04;
      my += (tMy - my) * 0.04;

      // Void black base
      ctx.fillStyle = '#030504';
      ctx.fillRect(0, 0, w, h);

      // Subtle atmospheric emerald radial pool (never overpowering)
      const gx = w * (0.58 + (mx - 0.5) * 0.14);
      const gy = h * (0.52 + (my - 0.5) * 0.1);
      const glow = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(w, h) * 0.58);
      glow.addColorStop(0, 'rgba(22, 199, 132, 0.16)');
      glow.addColorStop(0.38, 'rgba(11, 26, 20, 0.22)');
      glow.addColorStop(1, 'rgba(3, 5, 4, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Thin luminous flowing emerald structures
      ctx.globalCompositeOperation = 'lighter';
      drawRibbonSet(isCoarse ? 14 : 24, 0.54, h * 0.14, 1.85, 0.42, h * 0.34, 0.34, true);
      drawRibbonSet(isCoarse ? 9 : 16, 0.44, h * 0.11, 2.35, -0.34, h * 0.24, 0.22, false);
      drawRibbonSet(isCoarse ? 6 : 10, 0.66, h * 0.09, 1.45, 0.26, h * 0.18, 0.18, true);

      // Delicate upward-drifting emerald & alabaster particles
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) {
            p.y = h + 8;
            p.x = Math.random() * w;
          }
          if (p.x < -8) p.x = w + 8;
          if (p.x > w + 8) p.x = -8;
        }
        ctx.fillStyle = p.tint
          ? `rgba(241, 245, 242, ${(p.a * 0.72).toFixed(3)})`
          : `rgba(85, 230, 165, ${p.a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full bg-[#030504] ${className}`}
    />
  );
};
