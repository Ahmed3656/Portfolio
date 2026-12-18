import React from 'react';

import { clx } from '@/utils';

/** Highlights a word inside a headline in the accent colour. */
export const Accent = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={clx('text-signal', className)}>{children}</span>
);
