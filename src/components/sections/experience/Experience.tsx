'use client';

import React, { useState } from 'react';
import { IconPlus } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';

import { Accent } from '@/components/ui/Accent';
import { Container } from '@/components/ui/Container';
import { ease, Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { experiences } from '@/constants';
import { clx } from '@/utils';

import type { ExperienceItem } from '@/types';

type RowProps = { item: ExperienceItem; index: number; defaultOpen: boolean };

const ExperienceRow = ({ item, index, defaultOpen }: RowProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `experience-${item.id}`;

  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-5 py-8 text-left md:grid-cols-[56px_1fr_auto_auto] md:items-center md:gap-x-8 md:py-10"
      >
        <span className="hidden font-mono text-xs text-signal md:block">{String(index + 1).padStart(2, '0')}</span>

        <span className="block min-w-0">
          <span className="flex flex-wrap items-center gap-3">
            <span className="display text-[clamp(1.7rem,3.3vw,2.75rem)] text-fg transition-colors duration-300 group-hover:text-signal-bright">
              {item.company}
            </span>
            {item.current && <Tag tone="signal">Now</Tag>}
          </span>
          <span className="mt-2 block text-lg text-fg-muted md:text-xl">{item.title}</span>
          <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint md:hidden">
            {item.start} — {item.end} · {item.location}
          </span>
        </span>

        <span className="hidden text-right font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-fg-faint tabular md:block">
          {item.start} — {item.end}
          <br />
          {item.location}
        </span>

        <span
          className="mt-1 grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-muted transition-colors group-hover:border-signal group-hover:text-signal md:mt-0"
          aria-hidden
        >
          <IconPlus size={16} className={clx('transition-transform duration-300', open && 'rotate-45')} />
        </span>
        <span className="sr-only">{open ? 'Hide details' : 'Show details'}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden"
          >
            <div className="grid pb-10 md:grid-cols-[56px_1fr] md:gap-x-8">
              <span className="hidden md:block" aria-hidden />
              <div className="max-w-3xl">
                {item.team && (
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">{item.team}</p>
                )}
                <p className="text-pretty text-base leading-relaxed text-fg">{item.summary}</p>
                <ul className="mt-5 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3.5 text-[15px] leading-relaxed text-fg-muted">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-signal" aria-hidden />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-fg-muted">
                  <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">Stack</span>
                  {item.stack.join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export const Experience = () => (
  <section id="experience" className="py-24 md:py-36">
    <Container>
      <SectionHeading
        index="02"
        label="experience"
        title={
          <>
            Where I&apos;ve <Accent>built</Accent>, shipped and taught.
          </>
        }
        description="A production backend I designed from scratch, internships across very different stacks, and now teaching."
      />
      <Reveal>
        <ol className="border-t border-line">
          {experiences.map((item, index) => (
            <ExperienceRow key={item.id} item={item} index={index} defaultOpen={item.id === 'blooms'} />
          ))}
        </ol>
      </Reveal>
    </Container>
  </section>
);
