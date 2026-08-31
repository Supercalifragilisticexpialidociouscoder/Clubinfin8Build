import Link from 'next/link';
import { ArrowRight, Megaphone, Building2, AlertCircle } from 'lucide-react';
import { announcements } from '@/data/announcements';
import styles from './AnnouncementsPreview.module.css';

export default function AnnouncementsPreview() {
  const recent = announcements.slice(0, 4);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Latest Announcements</h2>
            <p className={styles.subtitle}>Stay updated with the latest news from clubs and the institution.</p>
          </div>
          <Link href="/announcements" className={styles.viewAll}>
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className={styles.grid}>
          {recent.map((ann) => (
            <div key={ann.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={`${styles.typeIcon} ${styles[ann.type]}`}>
                  {ann.type === 'club' ? <Megaphone size={16} /> : <Building2 size={16} />}
                </div>
                <div className={styles.cardMeta}>
                  <span className={styles.source}>{ann.clubName || 'Institution'}</span>
                  <span className={styles.date}>
                    {new Date(ann.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                {ann.priority !== 'normal' && (
                  <span className={`${styles.priority} ${styles[ann.priority]}`}>
                    <AlertCircle size={12} />
                    {ann.priority}
                  </span>
                )}
              </div>
              <h3 className={styles.cardTitle}>{ann.title}</h3>
              <p className={styles.cardContent}>{ann.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
