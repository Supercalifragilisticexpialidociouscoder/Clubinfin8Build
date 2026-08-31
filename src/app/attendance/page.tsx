'use client';
import { QrCode, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './page.module.css';

// Mapped data to simulate a student's personal view
const mockActivity = [
  { event: 'Code Sprint 3.0', date: '2026-07-15', club: 'CodeCraft', status: 'present' },
  { event: 'Full-Stack Web Dev Bootcamp - Day 1', date: '2026-07-28', club: 'WebWeave', status: 'present' },
  { event: 'Data Viz Challenge', date: '2026-07-20', club: 'DataVerse', status: 'absent' },
  { event: 'Design Thinking Workshop', date: '2026-07-18', club: 'PixelForge', status: 'present' },
  { event: 'Cloud Deployment Challenge', date: '2026-07-25', club: 'CloudOps', status: 'present' },
  { event: 'Web Security Workshop', date: '2026-07-03', club: 'CyberShield', status: 'present' },
];

export default function AttendancePage() {
  const totalEvents = mockActivity.length;
  const attendedEvents = mockActivity.filter(a => a.status === 'present').length;
  const percentage = Math.round((attendedEvents / totalEvents) * 100);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>YOUR ATTENDANCE</h1>
          <p className={styles.pageSubtitle}>Track your engagement and participation across Club Infin8 events.</p>
        </div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.dashboardGrid}>
          
          <div className={`${styles.card} ${styles.overallCard}`}>
            <h2 className={styles.cardTitle}>Overall Attendance</h2>
            
            <div className={styles.progressCircle}>
              {/* Simple CSS-based circular ring for the visual */}
              <svg width="160" height="160" viewBox="0 0 160 160" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
                <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                <motion.circle 
                  cx="80" cy="80" r="70" 
                  fill="none" 
                  stroke="#5B8CFF" 
                  strokeWidth="12"
                  strokeDasharray="439.8"
                  initial={{ strokeDashoffset: 439.8 }}
                  animate={{ strokeDashoffset: 439.8 - (439.8 * percentage) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className={styles.progressValue}>{percentage}%</span>
              </div>
            </div>
            
            <p className={styles.progressLabel}>You attended {attendedEvents} of {totalEvents} events</p>

            <div className={styles.qrSection}>
              <button className={styles.qrBtn} disabled>
                <QrCode size={18} /> Scan Event QR
              </button>
              <span className={styles.qrNote}>Available only during live events</span>
            </div>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Recent Activity</h2>
            <div className={styles.activityList}>
              {mockActivity.map((activity, index) => (
                <motion.div 
                  key={index} 
                  className={styles.activityItem}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className={`${styles.activityIcon} ${activity.status === 'present' ? styles.iconPresent : styles.iconAbsent}`}>
                    {activity.status === 'present' ? <CheckCircle size={24} /> : <XCircle size={24} />}
                  </div>
                  
                  <div className={styles.activityDetails}>
                    <h3 className={styles.activityEvent}>{activity.event}</h3>
                    <span className={styles.activityClub}>{activity.club}</span>
                  </div>
                  
                  <div className={styles.activityDate}>
                    <span className={styles.dateDay}>{new Date(activity.date).getDate()}</span>
                    <span className={styles.dateMonth}>{new Date(activity.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
