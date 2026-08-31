'use client';
import { useState } from 'react';
import { Search, Award, CheckCircle, Search as SearchIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import Link from 'next/link';

const mockCertificates = [
  { id: 'INF8-2026-001', name: 'Arjun Reddy', event: 'Code Sprint 3.0', type: 'Winner', date: '2026-07-15', club: 'CodeCraft', status: 'valid' as const },
  { id: 'INF8-2026-045', name: 'Sai Pranav', event: 'Kaggle CIFAR-100', type: 'Achievement', date: '2026-04-10', club: 'Neural Nexus', status: 'valid' as const },
  { id: 'INF8-2026-089', name: 'Priya Menon', event: 'HackWithInfy 2026', type: 'Achievement', date: '2026-01-10', club: 'CodeCraft', status: 'valid' as const },
];

export default function CertificatesPage() {
  const [query, setQuery] = useState('');
  const [filteredCerts, setFilteredCerts] = useState(mockCertificates);

  const handleSearch = () => {
    if (!query.trim()) {
      setFilteredCerts(mockCertificates);
      return;
    }
    const filtered = mockCertificates.filter(c => 
      c.id.toLowerCase().includes(query.toLowerCase()) || 
      c.event.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCerts(filtered);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>MY CERTIFICATES</h1>
          <p className={styles.pageSubtitle}>Your official archive of achievements, verified by Club Infin8.</p>
          
          <div className={styles.summaryBadge}>
            <span className={styles.summaryCount}>{mockCertificates.length}</span>
            <span className={styles.summaryLabel}>Total Certificates</span>
          </div>
        </div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.searchSection}>
          <div className={styles.searchBar}>
            <SearchIcon size={20} className={styles.searchIcon} />
            <input 
              className={styles.searchInput} 
              placeholder="Search by ID or Event Name..." 
              value={query} 
              onChange={e => {
                setQuery(e.target.value);
                if (e.target.value === '') setFilteredCerts(mockCertificates);
              }} 
              onKeyDown={e => e.key === 'Enter' && handleSearch()} 
            />
            <button className={styles.searchBtn} onClick={handleSearch}>Search</button>
          </div>
        </div>

        {filteredCerts.length > 0 ? (
          <div className={styles.archiveGrid}>
            {filteredCerts.map((cert, index) => (
              <motion.div 
                key={cert.id}
                className={styles.certCard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div>
                  <div className={styles.certHeader}>
                    <span>No. {cert.id}</span>
                  </div>
                  <div className={styles.certClub}>{cert.club}</div>
                  <h3 className={styles.certEvent}>{cert.event}</h3>
                  <div className={styles.certType}>For: {cert.type}</div>
                </div>

                <div className={styles.certFooter}>
                  <div className={styles.certDate}>{new Date(cert.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                  <div className={styles.verifiedBadge}>
                    <CheckCircle size={14} /> Verified
                  </div>
                </div>
                
                <div className={styles.viewBtn}>
                  <button className={styles.viewBtnInner}>View Original</button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h3 className={styles.emptyTitle}>No Certificates Found</h3>
            <p className={styles.emptyDesc}>We couldn't find any certificates matching "{query}".</p>
            <button className={styles.exploreBtn} onClick={() => { setQuery(''); setFilteredCerts(mockCertificates); }}>Clear Search</button>
          </div>
        )}
      </div>
    </div>
  );
}
