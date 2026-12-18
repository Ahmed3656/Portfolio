'use client';

import React from 'react';
import { motion } from 'framer-motion';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export const ease = [0.22, 1, 0.36, 1] as const;

/** Fades content up the first time it scrolls into view. Respects reduced motion through MotionConfig. */
export const Reveal = ({ children, className, delay = 0, y = 16 }: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, delay, ease }}
  >
    {children}
  </motion.div>
);
