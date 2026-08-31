'use client';

import { useRef, useState, ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './GlowCard.module.css';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  as?: 'div' | 'article' | 'section';
}

export default function GlowCard({ children, className = '', glowColor, as = 'div' }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  const Component = as;

  return (
    <motion.div
      ref={ref}
      className={`${styles.glowCard} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Border glow effect */}
      <div
        className={styles.glowBorder}
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${glowColor || 'rgba(108, 142, 239, 0.4)'} 0%, transparent 50%)`,
        }}
      />
      {/* Inner glow */}
      <div
        className={styles.innerGlow}
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${glowColor || 'rgba(108, 142, 239, 0.06)'} 0%, transparent 50%)`,
        }}
      />
      <Component className={styles.content}>
        {children}
      </Component>
    </motion.div>
  );
}
