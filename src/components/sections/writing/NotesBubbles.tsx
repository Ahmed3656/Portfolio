'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import { noteTopics } from '@/constants';

type Bubble = { topic: string; count: number; r: number; x: number; y: number };

const SCALE = 25;
const GAP = 12;
const STEP = 1000 / 60;
const SPRING = 0.02;
const DAMPING = 0.86;
const CURSOR = 12;

/** Trig can differ in the last digit between the server and the browser, so positions are rounded to match. */
const round = (value: number) => Math.round(value * 100) / 100;

/** Greedy circle packing: the biggest topic sits in the middle, and each next one is tucked in as close as it fits. */
const pack = (items: { topic: string; count: number }[]): Bubble[] => {
  const placed: Bubble[] = [];
  [...items]
    .sort((a, b) => b.count - a.count)
    .forEach((item) => {
      const r = SCALE * Math.sqrt(item.count);
      if (placed.length === 0) {
        placed.push({ ...item, r, x: 0, y: 0 });
        return;
      }
      let best: { x: number; y: number; score: number } | null = null;
      for (const anchor of placed) {
        for (let angle = 0; angle < 360; angle += 3) {
          const rad = (angle * Math.PI) / 180;
          const x = round(anchor.x + Math.cos(rad) * (anchor.r + r + GAP));
          const y = round(anchor.y - Math.sin(rad) * (anchor.r + r + GAP));
          if (placed.some((other) => Math.hypot(other.x - x, other.y - y) < other.r + r + GAP - 0.5)) continue;
          // Squash the vertical axis so the cluster spreads wide, which suits the card.
          const score = Math.hypot(x, y * 1.8);
          if (!best || score < best.score) best = { x, y, score };
        }
      }
      if (best) placed.push({ ...item, r, x: best.x, y: best.y });
    });
  return placed;
};

const splitLabel = (label: string, r: number, size: number) => {
  if (label.length * size * 0.56 <= r * 1.5 || !label.includes(' ')) return [label];
  const words = label.split(' ');
  const middle = Math.ceil(words.length / 2);
  return [words.slice(0, middle).join(' '), words.slice(middle).join(' ')];
};

/**
 * Notes per topic as packed circles sized by count. The cursor pushes them around, any of them can be grabbed and
 * dragged, and everything springs back home when let go.
 */
export const NotesBubbles = () => {
  const reduceMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);

  const { bubbles, viewBox } = useMemo(() => {
    const packed = pack(noteTopics);
    const pad = 10;
    const minX = Math.min(...packed.map((b) => b.x - b.r)) - pad;
    const maxX = Math.max(...packed.map((b) => b.x + b.r)) + pad;
    const minY = Math.min(...packed.map((b) => b.y - b.r)) - pad;
    const maxY = Math.max(...packed.map((b) => b.y + b.r)) + pad;
    return { bubbles: packed, viewBox: { x: minX, y: minY, w: maxX - minX, h: maxY - minY } };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nodes = nodeRefs.current;
    const state = bubbles.map((b, index) => ({
      x: b.x,
      y: b.y,
      vx: 0,
      vy: 0,
      phase: index * 1.7,
      scale: 1,
      stretch: 0,
      angle: 0,
    }));
    // The raw pointer, plus a smoothed copy so quick flicks don't jolt the bubbles.
    const pointer = { x: 0, y: 0, sx: 0, sy: 0, active: false };
    let drag: { index: number; dx: number; dy: number } | null = null;
    let hover = -1;
    let raf = 0;
    let visible = false;
    let last = 0;
    let backlog = 0;

    const toSvg = (event: PointerEvent) => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
      pointer.x = Math.min(viewBox.x + viewBox.w + 60, Math.max(viewBox.x - 60, point.x));
      pointer.y = Math.min(viewBox.y + viewBox.h + 60, Math.max(viewBox.y - 60, point.y));
    };

    const step = (time: number) => {
      pointer.sx += (pointer.x - pointer.sx) * 0.35;
      pointer.sy += (pointer.y - pointer.sy) * 0.35;

      hover = -1;
      if (pointer.active && !drag) {
        hover = state.findIndex(
          (s, index) => Math.hypot(s.x - pointer.x, s.y - pointer.y) < bubbles[index].r * s.scale,
        );
      }

      state.forEach((s, index) => {
        const home = bubbles[index];
        if (drag?.index === index) {
          // A held bubble follows the hand on a stiff spring, so it feels attached but still has weight.
          s.vx += (pointer.x - drag.dx - s.x) * 0.28;
          s.vy += (pointer.y - drag.dy - s.y) * 0.28;
          s.vx *= 0.6;
          s.vy *= 0.6;
        } else {
          const homeY = home.y + Math.sin(time * 0.0011 + s.phase) * 2.5;
          s.vx += (home.x - s.x) * SPRING;
          s.vy += (homeY - s.y) * SPRING;
          // The cursor is a small solid ball: it nudges a bubble only from outside, never the one it is over.
          if (pointer.active && !drag && index !== hover) {
            const dx = s.x - pointer.sx;
            const dy = s.y - pointer.sy;
            const distance = Math.hypot(dx, dy);
            const reach = home.r * s.scale + CURSOR;
            if (distance < reach && distance > 0.001) {
              const force = Math.min(reach - distance, CURSOR) * 0.045;
              s.vx += (dx / distance) * force;
              s.vy += (dy / distance) * force;
            }
          }
          s.vx *= DAMPING;
          s.vy *= DAMPING;
        }
        s.x += s.vx;
        s.y += s.vy;

        // Jelly: stretch along the direction of travel, and grow a little when hovered or held.
        const speed = Math.hypot(s.vx, s.vy);
        s.stretch += (Math.min(0.1, speed * 0.012) - s.stretch) * 0.25;
        if (speed > 0.15) s.angle = (Math.atan2(s.vy, s.vx) * 180) / Math.PI;
        const targetScale = drag?.index === index ? 1.08 : hover === index ? 1.04 : 1;
        s.scale += (targetScale - s.scale) * 0.18;
      });

      // Keep bubbles from overlapping; the lighter one gives way, and a held bubble never does.
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < state.length; i++) {
          for (let j = i + 1; j < state.length; j++) {
            const a = state[i];
            const b = state[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distance = Math.hypot(dx, dy) || 0.001;
            const minimum = bubbles[i].r * a.scale + bubbles[j].r * b.scale + 4;
            if (distance >= minimum) continue;
            const overlap = minimum - distance;
            const nx = dx / distance;
            const ny = dy / distance;
            const massA = bubbles[i].r ** 2;
            const massB = bubbles[j].r ** 2;
            let shareA = massB / (massA + massB);
            if (drag?.index === i) shareA = 0;
            if (drag?.index === j) shareA = 1;
            const shareB = 1 - shareA;
            a.x -= nx * overlap * shareA;
            a.y -= ny * overlap * shareA;
            b.x += nx * overlap * shareB;
            b.y += ny * overlap * shareB;
            a.vx -= nx * overlap * shareA * 0.2;
            a.vy -= ny * overlap * shareA * 0.2;
            b.vx += nx * overlap * shareB * 0.2;
            b.vy += ny * overlap * shareB * 0.2;
          }
        }
      }
    };

    const render = () => {
      state.forEach((s, index) => {
        const home = bubbles[index];
        const sx = s.scale * (1 + s.stretch);
        const sy = s.scale * (1 - s.stretch * 0.55);
        const angle = s.angle.toFixed(1);
        nodes[index]?.setAttribute(
          'transform',
          `translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) rotate(${angle}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) rotate(${-angle}) translate(${-home.x} ${-home.y})`,
        );
      });
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      backlog = Math.min(backlog + (now - last), STEP * 3);
      last = now;
      while (backlog >= STEP) {
        step(now);
        backlog -= STEP;
      }
      render();
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      toSvg(event);
      if (!pointer.active) {
        pointer.sx = pointer.x;
        pointer.sy = pointer.y;
      }
      pointer.active = true;
    };
    const onLeave = () => {
      if (!drag) pointer.active = false;
    };
    const onDown = (event: PointerEvent) => {
      const target = (event.target as Element).closest<SVGGElement>('[data-bubble]');
      if (!target) return;
      event.preventDefault();
      toSvg(event);
      pointer.active = true;
      const index = Number(target.dataset.bubble);
      drag = { index, dx: pointer.x - state[index].x, dy: pointer.y - state[index].y };
      try {
        svg.setPointerCapture(event.pointerId);
      } catch {
        // The pointer may already be gone (for example a very quick tap).
      }
      svg.style.cursor = 'grabbing';
    };
    const onUp = (event: PointerEvent) => {
      drag = null;
      svg.style.cursor = '';
      if (svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId);
      if (event.pointerType !== 'mouse') pointer.active = false;
    };

    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerleave', onLeave);
    svg.addEventListener('pointerdown', onDown);
    svg.addEventListener('pointerup', onUp);
    svg.addEventListener('pointercancel', onUp);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    intersection.observe(svg);

    return () => {
      cancelAnimationFrame(raf);
      intersection.disconnect();
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
      svg.removeEventListener('pointerdown', onDown);
      svg.removeEventListener('pointerup', onUp);
      svg.removeEventListener('pointercancel', onUp);
    };
  }, [bubbles, viewBox]);

  return (
    <figure>
      <svg
        ref={svgRef}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        className="mx-auto h-auto w-full max-w-[720px] select-none overflow-visible"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label={`Notes by topic: ${noteTopics.map((t) => `${t.topic}, ${t.count}`).join('; ')}.`}
      >
        {bubbles.map((bubble, index) => {
          const lead = index === 0;
          const countSize = Math.max(17, Math.min(46, bubble.r * 0.42));
          const labelSize = Math.max(11, Math.min(14, bubble.r * 0.17));
          const lines = splitLabel(bubble.topic, bubble.r, labelSize);
          const blockHeight = countSize * 0.72 + 8 + lines.length * labelSize * 1.2;
          const countY = bubble.y - blockHeight / 2 + countSize * 0.72;

          return (
            <motion.g
              key={bubble.topic}
              initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 170, damping: 15, delay: index * 0.08 }}
            >
              <g
                ref={(node) => {
                  nodeRefs.current[index] = node;
                }}
                data-bubble={index}
                className="group cursor-grab"
                style={{ touchAction: 'none' }}
              >
                <title>{`${bubble.count} notes on ${bubble.topic.toLowerCase()}`}</title>
                <circle
                  cx={bubble.x}
                  cy={bubble.y}
                  r={bubble.r}
                  strokeWidth={1.25}
                  className={
                    lead
                      ? 'fill-signal-soft stroke-signal/60 transition-colors duration-300 group-hover:stroke-signal'
                      : 'fill-surface-raised stroke-line-strong transition-colors duration-300 group-hover:fill-signal-soft group-hover:stroke-signal/60'
                  }
                />
                <text
                  x={bubble.x}
                  y={countY}
                  textAnchor="middle"
                  fontSize={countSize}
                  fontWeight={500}
                  className="pointer-events-none fill-fg font-mono"
                >
                  {bubble.count}
                </text>
                {lines.map((line, lineIndex) => (
                  <text
                    key={line}
                    x={bubble.x}
                    y={countY + 8 + labelSize * (1 + lineIndex * 1.2)}
                    textAnchor="middle"
                    fontSize={labelSize}
                    className={`pointer-events-none ${lead ? 'fill-signal-bright' : 'fill-fg-muted'}`}
                  >
                    {line.toLowerCase()}
                  </text>
                ))}
              </g>
            </motion.g>
          );
        })}
      </svg>
      <figcaption className="mt-5 text-center font-mono text-xs text-fg-faint">
        bubble size follows the note count
      </figcaption>
    </figure>
  );
};
