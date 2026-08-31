import Link from 'next/link';
import { ShieldAlert, Key, Lock, ArrowRight, ExternalLink } from 'lucide-react';
import styles from './page.module.css';

export const metadata = { title: 'Permissions — Club Infin8' };

export default function PermissionsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}><div className={styles.container}><h1 className={styles.pageTitle}>Access & Permissions</h1><p className={styles.pageSubtitle}>Information about the Infin8 Access integration.</p></div></div>
      <div className={styles.container}>
        <div className={styles.contentBox}>
          <div className={styles.iconWrap}><ShieldAlert size={48} /></div>
          <h2 className={styles.title}>Infin8 Access Required</h2>
          <p className={styles.desc}>Certain features of the Club Infin8 ecosystem require elevated permissions managed by the centralized Infin8 Access system.</p>
          
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.fIcon}><Key size={24} /></div>
              <h3 className={styles.fTitle}>Student Login</h3>
              <p className={styles.fDesc}>Register for events, track attendance, and download certificates.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.fIcon}><Lock size={24} /></div>
              <h3 className={styles.fTitle}>Coordinator Portal</h3>
              <p className={styles.fDesc}>Manage events, approve registrations, and publish announcements.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.fIcon}><ShieldAlert size={24} /></div>
              <h3 className={styles.fTitle}>Admin Dashboard</h3>
              <p className={styles.fDesc}>System-wide configuration, access control, and master reports.</p>
            </div>
          </div>

          <div className={styles.infoAlert}>
            <strong>Note:</strong> As per security policies, Infin8 Access functionality is maintained in a separate secure environment. Please login via the official portal to access these features.
          </div>

          <div className={styles.actions}>
            <button className={styles.primaryBtn} disabled>Login to Infin8 Access <ExternalLink size={16} /></button>
            <Link href="/" className={styles.secondaryBtn}>Return Home <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
