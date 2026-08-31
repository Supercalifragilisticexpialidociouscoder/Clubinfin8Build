'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { events } from '@/data/events';
import { clubThemes } from '@/app/clubs/clubThemes';
import styles from './page.module.css';

export default function EventsPage() {
  const [tab, setTab] = useState<'upcoming' | 'ongoing' | 'completed'>('upcoming');
  const filtered = events.filter(e => e.status === tab);
  
  // Find a featured event (e.g., first upcoming event)
  const featuredEvent = events.find(e => e.status === 'upcoming') || events[0];
  const featuredTheme = featuredEvent ? (clubThemes[featuredEvent.clubId] || { primary: '#5B8CFF' }) : null;

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroBackground} />
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={styles.pageTitle}>Events Portal</h1>
            <p className={styles.pageSubtitle}>Discover workshops, competitions, summits, and hackathons across all 8 clubs.</p>
          </motion.div>

          {featuredEvent && featuredTheme && (
            <motion.div 
              className={styles.featuredEvent}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ '--event-color': featuredTheme.primary } as React.CSSProperties}
            >
              <div className={styles.featuredVisual}>
                <div className={styles.featuredDateBadge}>
                  <span className={styles.featuredBadge}>Featured</span>
                  <div style={{ marginTop: 'auto', paddingTop: '4rem' }}>
                    <span className={styles.featuredDate}>{new Date(featuredEvent.date).getDate()}</span>
                    <span className={styles.featuredMonth}>{new Date(featuredEvent.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                  </div>
                </div>
              </div>
              <div className={styles.featuredContent}>
                <span className={styles.featuredClub}>{featuredEvent.clubName}</span>
                <h2 className={styles.featuredTitle}>{featuredEvent.title}</h2>
                <p className={styles.featuredDesc}>{featuredEvent.description}</p>
                <div className={styles.featuredMeta}>
                  <div className={styles.metaItem}><Clock size={16} />{featuredEvent.time}</div>
                  <div className={styles.metaItem}><MapPin size={16} />{featuredEvent.venue.split(',')[0]}</div>
                </div>
                <Link href={`/events/${featuredEvent.id}`} className={styles.featuredBtn}>
                  Explore Event <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </header>

      <div className={styles.container}>
        <div className={styles.tabsWrapper}>
          <div className={styles.tabs}>
            {(['upcoming', 'ongoing', 'completed'] as const).map(t => (
              <button 
                key={t} 
                className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`} 
                onClick={() => setTab(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
                <span className={styles.tabCount}>{events.filter(e => e.status === t).length}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className={styles.eventList}>
          <AnimatePresence mode="popLayout">
            {filtered.map((event, index) => {
              const theme = clubThemes[event.clubId] || { primary: '#5B8CFF' };
              return (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link 
                    href={`/events/${event.id}`} 
                    className={styles.eventRow}
                    style={{ '--event-color': theme.primary } as React.CSSProperties}
                  >
                    <div className={styles.rowDate}>
                      <span className={styles.day}>{new Date(event.date).getDate()}</span>
                      <span className={styles.month}>{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                    </div>
                    
                    <div className={styles.rowContent}>
                      <span className={styles.rowClub}>{event.clubName}</span>
                      <h3 className={styles.rowTitle}>{event.title}</h3>
                      <div className={styles.rowMeta}>
                        <span className={styles.metaItem}><Clock size={14} />{event.time}</span>
                        <span className={styles.metaItem}><MapPin size={14} />{event.venue.split(',')[0]}</span>
                      </div>
                    </div>

                    <div className={styles.rowAction}>
                      <span className={`${styles.statusBadge} ${styles[event.registrationStatus]}`}>
                        {event.registrationStatus === 'open' ? 'Reg Open' : event.registrationStatus === 'full' ? 'Full' : 'Closed'}
                      </span>
                      <span className={styles.viewDetailsBtn}>View Event <ArrowRight size={14} /></span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No {tab} events at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
