'use client';

import { motion } from 'framer-motion';

export function BackgroundAnimation() {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div className="absolute inset-0 bg-background">
        <motion.svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1920 1080"
        >
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary) / 0.5)" />
              <stop offset="100%" stopColor="hsl(var(--accent) / 0.5)" />
            </linearGradient>
          </defs>
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.path
              key={i}
              initial={{ pathLength: 0, opacity: 0, d: `M -100, ${i * 40 + -200} Q 480, ${i * 40 + Math.sin(i) * 100}, 960, ${i * 40 + Math.cos(i) * 100} T 2020, ${i * 40 + Math.sin(i) * 50}` }}
              animate={{
                d: [
                  `M -100, ${i * 40 + -200} Q 480, ${i * 40 + Math.sin(i) * 100}, 960, ${i * 40 + Math.cos(i) * 100} T 2020, ${i * 40 + Math.sin(i) * 50}`,
                  `M -100, ${i * 40 + -200} Q 480, ${i * 40 + Math.cos(i) * 100}, 960, ${i * 40 + Math.sin(i) * 100} T 2020, ${i * 40 + Math.cos(i) * 50}`,
                  `M -100, ${i * 40 + -200} Q 480, ${i * 40 + Math.sin(i) * 100}, 960, ${i * 40 + Math.cos(i) * 100} T 2020, ${i * 40 + Math.sin(i) * 50}`,
                ]
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
              stroke="url(#line-gradient)"
              strokeWidth="0.5"
              fill="none"
              style={{
                opacity: 0.3
              }}
            />
          ))}
        </motion.svg>
      </div>
       <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 25% 30%, hsl(var(--primary) / 0.1), transparent 40%), radial-gradient(circle at 75% 70%, hsl(var(--accent) / 0.1), transparent 40%)',
        }}
      ></div>
    </div>
  );
}
