'use client';

import React, { useEffect, useRef } from 'react';

import { databasePixels, DB_COLS, DB_ROWS, pixelStyle } from './database';

type Particle = (typeof databasePixels)[number] & {
  x: number;
  y: number;
  hx: number;
  hy: number;
  vx: number;
  vy: number;
  delay: number;
  driftX: number;
  driftY: number;
  phase: number;
};

/**
 * The hero's database, drawn pixel by pixel on a canvas. Pixels fly in and stack up from the bottom, get pushed
 * around by the pointer, scatter on click and drift apart as the hero scrolls away.
 */
export const PixelDatabase = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles: Particle[] = databasePixels.map((pixel) => ({
      ...pixel,
      x: 0,
      y: 0,
      hx: 0,
      hy: 0,
      vx: 0,
      vy: 0,
      delay: 0,
      driftX: Math.random() * 2 - 1,
      driftY: -Math.random(),
      phase: Math.random() * Math.PI * 2,
    }));

    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let size = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let placed = false;
    const startedAt = performance.now();

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      ({ width, height } = rect);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      size = Math.max(2, Math.floor(Math.min(width / DB_COLS, height / DB_ROWS)));
      const offsetX = (width - size * DB_COLS) / 2;
      const offsetY = (height - size * DB_ROWS) / 2;
      for (const p of particles) {
        p.hx = offsetX + p.i * size;
        p.hy = offsetY + p.j * size;
        if (!placed) {
          if (reduceMotion) {
            p.x = p.hx;
            p.y = p.hy;
          } else {
            p.x = Math.random() * width;
            p.y = height + Math.random() * height * 0.5;
            p.delay = (DB_ROWS - p.j) * 32 + Math.random() * 280;
          }
        }
      }
      placed = true;
    };

    const draw = (now: number) => {
      raf = 0;
      if (!visible) return;
      const elapsed = now - startedAt;
      const rect = canvas.getBoundingClientRect();
      const scatter = Math.min(1, Math.max(0, (80 - rect.top) / rect.height)) ** 2;
      const gap = Math.max(1, Math.round(size * 0.16));
      const radius = size * 5.5;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (elapsed < p.delay) continue;
        p.vx += (p.hx - p.x) * 0.07;
        p.vy += (p.hy - p.y) * 0.07;
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < radius && distance > 0.01) {
            const force = (1 - distance / radius) * size * 0.9;
            p.vx += (dx / distance) * force;
            p.vy += (dy / distance) * force;
          }
        }
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        const style = pixelStyle[p.kind];
        let { alpha } = style;
        if (p.kind === 'led' && !reduceMotion) alpha = Math.sin(elapsed / 240 + p.phase) > 0.1 ? 1 : 0.3;
        const fadeIn = reduceMotion ? 1 : Math.min(1, (elapsed - p.delay) / 450);
        ctx.fillStyle = `rgba(${style.rgb},${alpha * fadeIn * (1 - scatter * 0.7)})`;
        ctx.fillRect(
          p.x + p.driftX * scatter * width * 0.8,
          p.y + (p.driftY - 0.5) * scatter * height,
          size - gap,
          size - gap,
        );
      }
      raf = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };

    const toLocal = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onMove = (event: PointerEvent) => {
      toLocal(event);
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onDown = (event: PointerEvent) => {
      toLocal(event);
      for (const p of particles) {
        p.vx += (Math.random() - 0.5) * size * 9;
        p.vy += (Math.random() - 0.5) * size * 9;
      }
    };

    layout();
    const resizeObserver = new ResizeObserver(() => layout());
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    intersection.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ touchAction: 'pan-y' }}
      role="img"
      aria-label="A pixel-art database that scatters when you move your pointer over it"
    />
  );
};

/** The same database as a static SVG, for places that don't need it to move. */
export const PixelDatabaseIcon = ({ className }: { className?: string }) => (
  <svg viewBox="2 1 26 31" className={className} aria-hidden>
    {databasePixels.map((pixel) => {
      const style = pixelStyle[pixel.kind];
      return (
        <rect
          key={`${pixel.i}-${pixel.j}`}
          x={pixel.i + 0.08}
          y={pixel.j + 0.08}
          width={0.84}
          height={0.84}
          fill={`rgba(${style.rgb},${style.alpha})`}
        />
      );
    })}
  </svg>
);
