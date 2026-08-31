'use client';

import Link from 'next/link';
import { ArrowRight, Infinity } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './CTASection.module.css';
import MagneticButton from '@/components/ui/MagneticButton';

export default function CTASection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.icon}>
            <Infinity size={40} strokeWidth={1.5} />
          </div>
          <h2 className={styles.title}>Ready to Make Your Mark?</h2>
          <p className={styles.subtitle}>
            Be part of a thriving community of 1,200+ students across 8 clubs.
            Learn, build, compete, and grow with Club Infin8.
          </p>
          <div className={styles.actions}>
            <MagneticButton as={Link} href="/clubs" className={styles.primaryBtn}>
              Explore Clubs <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton as={Link} href="/events" className={styles.secondaryBtn}>
              Browse Events
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
