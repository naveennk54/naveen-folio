'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function CursorFollower() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const mouseEnter = () => {
      setIsVisible(true);
    };

    const mouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', mouseMove);
    document.body.addEventListener('mouseenter', mouseEnter);
    document.body.addEventListener('mouseleave', mouseLeave);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.body.removeEventListener('mouseenter', mouseEnter);
      document.body.removeEventListener('mouseleave', mouseLeave);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
    },
  };

  return (
    <motion.div
      className="fixed top-0 left-0 h-8 w-8 rounded-full bg-primary/20 pointer-events-none z-[100]"
      variants={variants}
      animate="default"
      style={{
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 30,
        mass: 0.5,
      }}
    />
  );
}
