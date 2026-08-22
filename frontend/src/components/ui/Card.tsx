import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLMotionProps<'div'> {
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  hoverEffect = false,
  children,
  ...props
}) => {
  return (
    <motion.div
      className={cn(
        'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 shadow-xs transition-all duration-200 text-slate-900 dark:text-slate-100',
        hoverEffect && 'hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-md cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
