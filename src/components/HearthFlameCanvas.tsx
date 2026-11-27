import React, { useRef, useEffect, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  initialSize: number;
  alpha: number;
  decay: number;
  color: string;
  hueShift: number;
}

interface HearthFlameCanvasProps {
  className?: string;
  intensity?: number;
}

export const HearthFlameCanvas: React.FC<HearthFlameCanvasProps> = ({
  className = '',
  intensity = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; lastMoved: number }>({
    x: 0,
    y: 0,
    active: false,
    lastMoved: 0,
  });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const colorPalette = [
      'rgba(242, 140, 92, ',  // Ember orange (#f28c5c)
      'rgba(255, 173, 130, ', // Ember hover (#ffad82)
      'rgba(255, 210, 157, ', // Golden heat core
      'rgba(235, 94, 40, ',   // Deep wood flame
      'rgba(180, 50, 20, ',   // Deep burning ember
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const createSparks = (x: number, y: number, count: number, isMouseDirected = false) => {
      if (prefersReducedMotion) return;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (isMouseDirected ? 1.6 : 0.8);
        const speed = (0.8 + Math.random() * 2.2) * (isMouseDirected ? 1.4 : 1.0);
        const size = (1.5 + Math.random() * 3.5) * intensity;
        const colorBase = colorPalette[Math.floor(Math.random() * colorPalette.length)];

        particles.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.5,
          vy: Math.sin(angle) * speed - (0.5 + Math.random() * 0.8),
          size,
          initialSize: size,
          alpha: 0.85 + Math.random() * 0.15,
          decay: 0.012 + Math.random() * 0.018,
          color: colorBase,
          hueShift: Math.random() * 0.2,
        });
      }
    };

    // Animation Loop
    let lastTime = performance.now();
    const render = (currentTime: number) => {
      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Ambient baseline embers at the bottom center of the canvas
      if (Math.random() < 0.35 * intensity) {
        const baseX = rect.width * (0.3 + Math.random() * 0.4);
        const baseY = rect.height - 4;
        createSparks(baseX, baseY, 1, false);
      }

      // If mouse is active and recently moved, spawn responsive sparks at cursor
      const now = performance.now();
      if (mouseRef.current.active && now - mouseRef.current.lastMoved < 1200) {
        createSparks(mouseRef.current.x, mouseRef.current.y, 2, true);
      }

      // Update and draw particles
      ctx.globalCompositeOperation = 'screen';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx += (Math.random() - 0.5) * 0.15; // gentle thermal wobble
        p.vy -= 0.03; // buoyant upward convection
        p.alpha -= p.decay;
        p.size = Math.max(0, p.size - p.initialSize * p.decay * 0.8);

        if (p.alpha <= 0 || p.size <= 0.1 || p.y < -10) {
          particles.splice(i, 1);
          continue;
        }

        // Draw soft glowing particle
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        grad.addColorStop(0, `${p.color}${p.alpha})`);
        grad.addColorStop(0.5, `${p.color}${p.alpha * 0.4})`);
        grad.addColorStop(1, `${p.color}0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Hot inner core
        ctx.fillStyle = `rgba(255, 245, 220, ${p.alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
      lastMoved: performance.now(),
    };
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    mouseRef.current.active = true;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseRef.current.active = false;
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative pointer-events-auto ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        aria-hidden="true"
      />
    </div>
  );
};
