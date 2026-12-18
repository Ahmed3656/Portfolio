import React from 'react';

import { clx } from '@/utils';

type TagProps = {
  children: React.ReactNode;
  tone?: 'default' | 'signal';
  className?: string;
};

export const Tag = ({ children, tone = 'default', className }: TagProps) => (
  <span
    className={clx(
      'inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none tracking-wide',
      tone === 'signal'
        ? 'border-signal/30 bg-signal-soft text-signal-bright'
        : 'border-line bg-white/[0.02] text-fg-muted',
      className,
    )}
  >
    {children}
  </span>
);
