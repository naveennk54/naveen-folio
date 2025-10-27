'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const roles = [
  'AI Engineer',
  'Web Developer',
  'Agentic AI Developer',
  'Automation Expert',
];

export function TypingAnimation() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000); // Change role every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-block relative h-16 w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-x-0 text-primary"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
