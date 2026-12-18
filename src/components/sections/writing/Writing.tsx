'use client';

import React from 'react';
import { motion } from 'framer-motion';

import { Accent } from '@/components/ui/Accent';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { ease, Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { benchmark, featuredNotes, noteCount, site } from '@/constants';
import { clx } from '@/utils';

import { NotesBubbles } from './NotesBubbles';

const format = (value: number) => value.toLocaleString('en-US');
const perSecond = (count: number, seconds: number) =>
  (count / seconds).toLocaleString('en-US', { maximumFractionDigits: count / seconds < 10 ? 2 : 0 });

type BarProps = {
  label: string;
  value: string;
  ratio: number;
  tone: 'muted' | 'signal' | 'danger';
  delay?: number;
};

const Bar = ({ label, value, ratio, tone, delay = 0 }: BarProps) => (
  <div>
    <div className="mb-1.5 flex items-baseline justify-between gap-3 text-xs">
      <span className="text-fg-muted">{label}</span>
      <span
        className={clx(
          'font-mono tabular',
          tone === 'signal' && 'text-signal-bright',
          tone === 'danger' && 'text-ember',
          tone === 'muted' && 'text-fg',
        )}
      >
        {value}
      </span>
    </div>
    <div className="h-2.5 rounded-full bg-white/[0.05]">
      <motion.div
        className={clx(
          'h-full rounded-full',
          tone === 'signal' && 'bg-signal',
          tone === 'danger' && 'bg-ember',
          tone === 'muted' && 'bg-fg-faint/70',
        )}
        style={{ width: `max(${ratio * 100}%, 3px)`, originX: 0 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease }}
      />
    </div>
  </div>
);

const BenchmarkCard = () => {
  const { reads, latency, writes } = benchmark;
  const fewer = Math.round(writes.normal / writes.partitioned / 1000) * 1000;

  return (
    <Reveal>
      <article className="overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:p-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">Benchmark · PostgreSQL</p>
              <Tag tone="signal">{benchmark.status}</Tag>
            </div>
            <h3 className="display mt-5 text-[clamp(1.9rem,3.4vw,2.9rem)] text-fg">{benchmark.title}</h3>
            <p className="mt-3 font-mono text-sm text-fg-muted">{benchmark.subtitle}</p>
            <p className="mt-6 text-pretty text-[15px] leading-relaxed text-fg-muted">
              I partitioned a 50-million-row orders table by week, so that recent, frequently read rows lived in one
              small, hot partition. Then I load-tested it with pgbench against the same table with a regular B-tree
              index, on reads and on writes.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {benchmark.setup.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
            <blockquote className="mt-8 border-l-2 border-signal pl-4 text-pretty text-[15px] leading-relaxed text-fg">
              {benchmark.takeaway}
            </blockquote>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6">
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <p className="text-sm font-medium text-fg">Reads on recent data</p>
                <p className="font-mono text-sm text-signal-bright">{reads.delta} TPS</p>
              </div>
              <div className="space-y-4">
                <Bar
                  label="normal table"
                  value={`${format(reads.normal)} TPS`}
                  ratio={reads.normal / reads.partitioned}
                  tone="muted"
                />
                <Bar
                  label="weekly partitions"
                  value={`${format(reads.partitioned)} TPS`}
                  ratio={1}
                  tone="signal"
                  delay={0.15}
                />
              </div>
              <p className="mt-5 border-t border-line pt-4 font-mono text-xs text-fg-muted">
                avg latency {latency.normal} → <span className="text-fg">{latency.partitioned}</span>{' '}
                <span className="text-signal-bright">({latency.delta})</span>
              </p>
            </div>

            <div className="rounded-2xl border border-ember/25 bg-ember-soft p-5 sm:p-6">
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <p className="text-sm font-medium text-fg">Updates that change the partition key</p>
                <p className="whitespace-nowrap font-mono text-sm text-ember">~{format(fewer)}× fewer</p>
              </div>
              <div className="space-y-4">
                <Bar
                  label="normal table"
                  value={`${perSecond(writes.normal, writes.durationSeconds)} TPS`}
                  ratio={1}
                  tone="muted"
                />
                <Bar
                  label="weekly partitions"
                  value={`${perSecond(writes.partitioned, writes.durationSeconds)} TPS`}
                  ratio={writes.partitioned / writes.normal}
                  tone="danger"
                  delay={0.15}
                />
              </div>
              <p className="mt-5 border-t border-ember/20 pt-4 text-xs leading-relaxed text-fg-muted">
                Over a 2-minute pgbench run that&apos;s {format(writes.normal)} updates against{' '}
                {format(writes.partitioned)}. Each one is really a delete from one partition and an insert into another.
              </p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

const NotesCard = () => (
  <Reveal>
    <article className="grid gap-10 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-12">
      <div>
        <p className="font-mono text-xs text-fg-faint">open notes</p>
        <h3 className="display mt-5 text-[clamp(1.9rem,3.4vw,2.9rem)] text-fg">
          <span className="text-signal">{noteCount}</span> engineering notes, <Accent>in public</Accent>.
        </h3>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-fg-muted">
          Everything I study ends up written down: database internals, consensus, clocks, concurrency and the algorithms
          behind them. They&apos;re all public on GitHub.
        </p>
        <div className="mt-8">
          <ArrowLink href={site.notesRepo}>Browse all notes on GitHub</ArrowLink>
        </div>
      </div>

      <div>
        <p className="mb-3 font-mono text-xs text-fg-faint">good places to start</p>
        <ul className="border-t border-line">
          {featuredNotes.map((note) => (
            <li key={note.href} className="border-b border-line">
              <a
                href={note.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors"
              >
                <span>
                  <span className="block text-base font-medium text-fg transition-colors group-hover:text-signal-bright">
                    {note.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs text-fg-faint">{note.topic.toLowerCase()}</span>
                </span>
                <span
                  className="font-mono text-fg-faint transition-transform duration-200 group-hover:translate-x-1 group-hover:text-signal"
                  aria-hidden
                >
                  →
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line pt-10 lg:col-span-2">
        <NotesBubbles />
      </div>
    </article>
  </Reveal>
);

export const Writing = () => (
  <section id="writing" className="border-t border-line py-24 md:py-36">
    <Container>
      <SectionHeading
        index="04"
        label="writing & research"
        title={
          <>
            I measure before I <Accent>claim</Accent>.
          </>
        }
        description="A benchmark that found both a real speed-up and a real trap, and the notes I keep while learning."
      />
      <div className="space-y-6">
        <BenchmarkCard />
        <NotesCard />
      </div>
    </Container>
  </section>
);
