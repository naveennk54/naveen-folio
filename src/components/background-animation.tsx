'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// This component must be a client component because it uses hooks and dynamic values.
// We use a state to hold the generated paths and only generate them on the client
// to prevent hydration mismatch errors between the server and client render.

export function BackgroundAnimation() {
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    // Generate paths only on the client side
    const generatedPaths = Array.from({ length: 50 }).map((_, i) => {
      const q1y = i * 40 + Math.sin(i) * 100;
      const q1x = 480;
      const q2y = i * 40 + Math.cos(i) * 100;
      const q2x = 960;
      const t1y = i * 40 + Math.sin(i) * 50;
      const t1x = 2020;
      return `M -100, ${i * 40 + -200} Q ${q1x}, ${q1y}, ${q2x}, ${q2y} T ${t1x}, ${t1y}`;
    });
    setPaths(generatedPaths);
  }, []);

  if (paths.length === 0) {
    // Render nothing on the server and on the initial client render
    return null;
  }

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div className="absolute inset-0 bg-background">
        <motion.svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1920 1080"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeIn' }}
        >
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary) / 0.5)" />
              <stop offset="100%" stopColor="hsl(var(--accent) / 0.5)" />
            </linearGradient>
          </defs>
          {paths.map((path, i) => (
            <motion.path
              key={i}
              initial={{ pathLength: 0, opacity: 0, d: path }}
              animate={{
                pathLength: 1,
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                repeatType: 'loop',
                ease: 'easeInOut',
                delay: i * 0.8,
              }}
              stroke="url(#line-gradient)"
              strokeWidth="0.5"
              fill="none"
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
