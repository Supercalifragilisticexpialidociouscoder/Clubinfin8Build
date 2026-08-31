import Link from 'next/link';
import { User, Mail, BookOpen, Calendar, Award, Trophy, Clock } from 'lucide-react';
import { mockStudentProfile } from '@/data/members';
import styles from './page.module.css';

export const metadata = { title: 'Student Profile — Club Infin8' };

export default function ProfilePage() {
  const student = mockStudentProfile;
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}><div className={styles.container}><h1 className={styles.pageTitle}>Student Profile</h1></div></div>
      <div className={styles.container}>
        <div className={styles.grid}>
          <aside className={styles.sidebar}>
            <div className={styles.profileCard}>
              <div className={styles.avatar} style={{ background: student.profileColor }}>{student.name.split(' ').map(n => n[0]).join('')}</div>
              <h2 className={styles.name}>{student.name}</h2>
              <p className={styles.roll}>{student.rollNumber}</p>
              <p className={styles.dept}>{student.department}</p>
              <p className={styles.year}>{student.year}</p>
              <div className={styles.contactInfo}><div className={styles.contactItem}><Mail size={14} />{student.email}</div></div>
            </div>
            <div className={styles.statsCard}>
              <div className={styles.statItem}><span className={styles.statValue}>{student.clubs.length}</span><span className={styles.statLabel}>Clubs</span></div>
              <div className={styles.statItem}><span className={styles.statValue}>{student.eventsAttended.length}</span><span className={styles.statLabel}>Events</span></div>
              <div className={styles.statItem}><span className={styles.statValue}>{student.certificates.length}</span><span className={styles.statLabel}>Certificates</span></div>
              <div className={styles.statItem}><span className={styles.statValue}>{student.achievements.length}</span><span className={styles.statLabel}>Awards</span></div>
            </div>
          </aside>
          <main className={styles.main}>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}><BookOpen size={18} /> Clubs Joined</h3>
              <div className={styles.clubList}>
                {student.clubs.map((c, i) => (
                  <Link key={i} href={`/clubs/${c.clubId}`} className={styles.clubItem}>
                    <div className={styles.clubInfo}><span className={styles.clubName}>{c.clubName}</span><span className={styles.clubRole}>{c.role}</span></div>
                    <span className={styles.clubJoined}>Since {new Date(c.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  </Link>
                ))}
              </div>
            </section>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}><Calendar size={18} /> Events</h3>
              <div className={styles.eventList}>
                {student.eventsAttended.map((e, i) => (
                  <div key={i} className={styles.eventItem}>
                    <span className={styles.eventName}>{e.eventTitle}</span>
                    <span className={styles.eventDate}>{new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className={`${styles.eventStatus} ${styles[e.status]}`}>{e.status}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}><Award size={18} /> Certificates</h3>
              <div className={styles.certList}>
                {student.certificates.map((c, i) => (
                  <div key={i} className={styles.certItem}>
                    <div className={styles.certIcon}><Award size={18} /></div>
                    <div className={styles.certInfo}><span className={styles.certTitle}>{c.title}</span><span className={styles.certEvent}>{c.eventName}</span><span className={styles.certDate}>{new Date(c.issuedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span></div>
                    <span className={styles.certType}>{c.type}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}><Trophy size={18} /> Achievements</h3>
              <div className={styles.achieveList}>
                {student.achievements.map((a, i) => (
                  <div key={i} className={styles.achieveItem}><Trophy size={16} />{a}</div>
                ))}
              </div>
            </section>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}><Clock size={18} /> Activity History</h3>
              <div className={styles.timeline}>
                {[...student.eventsAttended, ...student.certificates.map(c => ({ eventTitle: `Certificate: ${c.title}`, date: c.issuedDate, status: 'certificate' }))].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((item, i) => (
                  <div key={i} className={styles.timelineItem}>
                    <div className={styles.timelineDot} />
                    <div><span className={styles.timelineTitle}>{item.eventTitle}</span><span className={styles.timelineDate}>{new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
