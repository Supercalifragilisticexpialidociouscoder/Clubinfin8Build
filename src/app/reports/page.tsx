import { FileText, Calendar, Users, ExternalLink } from 'lucide-react';
import { reports } from '@/data/reports';
import styles from './page.module.css';

export const metadata = { title: 'Activity Reports — Club Infin8' };

export default function ReportsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}><div className={styles.container}><h1 className={styles.pageTitle}>Activity Reports</h1><p className={styles.pageSubtitle}>Detailed reports from events conducted by our clubs.</p></div></div>
      <div className={styles.container}>
        <div className={styles.grid}>
          {reports.map(rpt => (
            <div key={rpt.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}><FileText size={20} /></div>
                <span className={`${styles.status} ${styles[rpt.status]}`}>{rpt.status}</span>
              </div>
              <h3 className={styles.cardTitle}>{rpt.eventTitle}</h3>
              <div className={styles.meta}><span className={styles.metaItem}><Calendar size={14} />{new Date(rpt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span><span className={styles.metaItem}><Users size={14} />{rpt.attendees} attendees</span></div>
              <span className={styles.club}>{rpt.clubName}</span>
              <p className={styles.summary}>{rpt.summary}</p>
              <div className={styles.highlights}><h4 className={styles.hlTitle}>Highlights</h4><ul>{rpt.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul></div>
              <button className={styles.viewBtn}><ExternalLink size={14} /> View Full Report</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
