'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './AnimatedBackground.module.css';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleDelay: number;
}

interface ConstellationLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

export default function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const requestRef = useRef<number | undefined>(undefined);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [stars, setStars] = useState<Star[]>([]);
  const [constellations, setConstellations] = useState<ConstellationLine[]>([]);

  // Generate stars and constellations on mount
  useEffect(() => {
    const starCount = Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 8000));
    const generatedStars: Star[] = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.6 + 0.1,
      twinkleSpeed: Math.random() * 3 + 2,
      twinkleDelay: Math.random() * 5,
    }));
    setStars(generatedStars);

    // Create constellation lines between nearby stars
    const lines: ConstellationLine[] = [];
    const threshold = 12; // % distance threshold
    for (let i = 0; i < generatedStars.length; i++) {
      for (let j = i + 1; j < generatedStars.length; j++) {
        const dx = generatedStars[i].x - generatedStars[j].x;
        const dy = generatedStars[i].y - generatedStars[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < threshold && lines.length < 30) {
          lines.push({
            id: `${i}-${j}`,
            x1: generatedStars[i].x,
            y1: generatedStars[i].y,
            x2: generatedStars[j].x,
            y2: generatedStars[j].y,
            opacity: Math.max(0, (threshold - dist) / threshold) * 0.15,
          });
        }
      }
    }
    setConstellations(lines);
  }, []);

  const animate = useCallback(() => {
    setMousePosition((prev) => {
      const dx = mouseRef.current.x - prev.x;
      const dy = mouseRef.current.y - prev.y;
      return {
        x: prev.x + dx * 0.04,
        y: prev.y + dy * 0.04,
      };
    });
    requestRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    setWindowSize({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  return (
    <div className={styles.backgroundContainer}>
      {/* Subtle noise texture */}
      <div className={styles.noiseOverlay}></div>
      
      {/* Mouse reactive glow */}
      <div 
        className={styles.mouseGlow}
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          opacity: windowSize.width > 0 ? 0.35 : 0
        }}
      />
      
      {/* Aurora Gradients */}
      <div className={styles.aurora1}></div>
      <div className={styles.aurora2}></div>
      <div className={styles.aurora3}></div>

      {/* Constellation Lines (SVG) */}
      <svg className={styles.constellationSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
        {constellations.map((line) => (
          <line
            key={line.id}
            x1={`${line.x1}%`}
            y1={`${line.y1}%`}
            x2={`${line.x2}%`}
            y2={`${line.y2}%`}
            stroke="rgba(108, 142, 239, 0.12)"
            strokeWidth="0.05"
            opacity={line.opacity}
          />
        ))}
      </svg>

      {/* Floating Stars */}
      <div className={styles.starfield}>
        {stars.map((star) => (
          <div
            key={star.id}
            className={styles.star}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDuration: `${star.twinkleSpeed}s`,
              animationDelay: `${star.twinkleDelay}s`,
              opacity: star.opacity,
              width: `${star.size}px`,
              height: `${star.size}px`
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className={styles.particles}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${15 + i * 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
