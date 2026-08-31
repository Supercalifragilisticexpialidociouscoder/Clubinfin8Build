'use client';

import { useState } from 'react';
import { Trophy, Medal, Award, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { achievements } from '@/data/achievements';
import styles from './page.module.css';

const catIcons: Record<string, React.ComponentType<{ size?: number }>> = { 
  hackathon: Trophy, 
  competition: Medal, 
  award: Award, 
  certification: Award, 
  research: BookOpen 
};

const categories = ['all', 'hackathon', 'competition', 'award', 'certification', 'research'] as const;

export default function AchievementsPage() {
  const [cat, setCat] = useState<string>('all');
  const filtered = cat === 'all' ? achievements : achievements.filter(a => a.category === cat);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <motion.div 
          className={styles.container}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className={styles.pageTitle}>Achievements</h1>
          <p className={styles.pageSubtitle}>Celebrating excellence across hackathons, competitions, awards, and certifications.</p>
        </motion.div>
      </header>

      <div className={styles.container}>
        <div className={styles.filters}>
          {categories.map(c => (
            <button 
              key={c} 
              className={`${styles.filterBtn} ${cat === c ? styles.active : ''}`} 
              onClick={() => setCat(c)}
            >
              {c === 'all' ? 'All Milestones' : c.charAt(0).toUpperCase() + c.slice(1) + 's'}
            </button>
          ))}
        </div>

        <div className={styles.timeline}>
          <AnimatePresence>
            {filtered.map((ach, index) => {
              const Icon = catIcons[ach.category] || Trophy;
              // Determine if it should animate from left or right based on index (even = right, odd = left side of timeline in desktop view)
              // Wait, timeline item: odd child aligns start (left side), even child aligns end (right side)
              const isEven = index % 2 !== 0; // zero-indexed, so index 1 is nth-child(2) -> even
              
              return (
                <motion.div 
                  key={ach.id} 
                  className={styles.timelineItem}
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className={styles.timelineNode}>
                    <Icon size={24} />
                  </div>
                  
                  <div className={styles.card}>
                    <div className={styles.cardMeta}>
                      <span className={styles.club}>{ach.clubName}</span>
                      <span className={styles.date}>{new Date(ach.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                    </div>
                    
                    <h3 className={styles.cardTitle}>{ach.title}</h3>
                    <p className={styles.cardDesc}>{ach.description}</p>
                    
                    {ach.position && <span className={styles.position}>{ach.position}</span>}
                    
                    <div className={styles.participants}>
                      <span className={styles.partLabel}>Team:</span>
                      <span className={styles.partNames}>{ach.participants.join(', ')}</span>
                    </div>
                    
                    <div className={styles.cardFooter}>
                      <span className={styles.category}>{ach.category}</span>
                      <span className={styles.organizer}>{ach.organizer}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No achievements found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
