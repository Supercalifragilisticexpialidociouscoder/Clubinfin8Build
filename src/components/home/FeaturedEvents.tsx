import Link from 'next/link';
import { ArrowRight, MapPin, Clock, Users as UsersIcon } from 'lucide-react';
import { events } from '@/data/events';
import styles from './FeaturedEvents.module.css';
import TiltCard from '@/components/ui/TiltCard';
import RevealWrapper from '@/components/ui/RevealWrapper';

export default function FeaturedEvents() {
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Upcoming Events</h2>
            <p className={styles.subtitle}>
              Don&apos;t miss out on the latest events, workshops, and competitions across our clubs.
            </p>
          </div>
          <Link href="/events" className={styles.viewAll}>
            View All Events <ArrowRight size={16} />
          </Link>
        </div>
        <RevealWrapper delay={0.2} className={styles.grid}>
          {upcomingEvents.map((event) => (
            <TiltCard key={event.id}>
              <Link href={`/events/${event.id}`} className={styles.card}>
                <div className={styles.cardBanner}>
                  <div className={styles.bannerOverlay}>
                    <span className={styles.eventType}>{event.type}</span>
                  </div>
                  <div className={styles.dateBadge}>
                    <span className={styles.dateDay}>
                      {new Date(event.date).getDate()}
                    </span>
                    <span className={styles.dateMonth}>
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                  </div>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.clubTag}>{event.clubName}</div>
                  <h3 className={styles.cardTitle}>{event.title}</h3>
                  <p className={styles.cardDesc}>{event.description}</p>
                  <div className={styles.cardDetails}>
                    <div className={styles.detailItem}>
                      <Clock size={14} />
                      <span>{event.time}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <MapPin size={14} />
                      <span>{event.venue.split(',')[0]}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <UsersIcon size={14} />
                      <span>{event.participantCount}/{event.maxParticipants}</span>
                    </div>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={`${styles.regStatus} ${styles[event.registrationStatus]}`}>
                      {event.registrationStatus === 'open' ? 'Registration Open' : event.registrationStatus === 'full' ? 'Full' : 'Closed'}
                    </span>
                    <span className={styles.viewDetails}>
                      View Details <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </TiltCard>
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}
