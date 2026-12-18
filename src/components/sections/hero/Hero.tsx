'use client';

import React from 'react';
import { IconArrowDown, IconArrowRight } from '@tabler/icons-react';

import { useContact } from '@/components/layout/ContactProvider';
import { PixelDatabase } from '@/components/pixel';
import { Container } from '@/components/ui/Container';
import { site } from '@/constants';

const delayStyle = (delay: number) => ({ '--rise-delay': `${delay}ms` }) as React.CSSProperties;

export const Hero = () => {
  const { openContact } = useContact();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="bg-blueprint pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <div
          className="rise flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-fg-muted"
          style={delayStyle(0)}
        >
          <span>
            ahmed amr <span className="text-fg-faint">/</span> backend engineer <span className="text-fg-faint">/</span>{' '}
            cairo
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {site.availability}
          </span>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:mt-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <h1 className="display text-[clamp(1.8rem,4.3vw,3.4rem)] text-fg">
              <span className="rise block" style={delayStyle(80)}>
                <span className="text-signal">&gt;</span> Reliable backends,
              </span>
              <span className="rise block pl-[2ch]" style={delayStyle(160)}>
                from schema
              </span>
              <span className="rise block pl-[2ch]" style={delayStyle(240)}>
                to server
                <span className="caret" aria-hidden />
              </span>
            </h1>
            <p className="rise mt-8 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted" style={delayStyle(320)}>
              I&apos;m Ahmed, a backend-focused software engineer and a {site.currentRole}. I design APIs, data models
              and the infrastructure underneath them, and I care about the details that keep production calm.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={delayStyle(400)}>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-signal-fill px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-signal"
              >
                See my work
                <IconArrowDown
                  size={16}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>
              <button
                type="button"
                onClick={openContact}
                className="group inline-flex items-center gap-3 rounded-full border border-line-strong px-6 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-fg/40 hover:bg-white/[0.03]"
              >
                Get in touch
                <IconArrowRight
                  size={16}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>

          <div className="rise order-first lg:order-none" style={delayStyle(120)}>
            <PixelDatabase className="h-[230px] w-full cursor-crosshair sm:h-[300px] lg:h-[440px]" />
          </div>
        </div>
      </Container>
    </section>
  );
};
