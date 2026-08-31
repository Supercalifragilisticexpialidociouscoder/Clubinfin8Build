'use client';

import { motion } from 'framer-motion';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  label?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  titleHighlight,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <motion.div
      className={`${styles.heading} ${styles[align]} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {label && (
        <span className={styles.label}>{label}</span>
      )}
      <h2 className={styles.title}>
        {title}
        {titleHighlight && (
          <>
            {' '}
            <span className={styles.highlight}>{titleHighlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={styles.subtitle}>{subtitle}</p>
      )}
    </motion.div>
  );
}
