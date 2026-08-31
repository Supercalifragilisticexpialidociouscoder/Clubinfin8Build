'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export default function RevealWrapper({ children, className = '', delay = 0, y = 30 }: RevealWrapperProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
