'use client';

import { motion } from 'framer-motion';
import { clubs } from '@/data/clubs';
import styles from './page.module.css';
import ClubSection from './ClubSection';
import { clubThemes } from './clubThemes';

export default function ClubsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <motion.div 
          className={styles.container}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className={styles.pageTitle}>Explore Our Worlds</h1>
          <p className={styles.pageSubtitle}>8 specialized technology clubs, each fostering innovation and excellence in their domain.</p>
        </motion.div>
      </div>

      <div className={styles.showcase}>
        {clubs.map((club) => {
          const theme = clubThemes[club.id] || clubThemes['technical']; // fallback
          return (
            <ClubSection key={club.id} club={club} theme={theme} />
          );
        })}
      </div>
    </div>
  );
}
