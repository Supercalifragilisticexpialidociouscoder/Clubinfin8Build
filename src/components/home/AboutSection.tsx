'use client';

import { Infinity } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left: Text Content */}
          <motion.div
            className={styles.textContent}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={styles.label}>About Club Infin8</span>
            <h2 className={styles.title}>
              One Organization.
              <br />
              <span className={styles.highlight}>Eight Clubs.</span>
              <br />
              Infinite Possibilities.
            </h2>
            <div className={styles.paragraphs}>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Club Infin8 is the official student club ecosystem — a unified platform where
                creativity, technology, sports, culture, and leadership converge to shape the
                leaders of tomorrow.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                From hackathons to cultural fests, from startup pitch days to film screenings —
                our 8 specialized clubs provide every student with a space to explore, build,
                and lead.
              </motion.p>
            </div>
          </motion.div>

          {/* Right: Geometric Visual */}
          <motion.div
            className={styles.visual}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.infinityWrap}>
              <div className={styles.infinityGlow} />
              <Infinity size={160} strokeWidth={1} className={styles.infinityIcon} />
              <div className={styles.orbitRing}>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <div
                    key={deg}
                    className={styles.orbitDot}
                    style={{ transform: `rotate(${deg}deg) translateX(120px)` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
