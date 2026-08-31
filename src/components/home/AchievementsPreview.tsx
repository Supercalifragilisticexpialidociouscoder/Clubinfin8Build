import Link from 'next/link';
import { ArrowRight, Trophy, Medal, Award } from 'lucide-react';
import { achievements } from '@/data/achievements';
import styles from './AchievementsPreview.module.css';

const categoryIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  hackathon: Trophy,
  competition: Medal,
  award: Award,
  certification: Award,
  research: Award,
};

export default function AchievementsPreview() {
  const recent = achievements.slice(0, 4);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Recent Achievements</h2>
            <p className={styles.subtitle}>Celebrating excellence across hackathons, competitions, and certifications.</p>
          </div>
          <Link href="/achievements" className={styles.viewAll}>
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className={styles.timeline}>
          {recent.map((ach, i) => {
            const IconComp = categoryIcons[ach.category] || Trophy;
            return (
              <div key={ach.id} className={styles.timelineItem}>
                <div className={styles.timelineLine}>
                  <div className={styles.timelineDot}>
                    <IconComp size={16} />
                  </div>
                  {i < recent.length - 1 && <div className={styles.timelineConnector} />}
                </div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineMeta}>
                    <span className={styles.timelineClub}>{ach.clubName}</span>
                    <span className={styles.timelineDate}>
                      {new Date(ach.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className={styles.timelineTitle}>{ach.title}</h3>
                  <p className={styles.timelineDesc}>{ach.description}</p>
                  {ach.position && (
                    <span className={styles.position}>{ach.position}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
