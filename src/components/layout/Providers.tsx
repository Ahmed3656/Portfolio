'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

import { ToastProvider } from '@/components/ui/Toast';

import { ContactProvider } from './ContactProvider';

export const Providers = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion="user">
    <ToastProvider>
      <ContactProvider>{children}</ContactProvider>
    </ToastProvider>
  </MotionConfig>
);
