import React from 'react';
import { IconArrowUp } from '@tabler/icons-react';

import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { site } from '@/constants';

import { Playground } from './Playground';

export const Footer = () => (
  <footer className="overflow-hidden border-t border-line">
    <Container className="pb-10 pt-20">
      <Playground />

      <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 font-mono text-xs text-fg-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.fullName} · {site.location}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <ArrowLink href={site.github}>GitHub</ArrowLink>
          <ArrowLink href={site.linkedin}>LinkedIn</ArrowLink>
          <ArrowLink href={site.sourceRepo}>Source</ArrowLink>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
            Back to top <IconArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </Container>
  </footer>
);
