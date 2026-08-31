import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { galleryItems } from '@/data/gallery';
import styles from './GalleryPreview.module.css';

export default function GalleryPreview() {
  const preview = galleryItems.slice(0, 6);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Gallery</h2>
            <p className={styles.subtitle}>Moments captured across events, workshops, and celebrations.</p>
          </div>
          <Link href="/gallery" className={styles.viewAll}>
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
        <div className={styles.grid}>
          {preview.map((item, i) => (
            <div
              key={item.id}
              className={`${styles.gridItem} ${i === 0 ? styles.gridItemLarge : ''}`}
            >
              <div className={styles.imageWrap} style={{ background: item.color }}>
                <div className={styles.placeholder}>
                  <span className={styles.placeholderIcon}>
                    {item.type === 'video' ? <Play size={32} /> : item.clubName.charAt(0)}
                  </span>
                </div>
                <div className={styles.overlay}>
                  <span className={styles.overlayClub}>{item.clubName}</span>
                  <span className={styles.overlayTitle}>{item.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
