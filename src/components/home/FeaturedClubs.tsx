import Link from 'next/link';
import { ArrowRight, Users, Calendar, Code, Cpu, Brain, Shield, Globe, BarChart3, Palette, Cloud } from 'lucide-react';
import { clubs } from '@/data/clubs';
import { clubThemes } from '@/app/clubs/clubThemes';
import styles from './FeaturedClubs.module.css';
import TiltCard from '@/components/ui/TiltCard';
import RevealWrapper from '@/components/ui/RevealWrapper';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  Code, Cpu, Brain, Shield, Globe, BarChart3, Palette, Cloud,
};

export default function FeaturedClubs() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Our 8 Technology Clubs</h2>
            <p className={styles.subtitle}>
              Each club focuses on a specialized domain, offering workshops, competitions, and hands-on projects.
            </p>
          </div>
          <Link href="/clubs" className={styles.viewAll}>
            View All Clubs <ArrowRight size={16} />
          </Link>
        </div>
        <RevealWrapper delay={0.2} className={styles.grid}>
          {clubs.map((club) => {
            const IconComp = iconMap[club.icon] || Code;
            const theme = clubThemes[club.slug] || { primary: '#5B8CFF', secondary: '#00E5FF' };
            
            return (
              <TiltCard key={club.id}>
                <Link 
                  href={`/clubs/${club.slug}`} 
                  className={styles.card}
                  style={{ '--theme-primary': theme.primary, '--theme-secondary': theme.secondary } as React.CSSProperties}
                >
                  <div className={styles.cardBanner}>
                    <div className={styles.cardIcon}>
                      <IconComp size={28} />
                    </div>
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{club.name}</h3>
                    <p className={styles.cardTagline}>{club.tagline}</p>
                    <p className={styles.cardDesc}>{club.description}</p>
                    <div className={styles.cardMeta}>
                      <span className={styles.metaItem}>
                        <Users size={14} /> {club.memberCount} members
                      </span>
                      <span className={styles.metaItem}>
                        <Calendar size={14} /> {club.eventsCount} events
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            );
          })}
        </RevealWrapper>
      </div>
    </section>
  );
}
