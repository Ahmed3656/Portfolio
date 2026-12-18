'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionHeading';
import { clx } from '@/utils';

import type { MotionValue } from 'framer-motion';

const statement =
  'I build the parts *nobody* sees: the schema, the queue, the server underneath. I measure before I claim, and I leave every system *easier* to change than I found it.';

const words = statement.split(' ').map((word) => ({ accent: word.startsWith('*'), text: word.replace(/\*/g, '') }));

type WordProps = {
  text: string;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
};

const Word = ({ text, accent, progress, range }: WordProps) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={clx(accent && 'text-signal')}>
      {text}
    </motion.span>
  );
};

/** A statement whose words light up one by one as it scrolls through the viewport. */
export const Statement = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });

  return (
    <section aria-label="Approach" className="border-t border-line">
      <Container className="py-28 md:py-44">
        <SectionLabel index="01" label="approach" />
        <p ref={ref} className="display mt-10 max-w-5xl text-[clamp(1.45rem,3.2vw,2.7rem)] !leading-[1.3] text-fg">
          {words.map((word, index) => (
            <React.Fragment key={index}>
              {reduceMotion ? (
                <span className={clx(word.accent && 'text-signal')}>{word.text}</span>
              ) : (
                <Word
                  text={word.text}
                  accent={word.accent}
                  progress={scrollYProgress}
                  range={[index / words.length, (index + 1) / words.length]}
                />
              )}
              {index < words.length - 1 && ' '}
            </React.Fragment>
          ))}
        </p>
      </Container>
    </section>
  );
};
