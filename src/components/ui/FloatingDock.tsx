'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

import { clx } from '@/utils';

import type { MotionValue } from 'framer-motion';

export type DockItem = {
  title: string;
  icon: React.ReactNode;
  href: string;
};

const spring = { mass: 0.1, stiffness: 150, damping: 12 };

/** macOS-style dock: icons grow as the pointer gets closer and show a label on hover or focus. */
export const FloatingDock = ({ items, className }: { items: DockItem[]; className?: string }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(event) => mouseX.set(event.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={clx(
        'mx-auto flex h-16 items-end gap-3 rounded-2xl border border-line bg-surface/85 px-3.5 pb-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md',
        className,
      )}
    >
      {items.map((item) => (
        <DockIcon key={item.title} mouseX={mouseX} {...item} />
      ))}
    </motion.div>
  );
};

const DockIcon = ({ mouseX, title, icon, href }: DockItem & { mouseX: MotionValue<number> }) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return value - bounds.x - bounds.width / 2;
  });

  const width = useSpring(useTransform(distance, [-150, 0, 150], [40, 80, 40]), spring);
  const height = useSpring(useTransform(distance, [-150, 0, 150], [40, 80, 40]), spring);
  const iconWidth = useSpring(useTransform(distance, [-150, 0, 150], [20, 40, 20]), spring);
  const iconHeight = useSpring(useTransform(distance, [-150, 0, 150], [20, 40, 20]), spring);

  const [hovered, setHovered] = useState(false);
  const external = href.startsWith('http') || href.startsWith('mailto:');

  return (
    <a
      href={href}
      aria-label={title}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="rounded-full"
    >
      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={clx(
          'relative flex aspect-square items-center justify-center rounded-full border transition-colors duration-200',
          hovered
            ? 'border-signal/60 bg-signal-soft text-signal'
            : 'border-line-strong bg-surface-raised text-fg-muted',
        )}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 2, x: '-50%' }}
              className="pointer-events-none absolute -bottom-10 left-1/2 w-fit whitespace-pre rounded-md border border-line bg-surface-raised px-2 py-0.5 font-mono text-[11px] text-fg"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div style={{ width: iconWidth, height: iconHeight }} className="flex items-center justify-center">
          {icon}
        </motion.div>
      </motion.div>
    </a>
  );
};
