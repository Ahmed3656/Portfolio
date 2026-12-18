'use client';

import React from 'react';
import { motion } from 'framer-motion';

type Box = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  chips?: string[];
  steps: number[];
};

const columns = [
  { label: 'entry', x: 0 },
  { label: 'core', x: 226 },
  { label: 'data & ai', x: 472 },
  { label: 'infrastructure', x: 760 },
];

const boxes: Box[] = [
  { id: 'client', x: 0, y: 40, w: 190, h: 60, title: 'Client', sub: 'mobile · web · desktop', steps: [0] },
  { id: 'gateway', x: 0, y: 140, w: 190, h: 60, title: 'API gateway', sub: 'proxy · rate limit · SSL', steps: [1] },
  { id: 'postgres', x: 472, y: 40, w: 230, h: 60, title: 'PostgreSQL', sub: 'primary store · TypeORM', steps: [3, 4] },
  {
    id: 'queue',
    x: 472,
    y: 120,
    w: 230,
    h: 60,
    title: 'Redis · BullMQ',
    sub: 'queues · cache · sessions',
    steps: [3, 4],
  },
  {
    id: 'ai',
    x: 472,
    y: 200,
    w: 230,
    h: 96,
    title: 'Python AI services',
    sub: 'scalable workers',
    chips: ['Video', 'AI scoring'],
    steps: [4],
  },
  {
    id: 'recs',
    x: 472,
    y: 316,
    w: 230,
    h: 96,
    title: 'AI recommendation',
    sub: 'backend-connected',
    chips: ['Feed rank', 'Personalize'],
    steps: [5],
  },
  { id: 'cache', x: 760, y: 40, w: 240, h: 60, title: 'Redis cache', sub: 'sessions · hot data', steps: [3] },
  { id: 'cdn', x: 760, y: 120, w: 240, h: 60, title: 'Cloudflare CDN', sub: 'static assets · video', steps: [5] },
  { id: 'fcm', x: 760, y: 200, w: 240, h: 60, title: 'Firebase FCM', sub: 'push notifications', steps: [5] },
];

const core = { x: 226, y: 40, w: 210, h: 372, steps: [2] };
const modules = ['User management', 'Profiles & posts', 'Search', 'Messaging', 'Auth · JWT'];

/** Request/response calls. */
const syncEdges = [
  { d: 'M95 100 V132', steps: [1] },
  { d: 'M190 170 H218', steps: [2] },
  { d: 'M436 56 H464', steps: [3] },
  { d: 'M436 150 H464', steps: [3] },
  { d: 'M436 364 H464', steps: [5] },
  { d: 'M587 180 V192', steps: [4] },
  { d: 'M702 220 H730 V150 H752', steps: [5] },
];

/** Background work and write-backs. */
const asyncEdges = [
  { d: 'M472 252 H452', arrow: false, steps: [4] },
  { d: 'M472 396 H452 V78 H464', arrow: true, steps: [4, 5] },
  { d: 'M408 40 V28 H742 V62 H752', arrow: true, steps: [3] },
  { d: 'M702 276 H742 V230 H752', arrow: true, steps: [5] },
];

/** Where the request packet sits at each step of the journey. */
const packetStops = [
  { x: 95, y: 70 },
  { x: 95, y: 170 },
  { x: 331, y: 336 },
  { x: 587, y: 150 },
  { x: 587, y: 236 },
  { x: 880, y: 230 },
];

const mobileGroups = [
  {
    label: 'entry',
    items: [
      ['Client', 'mobile · web · desktop'],
      ['API gateway', 'proxy · rate limit · SSL'],
    ],
  },
  { label: 'core', items: [['Backend monolith', 'NestJS: users, profiles & posts, search, messaging, auth']] },
  {
    label: 'data & ai',
    items: [
      ['PostgreSQL', 'primary store · TypeORM'],
      ['Redis · BullMQ', 'queues · cache · sessions'],
      ['Python AI services', 'video analysis · AI scoring'],
      ['AI recommendation', 'feed ranking · personalization'],
    ],
  },
  {
    label: 'infrastructure',
    items: [
      ['Redis cache', 'sessions · hot data'],
      ['Cloudflare CDN', 'static assets · video'],
      ['Firebase FCM', 'push notifications'],
    ],
  },
];

const PANEL = '#111318';
const INK = '#ecedee';
const MUTED = '#9a9ca3';
const FAINT = '#757882';
const SIGNAL = '#4d7cff';
const BRIGHT = '#7a9cff';

type State = 'current' | 'visited' | 'idle' | 'static';

const stateOf = (steps: number[], active?: number): State => {
  if (active === undefined) return 'static';
  if (steps.includes(active)) return 'current';
  return Math.min(...steps) < active ? 'visited' : 'idle';
};

const opacity: Record<State, number> = { current: 1, visited: 0.7, idle: 0.25, static: 1 };
const fade = { transition: 'opacity 450ms ease, stroke 450ms ease' };

type ArchitectureDiagramProps = {
  /** Index of the step to highlight. Leave it out for a static diagram. */
  activeStep?: number;
};

export const ArchitectureDiagram = ({ activeStep }: ArchitectureDiagramProps) => {
  const coreState = stateOf(core.steps, activeStep);

  return (
    <figure>
      <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-fg-faint">
        <span>nxtpro · system architecture</span>
        <span>slow work never blocks a request</span>
      </figcaption>

      <svg
        viewBox="0 0 1000 480"
        className="hidden h-auto w-full md:block"
        role="img"
        aria-label="NxtPro architecture. Clients on mobile, web and desktop call an API gateway, which routes to a NestJS backend monolith with user management, profiles and posts, search, messaging and JWT auth modules. The monolith uses PostgreSQL as its primary store and Redis with BullMQ for queues, cache and sessions. Queued jobs go to Python AI services for video analysis and scoring, and an AI recommendation service ranks and personalises the feed; both write results back to PostgreSQL. The monolith also writes hot data to a Redis cache. Cloudflare serves static assets and video, Firebase Cloud Messaging sends push notifications, and Kubernetes orchestrates every service."
      >
        <defs>
          <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="rgba(236,237,238,0.55)" />
          </marker>
          <marker
            id="arch-arrow-signal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 z" fill={SIGNAL} />
          </marker>
        </defs>

        {columns.map((column) => (
          <text key={column.label} x={column.x} y={14} className="font-mono" fontSize="11" fill={FAINT}>
            {column.label}
          </text>
        ))}

        {asyncEdges.map((edge) => {
          const state = stateOf(edge.steps, activeStep);
          return (
            <path
              key={edge.d}
              d={edge.d}
              fill="none"
              stroke={SIGNAL}
              strokeWidth={state === 'current' ? 2 : 1.25}
              className="flow-dash"
              strokeDasharray="4 6"
              markerEnd={edge.arrow ? 'url(#arch-arrow-signal)' : undefined}
              style={{ ...fade, opacity: opacity[state] }}
            />
          );
        })}

        {syncEdges.map((edge) => {
          const state = stateOf(edge.steps, activeStep);
          return (
            <g key={edge.d} style={{ ...fade, opacity: opacity[state] }}>
              <path d={edge.d} fill="none" stroke={PANEL} strokeWidth="7" />
              <path
                d={edge.d}
                fill="none"
                stroke={state === 'current' ? INK : 'rgba(236,237,238,0.45)'}
                strokeWidth={state === 'current' ? 1.75 : 1.25}
                markerEnd="url(#arch-arrow)"
                style={fade}
              />
            </g>
          );
        })}

        <g style={{ ...fade, opacity: opacity[coreState] }}>
          <rect
            x={core.x + 0.5}
            y={core.y + 0.5}
            width={core.w - 1}
            height={core.h - 1}
            rx="16"
            fill="rgba(77,124,255,0.05)"
            stroke={coreState === 'current' ? SIGNAL : 'rgba(77,124,255,0.45)'}
            style={fade}
          />
          <text x={core.x + 16} y={core.y + 28} fontSize="15.5" fontWeight="600" fill={INK}>
            Backend monolith
          </text>
          <text x={core.x + 16} y={core.y + 47} className="font-mono" fontSize="11" fill={MUTED}>
            NestJS · REST APIs
          </text>
          {modules.map((module, index) => {
            const lit = coreState === 'current' && module.startsWith('Auth');
            return (
              <g key={module}>
                <rect
                  x={core.x + 16.5}
                  y={core.y + 68.5 + index * 52}
                  width={core.w - 33}
                  height="39"
                  rx="10"
                  fill={lit ? 'rgba(77,124,255,0.16)' : '#0b0c0f'}
                  stroke={lit ? SIGNAL : 'rgba(236,237,238,0.12)'}
                  style={fade}
                />
                <text x={core.x + 32} y={core.y + 93 + index * 52} fontSize="13" fill={INK}>
                  {module}
                </text>
              </g>
            );
          })}
          <text x={core.x + 16} y={core.y + 356} className="font-mono" fontSize="11" fill={FAINT}>
            modular · one deployable
          </text>
        </g>

        {boxes.map((box) => {
          const state = stateOf(box.steps, activeStep);
          return (
            <g key={box.id} style={{ ...fade, opacity: opacity[state] }}>
              <rect
                x={box.x + 0.5}
                y={box.y + 0.5}
                width={box.w - 1}
                height={box.h - 1}
                rx="12"
                fill="#171a21"
                stroke={state === 'current' ? SIGNAL : 'rgba(236,237,238,0.14)'}
                style={fade}
              />
              <text x={box.x + 16} y={box.y + 26} fontSize="14.5" fontWeight="600" fill={INK}>
                {box.title}
              </text>
              <text x={box.x + 16} y={box.y + 45} className="font-mono" fontSize="11" fill={MUTED}>
                {box.sub}
              </text>
              {box.chips?.map((chip, index) => {
                const chipWidth = (box.w - 40) / 2;
                const chipX = box.x + 16 + index * (chipWidth + 8);
                return (
                  <g key={chip}>
                    <rect
                      x={chipX + 0.5}
                      y={box.y + 58.5}
                      width={chipWidth - 1}
                      height="23"
                      rx="6"
                      fill="rgba(77,124,255,0.1)"
                      stroke="rgba(77,124,255,0.3)"
                    />
                    <text
                      x={chipX + chipWidth / 2}
                      y={box.y + 74}
                      textAnchor="middle"
                      className="font-mono"
                      fontSize="10.5"
                      fill={BRIGHT}
                    >
                      {chip}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        <g>
          <text x={760} y={312} className="font-mono" fontSize="11" fill={FAINT}>
            legend
          </text>
          <path d="M760 336 H796" stroke="rgba(236,237,238,0.45)" strokeWidth="1.25" markerEnd="url(#arch-arrow)" />
          <text x={810} y={340} className="font-mono" fontSize="11" fill={MUTED}>
            sync request
          </text>
          <path
            d="M760 362 H796"
            stroke={SIGNAL}
            strokeWidth="1.25"
            strokeDasharray="4 6"
            className="flow-dash"
            markerEnd="url(#arch-arrow-signal)"
          />
          <text x={810} y={366} className="font-mono" fontSize="11" fill={MUTED}>
            async · write-back
          </text>
        </g>

        <rect
          x="0.5"
          y="436.5"
          width="999"
          height="40"
          rx="10"
          fill="none"
          stroke="rgba(236,237,238,0.2)"
          strokeDasharray="5 5"
        />
        <text x="500" y="461" textAnchor="middle" className="font-mono" fontSize="11" fill={MUTED}>
          kubernetes · orchestrates every service
        </text>

        {activeStep !== undefined && packetStops[activeStep] && (
          <motion.g
            initial={false}
            animate={packetStops[activeStep]}
            transition={{ type: 'spring', stiffness: 110, damping: 17 }}
          >
            <rect x={-11} y={-11} width={22} height={22} rx={3} fill="none" stroke={SIGNAL} strokeOpacity={0.55} />
            <rect x={-5} y={-5} width={10} height={10} rx={1.5} fill={SIGNAL} />
          </motion.g>
        )}
      </svg>

      <div className="space-y-6 md:hidden">
        {mobileGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 font-mono text-xs text-signal">{group.label}</p>
            <ul className="space-y-2">
              {group.items.map(([title, sub]) => (
                <li key={title} className="rounded-xl border border-line bg-surface-raised px-4 py-3">
                  <p className="text-sm font-semibold text-fg">{title}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-fg-muted">{sub}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="rounded-xl border border-dashed border-line-strong px-4 py-3 text-center font-mono text-[11px] text-fg-muted">
          kubernetes · orchestrates every service
        </p>
      </div>
    </figure>
  );
};
