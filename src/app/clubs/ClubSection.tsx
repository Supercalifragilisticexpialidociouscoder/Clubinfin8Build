'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Cpu, Brain, Shield, Globe, BarChart3, Palette, Cloud, Trophy } from 'lucide-react';
import styles from './ClubSection.module.css';
import { ClubTheme } from './clubThemes';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = { 
  Code, Cpu, Brain, Shield, Globe, BarChart3, Palette, Cloud, Trophy 
};

interface Club {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  memberCount: number;
  eventsCount: number;
  achievements?: { title: string }[];
  recentActivities?: { title: string; type: string }[];
}

interface ClubSectionProps {
  club: Club;
  theme: ClubTheme;
}

const motifMap: Record<string, string> = {
  technical: styles.motifTechnical,
  innovation: styles.motifInnovation,
  media: styles.motifMedia,
  sports: styles.motifSports,
  financial: styles.motifFinancial,
  cultural: styles.motifCultural,
  empowerment: styles.motifEmpowerment,
  film: styles.motifFilm,
};

export default function ClubSection({ club, theme }: ClubSectionProps) {
  const IconComp = iconMap[club.icon] || Code;
  const motifClass = motifMap[theme.visualLanguage] || '';
  const featuredEvent = club.recentActivities?.[0];
  const achievementCount = club.achievements?.length || 0;

  // Custom CSS variables for this section
  const sectionStyle = {
    '--club-primary': theme.primary,
    '--club-secondary': theme.secondary,
  } as React.CSSProperties;

  return (
    <motion.section 
      className={styles.sectionWrapper}
      style={sectionStyle}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className={styles.ambientGlow} />
      
      <div className={styles.contentContainer}>
        {/* Left: Text Content */}
        <div className={styles.textContent}>
          <motion.h2 
            className={styles.clubName}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {club.name}
          </motion.h2>
          
          <motion.h1 
            className={styles.heroCopy}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {theme.heroCopy}
          </motion.h1>
          
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {club.description}
          </motion.p>
          
          <motion.div 
            className={styles.statsContainer}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className={styles.statItem}>
              <span className={styles.statValue}>{club.memberCount}</span>
              <span className={styles.statLabel}>Members</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{club.eventsCount}</span>
              <span className={styles.statLabel}>Events</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{achievementCount}</span>
              <span className={styles.statLabel}>Achievements</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link href={`/clubs/${club.slug}`} className={styles.exploreBtn}>
              Explore Club <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>

        {/* Right: Visual Content */}
        <motion.div 
          className={styles.visualContent}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={`${styles.particles} ${motifClass}`} />
          
          <div className={styles.iconWrapper}>
            <IconComp size={80} strokeWidth={1.5} />
          </div>

          {featuredEvent && (
            <div className={styles.highlightBox}>
              <div className={styles.highlightLabel}>Featured {featuredEvent.type}</div>
              <div className={styles.highlightTitle}>{featuredEvent.title}</div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
