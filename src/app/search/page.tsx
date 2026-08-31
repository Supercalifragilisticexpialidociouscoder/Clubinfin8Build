'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search as SearchIcon, ArrowRight, Code, Calendar, Users, Trophy } from 'lucide-react';
import styles from './page.module.css';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}><div className={styles.container}><h1 className={styles.pageTitle}>Global Search</h1><p className={styles.pageSubtitle}>Find clubs, events, announcements, and resources.</p></div></div>
      <div className={styles.container}>
        <div className={styles.searchBox}>
          <SearchIcon size={24} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="What are you looking for?"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsSearching(e.target.value.length > 2);
            }}
          />
          {query.length > 0 && <button className={styles.clearBtn} onClick={() => { setQuery(''); setIsSearching(false); }}>Clear</button>}
        </div>

        {!isSearching ? (
          <div className={styles.suggestions}>
            <h3 className={styles.sectionTitle}>Popular Searches</h3>
            <div className={styles.tagCloud}>
              {['Hackathon', 'Web Development', 'RoboTech', 'Certificates', 'Upcoming Events', 'AI Workshop'].map(tag => (
                <button key={tag} className={styles.tag} onClick={() => { setQuery(tag); setIsSearching(true); }}>{tag}</button>
              ))}
            </div>
            
            <h3 className={styles.sectionTitle}>Browse by Category</h3>
            <div className={styles.catGrid}>
              <Link href="/clubs" className={styles.catCard}><Code size={24} /><span>Clubs</span></Link>
              <Link href="/events" className={styles.catCard}><Calendar size={24} /><span>Events</span></Link>
              <Link href="/achievements" className={styles.catCard}><Trophy size={24} /><span>Achievements</span></Link>
              <Link href="/members" className={styles.catCard}><Users size={24} /><span>Members</span></Link>
            </div>
          </div>
        ) : (
          <div className={styles.results}>
            <p className={styles.resultCount}>Found 4 results for "{query}"</p>
            
            <div className={styles.resultGroup}>
              <h3 className={styles.groupTitle}>Events</h3>
              <div className={styles.resultCard}>
                <div className={styles.resultInfo}>
                  <h4 className={styles.resultTitle}>Sample Event Result</h4>
                  <p className={styles.resultDesc}>Matches your search query in the description of this upcoming event.</p>
                </div>
                <button className={styles.viewBtn}><ArrowRight size={16} /></button>
              </div>
            </div>

            <div className={styles.resultGroup}>
              <h3 className={styles.groupTitle}>Clubs</h3>
              <div className={styles.resultCard}>
                <div className={styles.resultInfo}>
                  <h4 className={styles.resultTitle}>Sample Club Result</h4>
                  <p className={styles.resultDesc}>This club's domain matches your search query.</p>
                </div>
                <button className={styles.viewBtn}><ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
