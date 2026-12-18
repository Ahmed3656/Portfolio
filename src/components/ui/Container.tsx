import React from 'react';

import { clx } from '@/utils';

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export const Container = ({ children, className }: ContainerProps) => (
  <div className={clx('mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12', className)}>{children}</div>
);
