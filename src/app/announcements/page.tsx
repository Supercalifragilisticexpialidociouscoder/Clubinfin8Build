'use client';

import { useState } from 'react';
import { Megaphone, Building2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { announcements } from '@/data/announcements';
import styles from './page.module.css';

export default function AnnouncementsPage() {
  const [filter, setFilter] = useState<'all' | 'club' | 'institution'>('all');
  const filtered = filter === 'all' ? announcements : announcements.filter(a => a.type === filter);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <motion.div 
          className={styles.container}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className={styles.pageTitle}>Notice Board</h1>
          <p className={styles.pageSubtitle}>Official announcements, updates, and notices from clubs and the institution.</p>
        </motion.div>
      </header>

      <div className={styles.container}>
        <div className={styles.filters}>
          {(['all', 'club', 'institution'] as const).map(f => (
            <button 
              key={f} 
              className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`} 
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All Notices' : f === 'club' ? 'Club Notices' : 'Institution Notices'}
            </button>
          ))}
        </div>

        <motion.div layout className={styles.list}>
          <AnimatePresence mode="popLayout">
            {filtered.map((ann, index) => (
              <motion.div 
                key={ann.id} 
                className={styles.card}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className={styles.cardLeft}>
                  <div className={`${styles.icon} ${styles[ann.type]}`}>
                    {ann.type === 'club' ? <Megaphone size={24} /> : <Building2 size={24} />}
                  </div>
                </div>
                
                <div className={styles.cardBody}>
                  <div className={styles.cardTop}>
                    <div className={styles.meta}>
                      <span className={styles.source}>{ann.clubName || 'Institution'}</span>
                      <span className={styles.dot}>·</span>
                      <span className={styles.date}>{new Date(ann.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    {ann.priority !== 'normal' && (
                      <span className={`${styles.priority} ${styles[ann.priority]}`}>
                        <AlertCircle size={12} /> {ann.priority} Priority
                      </span>
                    )}
                  </div>
                  
                  <h2 className={styles.cardTitle}>{ann.title}</h2>
                  <p className={styles.cardContent}>{ann.content}</p>
                  <span className={styles.author}>— {ann.author}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No announcements found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
