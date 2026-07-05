import React, { ReactNode } from 'react';
import { itemVariants } from '@/variants';
import { motion } from 'framer-motion';

type CardProps = {
  children: ReactNode;
  title?: string;
  titleGradient?: string;
  hoverGradient?: string;
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  padding?: number;
  showHoverEffect?: boolean;
};

const roundedClasses = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
};

const paddingClasses = {
  0: 'p-0',
  2: 'p-2',
  4: 'p-4',
  6: 'p-6',
  8: 'p-8',
};

export const Card = ({
  children,
  title,
  titleGradient = 'from-purple-500 to-pink-500',
  hoverGradient = 'from-purple-500 to-pink-500',
  className = '',
  rounded = '3xl',
  padding = 8,
  showHoverEffect = true,
}: CardProps) => {
  const roundedClass = roundedClasses[rounded];
  const paddingClass = paddingClasses[padding as keyof typeof paddingClasses] ?? 'p-8';

  return (
    <motion.div variants={itemVariants} className={`relative group ${className}`}>
      {showHoverEffect && (
        <div
          className={`absolute inset-0 bg-gradient-to-r ${hoverGradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${roundedClass} blur-xl`}
        />
      )}

      <div
        className={`relative min-h-full bg-black-200/55 backdrop-blur-sm border border-white/10 ${roundedClass} ${paddingClass} hover:border-white/20 transition-all duration-300`}
      >
        {title && (
          <h3 className={`text-2xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r ${titleGradient}`}>
            {title}
          </h3>
        )}
        {children}
      </div>
    </motion.div>
  );
};
