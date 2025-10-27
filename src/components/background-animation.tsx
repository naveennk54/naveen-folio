'use client';

import { motion } from 'framer-motion';
import { BrainCircuit, CodeXml, GitGraph, Database, Bot, Workflow } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const icons = [
  { icon: BrainCircuit },
  { icon: CodeXml },
  { icon: GitGraph },
  { icon: Database },
  { icon: Bot },
  { icon: Workflow },
];

const FloatingIcons = () => {
  const [iconDetails, setIconDetails] = useState<any[]>([]);

  useEffect(() => {
    const generateIconDetails = () => {
      return Array.from({ length: 15 }).map((_, i) => {
        const IconComponent = icons[i % icons.length].icon;
        const size = Math.random() * 40 + 20; // Size between 20 and 60
        const duration = Math.random() * 20 + 15; // Duration between 15s and 35s
        const delay = Math.random() * 10;
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const endX = Math.random() * 100;
        const endY = Math.random() * 100;
        const rotationStart = Math.random() * 360;
        const rotationEnd = rotationStart + (Math.random() > 0.5 ? 180 : -180);

        return {
          id: i,
          Component: IconComponent,
          size,
          duration,
          delay,
          startX,
          startY,
          endX,
          endY,
          rotationStart,
          rotationEnd,
        };
      });
    };
    setIconDetails(generateIconDetails());
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div className="absolute inset-0 bg-background">
        {iconDetails.map(detail => (
          <motion.div
            key={detail.id}
            initial={{
              x: `${detail.startX}%`,
              y: `${detail.startY}%`,
              opacity: 0,
              rotate: detail.rotationStart,
              scale: 0.8,
            }}
            animate={{
              x: [`${detail.startX}%`, `${detail.endX}%`, `${detail.startX}%`],
              y: [`${detail.startY}%`, `${detail.endY}%`, `${detail.startY}%`],
              opacity: [0, 0.15, 0],
              rotate: [detail.rotationStart, detail.rotationEnd, detail.rotationStart],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: detail.duration,
              delay: detail.delay,
              ease: 'linear',
              repeat: Infinity,
            }}
            style={{
              position: 'absolute',
              willChange: 'transform, opacity',
            }}
          >
            <detail.Component
              style={{
                width: detail.size,
                height: detail.size,
              }}
              className="text-primary/50"
              strokeWidth={1}
            />
          </motion.div>
        ))}
      </div>
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 25% 30%, hsl(var(--primary) / 0.1), transparent 40%), radial-gradient(circle at 75% 70%, hsl(var(--accent) / 0.1), transparent 40%)',
        }}
      ></div>
    </div>
  );
};

export { FloatingIcons as BackgroundAnimation };
