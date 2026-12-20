'use client';

import React, { useEffect, useRef } from 'react';

import { clx } from '@/utils';

import { createSpill, SPILL_PAD } from './spill';

const POINTS = 26;
const STEP = 1000 / 60;
const SURFACE_K = 0.02;
const SURFACE_DAMPING = 0.03;
const SPREAD = 0.14;
// The pour in is slower than the drain, so the fill builds up to the boil.
const FILL = { pull: 0.0006, drag: 0.971 };
const DRAIN = { pull: 0.0018, drag: 0.95 };
// Below this level the surface is fully above the top edge.
const FULL = 0.05;

type LiquidButtonProps = {
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
};

type Bubble = { x: number; y: number; r: number; speed: number; phase: number };

type Controls = { fill: (full: boolean) => void; stir: (x: number, dx: number) => void };

/**
 * A hollow button that fills with liquid on hover and drains when the pointer leaves. The surface is a small spring
 * simulation, so it sloshes as the level moves and ripples when you move inside it. The label turns white only where
 * the liquid covers it. Once full it comes to the boil like a kettle: bubbles rise, the body rattles and droplets
 * spill over the rim. Only the inner body moves; the button itself stays still, so hovering its edge never flickers.
 */
export const LiquidButton = ({ onClick, className, children }: LiquidButtonProps) => {
  const bodyRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spillRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);
  const controls = useRef<Controls | null>(null);

  useEffect(() => {
    const body = bodyRef.current;
    const canvas = canvasRef.current;
    const label = labelRef.current;
    const overlay = overlayRef.current;
    const ctx = canvas?.getContext('2d');
    if (!body || !canvas || !spillRef.current || !label || !overlay || !ctx) return;
    const spill = createSpill(spillRef.current);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const disp = new Float32Array(POINTS);
    const vel = new Float32Array(POINTS);
    const left = new Float32Array(POINTS);
    const right = new Float32Array(POINTS);
    let width = 0;
    let height = 0;
    let dpr = 1;
    // 1 = empty (surface below the bottom edge), 0 = full (surface above the top edge).
    let level = 1;
    let levelVel = 0;
    let target = 1;
    // 0 = still, 1 = full boil.
    let heat = 0;
    let boiling = false;
    let bubbles: Bubble[] = [];
    let raf = 0;
    let last = 0;
    let backlog = 0;
    let time = 0;

    const surfaceAt = (amount: number) => -16 + amount * (height + 32);

    const step = () => {
      // The level eases toward its target like a pour: slow start, quick middle, a little overshoot at the end.
      const flow = target === 0 ? FILL : DRAIN;
      levelVel += (target - level) * flow.pull;
      levelVel *= flow.drag;
      level += levelVel;

      // The boil starts the moment it is full, builds up over a second or so, and dies down quickly.
      const full = target === 0 && level < FULL;
      if (full && !boiling) spill.burst();
      boiling = full;
      heat += boiling ? (1 - heat) * 0.025 : -heat * 0.12;
      spill.step(boiling ? heat : 0);

      if (boiling && bubbles.length < 16 && Math.random() < 0.04 + heat * 0.1) {
        bubbles.push({
          x: width * (0.18 + Math.random() * 0.64),
          y: height + 4,
          r: 1.5 + Math.random() * 3,
          speed: 0.9 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
        });
      }
      const surface = surfaceAt(level);
      bubbles.forEach((bubble) => {
        bubble.y -= bubble.speed;
      });
      bubbles = bubbles.filter((bubble) => bubble.y > Math.max(0, surface) + bubble.r);

      // While the level moves, the pour keeps disturbing the surface.
      const pour = Math.abs(levelVel) * height;
      if (pour > 0.05) {
        const index = Math.floor(Math.random() * POINTS);
        vel[index] += (Math.random() - 0.5) * pour * 0.9;
      }

      for (let i = 0; i < POINTS; i++) {
        vel[i] += -SURFACE_K * disp[i] - SURFACE_DAMPING * vel[i];
        disp[i] += vel[i];
      }
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < POINTS; i++) {
          left[i] = i > 0 ? SPREAD * (disp[i] - disp[i - 1]) : 0;
          right[i] = i < POINTS - 1 ? SPREAD * (disp[i] - disp[i + 1]) : 0;
          if (i > 0) vel[i - 1] += left[i];
          if (i < POINTS - 1) vel[i + 1] += right[i];
        }
        for (let i = 0; i < POINTS; i++) {
          if (i > 0) disp[i - 1] += left[i];
          if (i < POINTS - 1) disp[i + 1] += right[i];
        }
      }
    };

    const tracePath = (base: number, offset: (i: number) => number) => {
      ctx.beginPath();
      ctx.moveTo(0, height);
      let prevX = 0;
      let prevY = base + offset(0);
      ctx.lineTo(prevX, prevY);
      for (let i = 1; i < POINTS; i++) {
        const x = (i / (POINTS - 1)) * width;
        const y = base + offset(i);
        ctx.quadraticCurveTo(prevX, prevY, (prevX + x) / 2, (prevY + y) / 2);
        prevX = x;
        prevY = y;
      }
      ctx.lineTo(width, prevY);
      ctx.lineTo(width, height);
      ctx.closePath();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const base = surfaceAt(level);
      const calm = Math.min(1, Math.max(0, 1 - level) * 3);

      tracePath(base - 5, (i) => disp[i] * 0.7 + Math.sin(i * 0.5 + time * 0.0032) * 3 * calm);
      ctx.fillStyle = 'rgba(122, 156, 255, 0.45)';
      ctx.fill();

      tracePath(base, (i) => disp[i] + Math.sin(i * 0.42 - time * 0.0027 + 1.3) * 2.2 * calm);
      ctx.fillStyle = '#3366ff';
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
      bubbles.forEach((bubble) => {
        ctx.beginPath();
        ctx.arc(bubble.x + Math.sin(bubble.y * 0.06 + bubble.phase) * 2.5, bubble.y, bubble.r, 0, Math.PI * 2);
        ctx.fill();
      });

      spill.draw();

      // A kettle's rattle: fast and tiny, coming in slow swells instead of a constant buzz.
      if (heat > 0.01) {
        const swell = 0.65 + 0.35 * Math.sin(time * 0.0046);
        const rattle = heat * swell;
        const x = Math.sin(time * 0.095) * 0.85 * rattle;
        const y = Math.sin(time * 0.121 + 1) * 0.65 * rattle;
        const turn = Math.sin(time * 0.083 + 2) * 0.4 * rattle;
        const puff = 1 + 0.012 * rattle;
        body.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${turn.toFixed(3)}deg) scale(${puff.toFixed(4)})`;
      } else {
        body.style.transform = '';
      }

      // Each label shows only on its own side of the surface, so the two never blur together.
      const line = Math.max(0, Math.min(height, base));
      label.style.clipPath = `inset(0 0 ${(height - line).toFixed(1)}px 0)`;
      overlay.style.clipPath = `inset(${line.toFixed(1)}px 0 0 0)`;
    };

    const resize = () => {
      // Layout size, not the on-screen rect, which would include the rattle.
      ({ clientWidth: width, clientHeight: height } = canvas);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      spill.resize(body.offsetWidth);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      draw();
    };

    const tick = (now: number) => {
      raf = 0;
      backlog = Math.min(backlog + (now - last), STEP * 3);
      last = now;
      time = now;
      while (backlog >= STEP) {
        step();
        backlog -= STEP;
      }
      draw();
      let energy = Math.abs(levelVel) * height;
      for (let i = 0; i < POINTS; i++) energy = Math.max(energy, Math.abs(disp[i]), Math.abs(vel[i]));
      if (target === 1 && level > 0.995 && energy < 0.05 && heat < 0.01 && spill.isEmpty()) {
        level = 1;
        levelVel = 0;
        heat = 0;
        bubbles = [];
        disp.fill(0);
        vel.fill(0);
        draw();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    controls.current = {
      fill: (full) => {
        target = full ? 0 : 1;
        if (reduceMotion) {
          level = target;
          draw();
          return;
        }
        // A small push, so the liquid answers the hover straight away.
        if (full && level > 0.9) levelVel -= 0.006;
        for (let i = 0; i < POINTS; i++) vel[i] += (Math.random() - 0.5) * 3;
        wake();
      },
      stir: (x, dx) => {
        if (reduceMotion || level > 0.99) return;
        const index = Math.round((x / Math.max(1, width)) * (POINTS - 1));
        if (index < 0 || index >= POINTS) return;
        vel[index] += Math.max(-5, Math.min(5, dx * 0.35));
        wake();
      },
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      controls.current = null;
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={() => controls.current?.fill(true)}
      onPointerLeave={() => controls.current?.fill(false)}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        controls.current?.stir(event.clientX - rect.left, event.movementX);
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) controls.current?.fill(true);
      }}
      onBlur={() => controls.current?.fill(false)}
      className={clx(
        'group relative isolate block h-40 w-40 rounded-full text-signal-bright md:h-44 md:w-44',
        className,
      )}
    >
      <canvas
        ref={spillRef}
        aria-hidden
        className="pointer-events-none absolute -z-10"
        style={{
          left: -SPILL_PAD,
          top: -SPILL_PAD,
          width: `calc(100% + ${SPILL_PAD * 2}px)`,
          height: `calc(100% + ${SPILL_PAD * 2}px)`,
        }}
      />
      <span
        ref={bodyRef}
        className="pointer-events-none absolute inset-0 isolate grid place-items-center overflow-hidden rounded-full border-2 border-signal"
      >
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 -z-10 h-full w-full" />
        <span ref={labelRef} className="absolute inset-0 grid place-items-center">
          {children}
        </span>
        <span
          ref={overlayRef}
          aria-hidden
          className="absolute inset-0 grid place-items-center text-white"
          style={{ clipPath: 'inset(100% 0 0 0)' }}
        >
          {children}
        </span>
      </span>
    </button>
  );
};
