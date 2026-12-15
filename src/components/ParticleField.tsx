import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  className?: string;
  count?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'cyan' | 'amber';
  phase: number;
}

export const ParticleField = ({ className = '', count = 42 }: ParticleFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.15 - Math.random() * 0.45,
          radius: 1 + Math.random() * 2.2,
          alpha: 0.25 + Math.random() * 0.6,
          hue: Math.random() < 0.78 ? 'cyan' : 'amber',
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    initParticles();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Gentle magnetic Anion siphon pull toward cursor
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 26000 && distSq > 40) {
            const force = 12 / distSq;
            p.vx += dx * force * 0.35;
            p.vy += dy * force * 0.35;
          }
        }

        // Subtle damping to keep drift calm
        p.vx *= 0.99;
        p.vy = p.vy * 0.99 - 0.004;
        p.x += p.vx + Math.sin(tick + p.phase) * 0.12;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
          p.vy = -0.15 - Math.random() * 0.4;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const flicker = 0.7 + 0.3 * Math.sin(tick * 2.2 + p.phase);
        const alpha = p.alpha * flicker;
        const color =
          p.hue === 'cyan'
            ? `rgba(34, 211, 238, ${alpha})`
            : `rgba(245, 158, 11, ${alpha * 0.9})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowBlur = p.radius * 5;
        ctx.shadowColor = p.hue === 'cyan' ? 'rgba(34, 211, 238, 0.8)' : 'rgba(245, 158, 11, 0.7)';
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
};
