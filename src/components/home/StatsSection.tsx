'use client';

import { Users, Calendar, Trophy, Award } from 'lucide-react';
import styles from './StatsSection.module.css';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import RevealWrapper from '@/components/ui/RevealWrapper';

const stats = [
  { icon: Users, value: 865, suffix: '+', label: 'Active Members', color: '#2E86AB' },
  { icon: Calendar, value: 141, suffix: '+', label: 'Events Conducted', color: '#E8A838' },
  { icon: Trophy, value: 52, suffix: '+', label: 'Awards Won', color: '#28A745' },
  { icon: Award, value: 1856, suffix: '+', label: 'Certificates Issued', color: '#7C3AED' },
];

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <RevealWrapper className={styles.grid} delay={0.2}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.card}>
              <div className={styles.iconWrap} style={{ background: `${stat.color}12`, color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <div className={styles.value}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}
