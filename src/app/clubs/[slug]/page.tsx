import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Users, Calendar, Award, ArrowLeft, Code, Cpu, Brain, Shield, Globe, BarChart3, Palette, Cloud, CheckCircle, ArrowRight } from 'lucide-react';
import { clubs, getClubBySlug } from '@/data/clubs';
import { getEventsByClub } from '@/data/events';
import styles from './page.module.css';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = { Code, Cpu, Brain, Shield, Globe, BarChart3, Palette, Cloud };

export function generateStaticParams() {
  return clubs.map((club) => ({ slug: club.slug }));
}

export default async function ClubDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const club = getClubBySlug(slug);
  if (!club) notFound();

  const clubEvents = getEventsByClub(club.id);
  const IconComp = iconMap[club.icon] || Code;

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroBackground} style={{ background: club.gradient }} />
        <div className={styles.heroContent}>
          <Link href="/clubs" className={styles.backBtn}>
            <ArrowLeft size={16} /> All Clubs
          </Link>
          
          <div className={styles.heroIcon} style={{ color: club.color }}>
            <IconComp size={56} />
          </div>
          
          <h1 className={styles.clubName}>{club.name}</h1>
          <p className={styles.clubTagline}>{club.tagline}</p>
          
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.statValue}>{club.memberCount}</span>
              <span className={styles.statLabel}><Users size={14} /> Members</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.statValue}>{club.eventsCount}</span>
              <span className={styles.statLabel}><Calendar size={14} /> Events</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.statValue}>{club.achievements.length}</span>
              <span className={styles.statLabel}><Award size={14} /> Awards</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.statValue}>{club.foundedYear}</span>
              <span className={styles.statLabel}>Founded</span>
            </div>
          </div>
        </div>
      </header>

      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.mainContent}>
            
            <section>
              <h2 className={styles.sectionTitle}>Mission & Vision</h2>
              <p className={styles.aboutText}>{club.longDescription}</p>
            </section>

            <section>
              <h2 className={styles.sectionTitle}>Key Objectives</h2>
              <div className={styles.objectivesGrid}>
                {club.objectives.map((obj, i) => (
                  <div key={i} className={styles.objectiveCard}>
                    <CheckCircle size={20} className={styles.objectiveIcon} />
                    <p>{obj}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className={styles.sectionTitle}>Timeline of Activities</h2>
              <div className={styles.timeline}>
                {club.recentActivities.map((act, i) => (
                  <div key={i} className={styles.timelineItem}>
                    <div className={styles.timelineDot} style={{ borderColor: club.color }} />
                    <div className={styles.timelineDate}>
                      {new Date(act.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className={styles.timelineTitle}>{act.title}</div>
                    <div className={styles.timelineType}>{act.type}</div>
                  </div>
                ))}
              </div>
            </section>

            {clubEvents.length > 0 && (
              <section>
                <h2 className={styles.sectionTitle}>Upcoming Events</h2>
                <div className={styles.eventsGrid}>
                  {clubEvents.map(evt => (
                    <Link key={evt.id} href={`/events/${evt.id}`} className={styles.eventCard}>
                      <div className={styles.eventMeta}>
                        <span className={`${styles.eventStatus} ${styles[evt.status]}`}>{evt.status}</span>
                        <span className={styles.eventDate}>
                          {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <h3 className={styles.eventTitle}>{evt.title}</h3>
                      <p className={styles.eventDesc}>{evt.description}</p>
                      <div className={styles.eventLink}>View Details <ArrowRight size={14} /></div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

          </div>

          <aside className={styles.sidebar}>
            <div className={styles.sideWidget}>
              <h3 className={styles.widgetTitle}>Faculty Coordinators</h3>
              <div className={styles.teamList}>
                {club.facultyCoordinators.map((fc, i) => (
                  <div key={i} className={styles.teamMember}>
                    <div className={styles.avatar} style={{ background: club.gradient }}>
                      {fc.name.charAt(0)}
                    </div>
                    <div>
                      <div className={styles.memberName}>{fc.name}</div>
                      <div className={styles.memberRole}>{fc.designation}</div>
                      <div className={styles.memberDept}>{fc.department}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.sideWidget}>
              <h3 className={styles.widgetTitle}>Student Leads</h3>
              <div className={styles.teamList}>
                {club.studentLeads.map((sl, i) => (
                  <div key={i} className={styles.teamMember}>
                    <div className={styles.avatar} style={{ background: `linear-gradient(135deg, ${club.color}, rgba(0,0,0,0.5))` }}>
                      {sl.name.charAt(0)}
                    </div>
                    <div>
                      <div className={styles.memberName}>{sl.name}</div>
                      <div className={styles.memberRole}>{sl.role}</div>
                      <div className={styles.memberDept}>Year {sl.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
