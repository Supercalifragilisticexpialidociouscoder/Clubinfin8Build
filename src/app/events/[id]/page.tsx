import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, MapPin, Users, Calendar, CheckCircle, AlertCircle, User } from 'lucide-react';
import { events, getEventById } from '@/data/events';
import styles from './page.module.css';

export function generateStaticParams() { return events.map(e => ({ id: e.id })); }

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) notFound();

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <Link href="/events" className={styles.back}><ArrowLeft size={16} /> All Events</Link>
          <div className={styles.bannerContent}>
            <span className={`${styles.statusBadge} ${styles[event.status]}`}>{event.status}</span>
            <span className={styles.eventType}>{event.type}</span>
          </div>
          <h1 className={styles.eventTitle}>{event.title}</h1>
          <p className={styles.eventClub}>Organized by {event.clubName}</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.main}>
            <section>
              <h2 className={styles.sectionTitle}>About This Event</h2>
              <p className={styles.desc}>{event.longDescription}</p>
            </section>

            {event.schedule && event.schedule.length > 0 && (
              <section>
                <h2 className={styles.sectionTitle}>Schedule</h2>
                <div className={styles.scheduleList}>
                  {event.schedule.map((item, i) => (
                    <div key={i} className={styles.scheduleItem}>
                      <span className={styles.scheduleTime}>{item.time}</span>
                      <span className={styles.scheduleActivity}>{item.activity}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {event.speakers && event.speakers.length > 0 && (
              <section>
                <h2 className={styles.sectionTitle}>Speakers</h2>
                <div className={styles.speakerList}>
                  {event.speakers.map((sp, i) => (
                    <div key={i} className={styles.speakerCard}>
                      <div className={styles.speakerAvatar}><User size={32} /></div>
                      <div className={styles.speakerName}>{sp.name}</div>
                      <div className={styles.speakerDesig}>{sp.designation}</div>
                      <div className={styles.speakerTopic}>{sp.topic}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {event.rules && event.rules.length > 0 && (
              <section>
                <h2 className={styles.sectionTitle}>Rules & Guidelines</h2>
                <div className={styles.rulesList}>
                  {event.rules.map((rule, i) => (
                    <div key={i} className={styles.ruleItem}>
                      <CheckCircle size={18} />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className={styles.sectionTitle}>Organizers</h2>
              <div className={styles.organizerList}>
                {event.organizers.map((org, i) => (
                  <div key={i} className={styles.organizerCard}>
                    <div className={styles.orgAvatar}>{org.name.charAt(0)}</div>
                    <div>
                      <div className={styles.orgName}>{org.name}</div>
                      <div className={styles.orgRole}>{org.role}</div>
                      <div className={styles.orgContact}>{org.contact}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.regCard}>
              <h3 className={styles.regTitle}>Registration</h3>
              
              <div className={styles.regInfo}>
                <div className={styles.regRow}>
                  <Calendar size={18} />
                  <div>
                    <span className={styles.regLabel}>Date</span>
                    <span className={styles.regValue}>
                      {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
                <div className={styles.regRow}>
                  <Clock size={18} />
                  <div>
                    <span className={styles.regLabel}>Time</span>
                    <span className={styles.regValue}>{event.time}</span>
                  </div>
                </div>
                <div className={styles.regRow}>
                  <MapPin size={18} />
                  <div>
                    <span className={styles.regLabel}>Venue</span>
                    <span className={styles.regValue}>{event.venue}</span>
                  </div>
                </div>
                <div className={styles.regRow}>
                  <Users size={18} />
                  <div>
                    <span className={styles.regLabel}>Participants</span>
                    <span className={styles.regValue}>{event.participantCount} / {event.maxParticipants}</span>
                  </div>
                </div>
                <div className={styles.regRow}>
                  <AlertCircle size={18} />
                  <div>
                    <span className={styles.regLabel}>Eligibility</span>
                    <span className={styles.regValue}>{event.eligibility}</span>
                  </div>
                </div>
              </div>

              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: `${(event.participantCount / event.maxParticipants) * 100}%` }} 
                />
              </div>
              <span className={styles.progressText}>
                {Math.round((event.participantCount / event.maxParticipants) * 100)}% filled
              </span>

              {event.registrationStatus === 'open' ? (
                <button className={styles.regBtn}>Register Now</button>
              ) : (
                <button className={styles.regBtnDisabled} disabled>
                  {event.registrationStatus === 'full' ? 'Registration Full' : 'Registration Closed'}
                </button>
              )}
            </div>

            <div className={styles.tagsCard}>
              <h3 className={styles.tagTitle}>Tags</h3>
              <div className={styles.tags}>
                {event.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
