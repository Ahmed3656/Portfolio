'use client';

import React, { useEffect, useRef, useState } from 'react';
import { IconArrowBarToDown, IconBolt } from '@tabler/icons-react';

import { PixelDatabaseIcon } from '@/components/pixel';
import { skillGroups } from '@/constants';
import { clx } from '@/utils';

import type MatterJS from 'matter-js';

type Block = { kind: 'label'; text: string } | { kind: 'db' };

const labels = skillGroups.flatMap((group, index) => group.skills.slice(0, index === 0 ? 8 : 2));
const blocks: Block[] = [
  ...labels.slice(0, 4).map((text) => ({ kind: 'label' as const, text })),
  { kind: 'db' },
  ...labels.slice(4).map((text) => ({ kind: 'label' as const, text })),
  { kind: 'db' },
];
const highlighted = new Set(['NestJS', 'PostgreSQL', 'Redis']);

const STEP = 1000 / 60;
const WALL = 400;

const blockClass = (block: Block, positioned: boolean) =>
  clx(
    'select-none',
    positioned && 'absolute left-0 top-0 -translate-y-[400%] cursor-grab touch-none will-change-transform',
    block.kind === 'db'
      ? 'h-[68px] w-[60px] rounded-xl border border-signal/40 bg-canvas p-1.5'
      : clx(
          'whitespace-nowrap rounded-[10px] border px-4 py-2 font-mono text-sm',
          highlighted.has(block.text)
            ? 'border-transparent bg-signal-fill text-white'
            : 'border-line-strong bg-surface-raised text-fg',
        ),
  );

const BlockContent = ({ block }: { block: Block }) =>
  block.kind === 'db' ? <PixelDatabaseIcon className="h-full w-full" /> : <>{block.text}</>;

/** The footer toy: my stack as physical blocks you can grab, throw and stack. Physics by matter-js. */
export const Playground = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const actions = useRef<{ shake: () => void; drop: () => void } | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true);
      return;
    }

    let disposed = false;
    let teardown = () => {};

    const setup = async () => {
      const mod = await import('matter-js');
      const M = ((mod as { default?: typeof MatterJS }).default ?? mod) as typeof MatterJS;
      if (disposed) return;
      const { Bodies, Body, Composite, Constraint, Engine } = M;

      const engine = Engine.create();
      let width = box.clientWidth;
      let height = box.clientHeight;
      const wall = { isStatic: true, friction: 0.5, restitution: 0.2 };
      const ground = Bodies.rectangle(width / 2, height + WALL / 2, 6000, WALL, wall);
      const left = Bodies.rectangle(-WALL / 2, 0, WALL, height * 6, wall);
      const right = Bodies.rectangle(width + WALL / 2, 0, WALL, height * 6, wall);
      Composite.add(engine.world, [ground, left, right]);

      const els = itemRefs.current.filter((el): el is HTMLDivElement => el !== null);
      const sizes = els.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));

      const spawn = (body: MatterJS.Body, index: number) => {
        Body.setPosition(body, { x: 40 + Math.random() * Math.max(1, width - 80), y: -80 - index * 45 });
        Body.setVelocity(body, { x: 0, y: 0 });
        Body.setAngle(body, (Math.random() - 0.5) * 0.8);
        Body.setAngularVelocity(body, 0);
      };

      const bodies = sizes.map(({ w, h }, index) => {
        const body = Bodies.rectangle(0, 0, w, h, {
          chamfer: { radius: Math.min(h / 2, 10) },
          restitution: 0.3,
          friction: 0.35,
          frictionAir: 0.015,
          density: 0.0015,
        });
        spawn(body, index);
        return body;
      });
      Composite.add(engine.world, bodies);

      const render = () => {
        bodies.forEach((body, index) => {
          const { w, h } = sizes[index];
          els[index].style.transform =
            `translate3d(${body.position.x - w / 2}px, ${body.position.y - h / 2}px, 0) rotate(${body.angle}rad)`;
        });
      };

      let raf = 0;
      let visible = false;
      let last = 0;
      let backlog = 0;
      const tick = (now: number) => {
        raf = 0;
        if (!visible) return;
        backlog = Math.min(backlog + (now - last), STEP * 3);
        last = now;
        while (backlog >= STEP) {
          Engine.update(engine, STEP);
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

      let drag: MatterJS.Constraint | null = null;
      let dragEl: HTMLElement | null = null;
      const toLocal = (event: PointerEvent) => {
        const rect = box.getBoundingClientRect();
        return {
          x: Math.min(width + 20, Math.max(-20, event.clientX - rect.left)),
          y: Math.max(-height, event.clientY - rect.top),
        };
      };
      const onDown = (event: PointerEvent) => {
        const el = event.currentTarget as HTMLElement;
        const body = bodies[Number(el.dataset.index)];
        if (!body) return;
        event.preventDefault();
        const point = toLocal(event);
        drag = Constraint.create({
          pointA: point,
          bodyB: body,
          pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
          stiffness: 0.2,
          damping: 0.1,
          length: 0,
        });
        Composite.add(engine.world, drag);
        el.setPointerCapture(event.pointerId);
        el.classList.add('cursor-grabbing');
        dragEl = el;
        wake();
      };
      const onMove = (event: PointerEvent) => {
        if (drag) drag.pointA = toLocal(event);
      };
      const onUp = () => {
        if (drag) Composite.remove(engine.world, drag);
        drag = null;
        dragEl?.classList.remove('cursor-grabbing');
        dragEl = null;
      };
      els.forEach((el) => {
        el.addEventListener('pointerdown', onDown);
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
        el.addEventListener('pointercancel', onUp);
      });

      const resizeObserver = new ResizeObserver(() => {
        width = box.clientWidth;
        height = box.clientHeight;
        Body.setPosition(ground, { x: width / 2, y: height + WALL / 2 });
        Body.setPosition(right, { x: width + WALL / 2, y: 0 });
        bodies.forEach((body) => {
          if (body.position.x > width - 10) Body.setPosition(body, { x: width - 40, y: body.position.y });
        });
        wake();
      });
      resizeObserver.observe(box);

      const intersection = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          wake();
        },
        { threshold: 0.15 },
      );
      intersection.observe(box);

      actions.current = {
        shake: () => {
          bodies.forEach((body) => {
            Body.setVelocity(body, { x: (Math.random() - 0.5) * 16, y: -6 - Math.random() * 12 });
            Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.4);
          });
          wake();
        },
        drop: () => {
          bodies.forEach(spawn);
          wake();
        },
      };

      render();

      teardown = () => {
        cancelAnimationFrame(raf);
        intersection.disconnect();
        resizeObserver.disconnect();
        els.forEach((el) => {
          el.removeEventListener('pointerdown', onDown);
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          el.removeEventListener('pointercancel', onUp);
        });
        Composite.clear(engine.world, false);
        Engine.clear(engine);
        actions.current = null;
      };
    };

    setup();
    return () => {
      disposed = true;
      teardown();
    };
  }, []);

  const buttonClass =
    'inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-mono text-xs text-fg-muted transition-colors hover:border-signal/60 hover:text-fg';

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-fg-muted">
            <span className="text-signal">~</span> before you go
          </p>
          <p className="display mt-3 text-[clamp(1.4rem,2.6vw,2rem)] text-fg">Play with the stack.</p>
        </div>
        {!reduced && (
          <div className="flex gap-2">
            <button type="button" className={buttonClass} onClick={() => actions.current?.shake()}>
              <IconBolt size={14} aria-hidden /> Shake
            </button>
            <button type="button" className={buttonClass} onClick={() => actions.current?.drop()}>
              <IconArrowBarToDown size={14} aria-hidden /> Drop again
            </button>
          </div>
        )}
      </div>

      <div
        ref={boxRef}
        aria-hidden
        className="relative h-[360px] overflow-hidden rounded-3xl border border-line bg-surface md:h-[420px]"
      >
        <div className="bg-blueprint pointer-events-none absolute inset-0" />
        {reduced ? (
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-center gap-2 p-5">
            {blocks.map((block, index) => (
              <div key={index} className={blockClass(block, false)}>
                <BlockContent block={block} />
              </div>
            ))}
          </div>
        ) : (
          blocks.map((block, index) => (
            <div
              key={index}
              data-index={index}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={blockClass(block, true)}
            >
              <BlockContent block={block} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};
