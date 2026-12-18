import React from 'react';
import { IconArrowUpRight } from '@tabler/icons-react';

import { clx } from '@/utils';

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export const ArrowLink = ({ href, children, className }: ArrowLinkProps) => {
  const external = href.startsWith('http');

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={clx(
        'group/link inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-signal',
        className,
      )}
    >
      {children}
      <IconArrowUpRight
        size={14}
        aria-hidden
        className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
};
