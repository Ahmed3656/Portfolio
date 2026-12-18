import React from 'react';
import Image from 'next/image';

import { clx } from '@/utils';

type ProjectVisualProps = {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  aspectClassName?: string;
};

/** A screenshot in a quiet window frame, so mixed light and dark screenshots sit well on the dark page. */
export const ProjectVisual = ({
  src,
  alt,
  className,
  sizes,
  priority,
  aspectClassName = 'aspect-[16/10]',
}: ProjectVisualProps) => (
  <div
    className={clx(
      'relative overflow-hidden rounded-xl border border-line-strong bg-surface-raised shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]',
      className,
    )}
  >
    <div className="flex h-7 items-center gap-1.5 border-b border-line bg-white/[0.02] px-3" aria-hidden>
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
    </div>
    <div className={clx('relative', aspectClassName)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 to-transparent" />
    </div>
  </div>
);
