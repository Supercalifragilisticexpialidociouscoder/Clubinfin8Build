'use client';

import { useState } from 'react';
import { Play, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryItems } from '@/data/gallery';
import { clubs } from '@/data/clubs';
import styles from './page.module.css';

const years = [2026, 2025];

export default function GalleryPage() {
  const [clubFilter, setClubFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);
  
  const filtered = galleryItems.filter(item => {
    if (clubFilter !== 'all' && item.clubId !== clubFilter) return false;
    if (yearFilter !== 'all' && item.year !== yearFilter) return false;
    return true;
  });

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <motion.div 
          className={styles.container}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className={styles.pageTitle}>Gallery</h1>
          <p className={styles.pageSubtitle}>Moments captured across events, workshops, and celebrations.</p>
        </motion.div>
      </header>

      <div className={styles.container}>
        <div className={styles.filterBar}>
          <div className={styles.filtersGroup}>
            <div className={styles.filterItem}>
              <label className={styles.filterLabel}>Club</label>
              <select className={styles.select} value={clubFilter} onChange={e => setClubFilter(e.target.value)}>
                <option value="all">All Clubs</option>
                {clubs.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className={styles.filterItem}>
              <label className={styles.filterLabel}>Year</label>
              <select className={styles.select} value={yearFilter} onChange={e => setYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}>
                <option value="all">All Years</option>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <span className={styles.resultCount}>{filtered.length} items</span>
        </div>

        <motion.div layout className={styles.masonry}>
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div 
                key={item.id} 
                layoutId={`gallery-item-${item.id}`}
                className={`${styles.masonryItem} ${i % 5 === 0 ? styles.tall : ''} ${i % 7 === 0 ? styles.wide : ''}`} 
                style={{ background: item.color }}
                onClick={() => setSelectedItem(item)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ scale: 0.98 }}
              >
                <div className={styles.placeholder}>
                  {item.type === 'video' ? <Play size={48} /> : <ImageIcon size={48} />}
                </div>
                
                {item.type === 'video' && (
                  <div className={styles.playIcon}><Play size={24} fill="white" /></div>
                )}
                
                <div className={styles.overlay}>
                  <span className={styles.overlayClub}>{item.clubName}</span>
                  <span className={styles.overlayTitle}>{item.title}</span>
                  <span className={styles.overlayDesc}>{item.description}</span>
                  <span className={styles.overlayDate}>{new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              className={styles.modalContent}
              layoutId={`gallery-item-${selectedItem.id}`}
              onClick={e => e.stopPropagation()}
            >
              <button className={styles.modalClose} onClick={() => setSelectedItem(null)}>
                <X size={24} />
              </button>
              
              <div className={styles.modalVisual} style={{ background: selectedItem.color }}>
                {selectedItem.type === 'video' ? <Play size={80} color="rgba(255,255,255,0.5)" /> : <ImageIcon size={80} color="rgba(255,255,255,0.5)" />}
              </div>
              
              <div className={styles.modalInfo}>
                <span className={styles.modalClub}>{selectedItem.clubName}</span>
                <h2 className={styles.modalTitle}>{selectedItem.title}</h2>
                <p className={styles.modalDesc}>{selectedItem.description}</p>
                <span className={styles.modalDate}>{new Date(selectedItem.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
