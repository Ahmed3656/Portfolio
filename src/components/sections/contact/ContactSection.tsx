'use client';

import React, { useState } from 'react';
import { IconArrowRight, IconCheck, IconCopy } from '@tabler/icons-react';

import { useContact } from '@/components/layout/ContactProvider';
import { Accent } from '@/components/ui/Accent';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionHeading';
import { site } from '@/constants';

import { LiquidButton } from './LiquidButton';

export const ContactSection = () => {
  const { openContact } = useContact();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="border-t border-line py-28 md:py-40">
      <Container className="text-center">
        <Reveal>
          <SectionLabel index="07" label="contact" className="justify-center" />
          <p className="mt-12 font-mono text-base text-fg-muted md:text-lg">Have a backend to build, fix or scale?</p>
          <h2 className="display mx-auto mt-5 max-w-5xl text-balance text-[clamp(3rem,9vw,7.5rem)] text-fg">
            Let&apos;s make it <Accent>hold.</Accent>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">
            I&apos;m open to part-time backend contracts and good engineering conversations. Email is the fastest way to
            reach me.
          </p>

          <LiquidButton onClick={openContact} className="mx-auto mt-14">
            <span className="flex flex-col items-center gap-2 text-base font-semibold leading-tight">
              Send a message
              <IconArrowRight
                size={18}
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </LiquidButton>

          <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">Or write to me</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="break-all text-lg font-medium text-fg transition-colors hover:text-signal sm:text-xl"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-muted transition-colors hover:border-signal hover:text-signal"
            >
              {copied ? (
                <IconCheck size={16} className="text-emerald-400" aria-hidden />
              ) : (
                <IconCopy size={16} aria-hidden />
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email copied' : ''}
            </span>
          </div>
          <div className="mt-8 flex justify-center gap-8">
            <ArrowLink href={site.linkedin}>LinkedIn</ArrowLink>
            <ArrowLink href={site.github}>GitHub</ArrowLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
