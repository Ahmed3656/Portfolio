'use client';

import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

import { Accent } from '@/components/ui/Accent';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { skillGroups } from '@/constants';

const steps = [
  {
    title: 'Understand',
    body: 'What does the business actually need, what will the load look like, and what must never break?',
    example: 'NxtPro: uploads have to feel instant, but video analysis can take minutes',
  },
  {
    title: 'Design',
    body: 'Sketch the system before any code: the data model, the boundaries, and where the slow work goes.',
    example: 'one modular NestJS monolith, with the AI work split into its own services',
  },
  {
    title: 'Choose',
    body: 'Pick the tools that fit those constraints, not the ones I happen to be most comfortable with.',
    example: 'BullMQ on Redis, so video analysis never blocks a request',
  },
  {
    title: 'Measure',
    body: 'Check every assumption with real numbers before calling the work done.',
    example: 'partitioning, but only after pgbench showed where it pays off',
  },
];

const studying = ['Raft consensus', 'Consistency models', 'Logical clocks'];

export const Toolbox = () => {
  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 0.85', 'end 0.55'] });

  return (
    <section id="toolbox" className="border-t border-line py-24 md:py-36">
      <Container>
        <SectionHeading
          index="05"
          label="how i pick tools"
          title={
            <>
              The problem picks <Accent>the tools</Accent>.
            </>
          }
          description="Before I write any code, I work out what the business needs and design the system around it. The stack comes last, and being comfortable with something isn't a reason to choose it."
        />

        <div className="relative">
          <div className="absolute inset-x-0 top-[22px] hidden h-px bg-line lg:block" aria-hidden>
            <motion.div className="h-px origin-left bg-signal" style={{ scaleX: scrollYProgress }} />
          </div>
          <ol ref={stepsRef} className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.08} className="flex h-full flex-col">
                  <span className="relative grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-canvas font-mono text-sm text-signal">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="mt-5 flex flex-1 flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-signal/40">
                    <h3 className="display text-xl text-fg">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{step.body}</p>
                    <p className="mt-auto border-t border-line pt-4 font-mono text-xs leading-relaxed text-fg-faint">
                      <span className="text-signal">e.g.</span> {step.example}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-20 md:mt-24">
          <p className="font-mono text-xs text-fg-muted">
            <span className="text-signal">~</span> the kit, for when it fits
          </p>
          <dl className="mt-6 border-t border-line">
            {skillGroups.map((group) => (
              <div
                key={group.name}
                className="grid gap-3 border-b border-line py-5 md:grid-cols-[220px_1fr] md:items-center md:gap-8"
              >
                <dt className="font-mono text-xs text-fg-muted">{group.name.toLowerCase()}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[13px] text-fg"
                    >
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
            <div className="grid gap-3 border-b border-line py-5 md:grid-cols-[220px_1fr] md:items-center md:gap-8">
              <dt className="font-mono text-xs text-fg-muted">currently studying</dt>
              <dd className="flex flex-wrap items-center gap-2">
                {studying.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-dashed border-signal/40 px-2.5 py-1 font-mono text-[13px] text-signal-bright"
                  >
                    {topic}
                  </span>
                ))}
                <span className="ml-1 font-mono text-xs text-fg-faint">the basics, so far</span>
              </dd>
            </div>
          </dl>
        </Reveal>
      </Container>
    </section>
  );
};
