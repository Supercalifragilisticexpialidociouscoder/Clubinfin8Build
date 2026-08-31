'use client';

import Link from 'next/link';
import { ArrowRight, Infinity as InfinityIcon } from 'lucide-react';
import styles from './HeroSection.module.css';
import { motion } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const wordVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      delay: 0.3 + i * 0.12,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
  }),
};

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Floating infinity symbol */}
          <motion.div
            className={styles.infinitySymbol}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <InfinityIcon size={48} strokeWidth={1.5} />
          </motion.div>

          {/* Split-line typography */}
          <h1 className={styles.title}>
            <span className={styles.titleLine}>
              {['WHERE', 'IDEAS'].map((word, i) => (
                <motion.span
                  key={word}
                  className={styles.titleWord}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className={styles.titleLine}>
              {['BECOME'].map((word, i) => (
                <motion.span
                  key={word}
                  className={`${styles.titleWord} ${styles.titleHighlight}`}
                  custom={i + 2}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                >
                  {word}
                </motion.span>
              ))}
              {['IMPACT.'].map((word, i) => (
                <motion.span
                  key={word}
                  className={styles.titleWord}
                  custom={i + 3}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            8 clubs. One community. Infinite possibilities.
            <br />
            Club Infin8 is where students build, create, compete, and lead.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
          >
            <MagneticButton as={Link} href="/clubs" className={styles.primaryBtn}>
              Explore Clubs
              <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton as={Link} href="/events" className={styles.secondaryBtn}>
              Upcoming Events
            </MagneticButton>
          </motion.div>

          {/* Stats ribbon */}
          <motion.div
            className={styles.statsRibbon}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            <div className={styles.statItem}>
              <span className={styles.statValue}>
                <AnimatedCounter value={8} />
              </span>
              <span className={styles.statLabel}>Clubs</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statValue}>
                <AnimatedCounter value={1200} suffix="+" />
              </span>
              <span className={styles.statLabel}>Members</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statValue}>
                <AnimatedCounter value={140} suffix="+" />
              </span>
              <span className={styles.statLabel}>Events</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <motion.div
            className={styles.scrollDot}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
