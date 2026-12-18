import React from 'react';

import { clx } from '@/utils';

import { Reveal } from './Reveal';

type SectionLabelProps = {
  index: string;
  label: string;
  className?: string;
};

export const SectionLabel = ({ index, label, className }: SectionLabelProps) => (
  <p className={clx('font-mono text-xs lowercase text-fg-muted', className)}>
    <span className="text-signal">{index}</span>
    <span className="mx-2 text-fg-faint">/</span>
    {label}
  </p>
);

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
};

export const SectionHeading = ({ index, label, title, description }: SectionHeadingProps) => (
  <Reveal className="mb-14 md:mb-20">
    <SectionLabel index={index} label={label} />
    <h2 className="display mt-6 max-w-4xl text-balance text-[clamp(2rem,4.6vw,3.6rem)] text-fg">{title}</h2>
    {description && (
      <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-fg-muted md:text-lg">{description}</p>
    )}
  </Reveal>
);
