'use client';

import React, { useRef, useState } from 'react';
import { IconArrowLeft, IconArrowRight, IconRotateClockwise } from '@tabler/icons-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';

import { clx } from '@/utils';

import { ArchitectureDiagram } from './ArchitectureDiagram';

const steps = [
  {
    node: 'client',
    title: 'Someone uploads a video',
    body: 'From the mobile, web or desktop app. Every call goes through one public entry point.',
  },
  {
    node: 'api gateway',
    title: 'The gateway screens it',
    body: 'TLS ends here, rate limits apply, and the request is proxied inward.',
  },
  {
    node: 'backend monolith',
    title: 'NestJS checks and routes it',
    body: 'JWT auth runs first, then the right module takes over. One deployable, split into clear modules.',
  },
  {
    node: 'postgresql · redis · bullmq',
    title: 'Save, queue, respond',
    body: 'The record is written to PostgreSQL, hot data is cached in Redis, the heavy work goes onto a BullMQ queue, and the user gets an answer straight away.',
  },
  {
    node: 'python ai services',
    title: 'Workers do the slow part',
    body: 'Python workers pull the job off the BullMQ queue, analyse and score the video, then write the results back to PostgreSQL.',
  },
  {
    node: 'delivery',
    title: 'Results reach people',
    body: 'Cloudflare serves the video, Firebase sends a push notification, and the recommendation service ranks feeds.',
  },
];

const pad = (value: number) => String(value).padStart(2, '0');

const Intro = () => (
  <>
    <p className="font-mono text-xs text-fg-muted">
      <span className="text-signal">nxtpro</span>
      <span className="mx-2 text-fg-faint">/</span>
      how a request moves
    </p>
    <h3 className="display mt-5 text-[clamp(1.5rem,2.4vw,2.1rem)] text-fg">Follow one upload through the system.</h3>
  </>
);

type Chip = [label: string, steps: number[]];

/** The phone version of the architecture: one row per stop, with the parts that light up at each step. */
const rail: { label: string; chips: Chip[] }[] = [
  {
    label: 'client',
    chips: [
      ['mobile', [0]],
      ['web', [0]],
      ['desktop', [0]],
    ],
  },
  {
    label: 'api gateway',
    chips: [
      ['tls', [1]],
      ['rate limits', [1]],
      ['proxy', [1]],
    ],
  },
  {
    label: 'nestjs monolith',
    chips: [
      ['jwt auth', [2]],
      ['modules', [2]],
    ],
  },
  {
    label: 'data',
    chips: [
      ['postgresql', [3, 4]],
      ['redis', [3]],
      ['bullmq', [3, 4]],
    ],
  },
  {
    label: 'python ai services',
    chips: [
      ['analyse', [4]],
      ['score', [4]],
      ['write back', [4]],
    ],
  },
  {
    label: 'delivery',
    chips: [
      ['cloudflare', [5]],
      ['firebase', [5]],
      ['recommendations', [5]],
    ],
  },
];

const chipState = (chipSteps: number[], active: number) => {
  if (chipSteps.includes(active)) return 'current';
  return Math.min(...chipSteps) < active ? 'visited' : 'idle';
};

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 28 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -28 }),
};

/** Below the large breakpoint the journey is stepped by hand: buttons, the dots, a tap on a stop, or a swipe. */
const TapThrough = () => {
  const [[active, direction], setStep] = useState<[number, number]>([0, 1]);
  const last = active === steps.length - 1;
  const step = steps[active];

  const go = (next: number) => {
    if (next < 0 || next === active) return;
    setStep([next >= steps.length ? 0 : next, next > active ? 1 : -1]);
  };

  return (
    <div className="mt-8 rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <div className="hidden md:block">
        <ArchitectureDiagram activeStep={active} />
      </div>

      <ol className="md:hidden">
        {rail.map((row, index) => {
          const current = index === active;
          const reached = index <= active;
          return (
            <li key={row.label} className="relative">
              {index < rail.length - 1 && (
                <span aria-hidden className="absolute left-[11.5px] top-[22px] h-full w-px bg-line">
                  <span
                    className={clx(
                      'block h-full w-px origin-top bg-signal transition-transform duration-500',
                      index < active ? 'scale-y-100' : 'scale-y-0',
                    )}
                  />
                </span>
              )}
              <button
                type="button"
                onClick={() => go(index)}
                aria-current={current ? 'step' : undefined}
                className="relative flex w-full items-start gap-4 py-2.5 text-left"
              >
                <span className="relative grid h-6 w-6 shrink-0 place-items-center">
                  <span
                    className={clx(
                      'h-2 w-2 rounded-full transition-colors duration-300',
                      reached ? 'bg-signal' : 'bg-line-strong',
                    )}
                  />
                  {current && (
                    <motion.span
                      layoutId="journey-packet"
                      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                      className="absolute inset-0 grid place-items-center rounded-[5px] border border-signal/60 bg-surface"
                    >
                      <span className="h-2.5 w-2.5 rounded-[2px] bg-signal" />
                    </motion.span>
                  )}
                </span>
                <span className="min-w-0 pt-0.5">
                  <span
                    className={clx(
                      'block font-mono text-xs transition-colors duration-300',
                      current ? 'text-signal' : reached ? 'text-fg-muted' : 'text-fg-faint',
                    )}
                  >
                    {row.label}
                  </span>
                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                    {row.chips.map(([label, chipSteps]) => {
                      const state = chipState(chipSteps, active);
                      return (
                        <span
                          key={label}
                          className={clx(
                            'rounded-md border px-2 py-0.5 font-mono text-[10.5px] transition-all duration-300',
                            state === 'current' && 'border-signal/60 bg-signal-soft text-signal-bright',
                            state === 'visited' && 'border-line-strong text-fg-muted',
                            state === 'idle' && 'border-line text-fg-faint opacity-60',
                          )}
                        >
                          {label}
                        </span>
                      );
                    })}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 overflow-hidden border-t border-line pt-5">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -48 || info.velocity.x < -450) go(active + 1);
            else if (info.offset.x > 48 || info.velocity.x > 450) go(active - 1);
          }}
          className="min-h-[136px] cursor-grab active:cursor-grabbing"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <p className="font-mono text-xs text-fg-faint">
                <span className="text-signal">{pad(active + 1)}</span> / {pad(steps.length)}
                <span className="mx-2">·</span>
                {step.node}
              </p>
              <p className="mt-2 font-medium text-fg">{step.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{step.body}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous step"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition-colors hover:text-fg disabled:opacity-30"
        >
          <IconArrowLeft size={16} aria-hidden />
        </button>
        <div className="flex items-center">
          {steps.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => go(index)}
              aria-label={`Step ${index + 1}: ${item.title}`}
              className="grid h-8 place-items-center px-1"
            >
              <span
                className={clx(
                  'block h-1.5 rounded-full transition-all duration-300',
                  index === active ? 'w-5 bg-signal' : index < active ? 'w-1.5 bg-signal/50' : 'w-1.5 bg-line-strong',
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-signal-fill px-4 font-mono text-xs text-white transition-transform active:scale-95"
        >
          {last ? (
            <>
              <IconRotateClockwise size={14} aria-hidden /> again
            </>
          ) : (
            <>
              next <IconArrowRight size={14} aria-hidden />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

/** Pins NxtPro's architecture on screen and walks one request through it as the page scrolls (large screens). */
export const Journey = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length))));
  });

  return (
    <div>
      <div ref={trackRef} className="relative hidden lg:block" style={{ height: `${steps.length * 55 + 45}vh` }}>
        <div className="sticky top-0 flex h-screen items-center py-16">
          <div className="grid w-full grid-cols-[minmax(0,330px)_minmax(0,1fr)] items-center gap-12">
            <div>
              <Intro />
              <div className="mt-8 h-px w-full bg-line">
                <motion.div className="h-px origin-left bg-signal" style={{ scaleX: scrollYProgress }} />
              </div>
              <ol className="mt-5 space-y-1">
                {steps.map((step, index) => {
                  const current = index === active;
                  return (
                    <li
                      key={step.title}
                      aria-current={current ? 'step' : undefined}
                      className={clx('rounded-xl px-4 py-3 transition-colors duration-300', current && 'bg-surface')}
                    >
                      <p className={clx('flex gap-3 font-mono text-xs', current ? 'text-signal' : 'text-fg-faint')}>
                        <span>{pad(index + 1)}</span>
                        <span>{step.node}</span>
                      </p>
                      <p
                        className={clx(
                          'mt-1 font-medium transition-colors duration-300',
                          current ? 'text-fg' : 'text-fg-faint',
                        )}
                      >
                        {step.title}
                      </p>
                      <div
                        className={clx(
                          'grid transition-[grid-template-rows] duration-500',
                          current ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                      >
                        <p className="overflow-hidden text-sm leading-relaxed text-fg-muted">
                          <span className="block pt-2">{step.body}</span>
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-8">
              <ArchitectureDiagram activeStep={active} />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <Intro />
        <TapThrough />
      </div>
    </div>
  );
};
