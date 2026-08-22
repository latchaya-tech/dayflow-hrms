import React from 'react';
import { motion } from 'framer-motion';

export type BackgroundVariant = 'violet' | 'marble' | 'dashboard';

interface AnimatedBackgroundProps {
  variant?: BackgroundVariant;
  children?: React.ReactNode;
  className?: string;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  variant = 'dashboard',
  children,
  className = '',
}) => {
  return (
    <div className={`relative min-h-screen overflow-hidden transition-colors duration-300 ${className}`}>
      {/* 1. Marble / Auth Animated Background */}
      {variant === 'marble' && (
        <div className="fixed inset-0 pointer-events-none z-0 marble-bg">
          {/* Animated Glowing Orbs */}
          <motion.div
            animate={{
              x: [0, 50, -30, 0],
              y: [0, -40, 30, 0],
              scale: [1, 1.15, 0.95, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-[130px]"
          />
          <motion.div
            animate={{
              x: [0, -60, 40, 0],
              y: [0, 50, -30, 0],
              scale: [1, 0.9, 1.1, 1],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/25 blur-[140px]"
          />
          {/* Floating Subtle Particles Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        </div>
      )}

      {/* 2. Violet / Landing Animated Background */}
      {variant === 'violet' && (
        <div className="fixed inset-0 pointer-events-none z-0 landing-violet-bg">
          <motion.div
            animate={{
              x: [0, 40, -40, 0],
              y: [0, -30, 40, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-10 left-1/3 w-[500px] h-[500px] rounded-full bg-purple-400/20 dark:bg-purple-600/15 blur-[140px]"
          />
          <motion.div
            animate={{
              x: [0, -50, 30, 0],
              y: [0, 40, -20, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-10 right-1/3 w-[450px] h-[450px] rounded-full bg-indigo-400/20 dark:bg-indigo-600/15 blur-[130px]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
        </div>
      )}

      {/* 3. Dashboard / App Shell Animated Background */}
      {variant === 'dashboard' && (
        <div className="fixed inset-0 pointer-events-none z-0 bg-slate-50 dark:bg-[#0B1120] transition-colors duration-300">
          <motion.div
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -20, 30, 0],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-24 -left-24 w-[600px] h-[600px] rounded-full bg-blue-500/15 dark:bg-blue-600/20 blur-[150px]"
          />
          <motion.div
            animate={{
              x: [0, -40, 20, 0],
              y: [0, 30, -30, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/2 -right-24 w-[650px] h-[650px] rounded-full bg-indigo-500/15 dark:bg-indigo-600/15 blur-[160px]"
          />
          {/* Subtle Theme-Safe Grid Mesh */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 dark:opacity-20" />
        </div>
      )}

      {/* Main Page Content rendered over background */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
