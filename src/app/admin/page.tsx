import Link from 'next/link';
import { Lock, Settings, ArrowRight, ShieldAlert, Users, Database, Globe } from 'lucide-react';
import styles from './page.module.css';

export const metadata = { title: 'Admin Portal — Club Infin8' };

export default function AdminPortalPage() {
  return (
    <div className={styles.page}>
      <div className={styles.sidebar}>
        <div className={styles.brand}>
          <ShieldAlert size={24} className={styles.brandIcon} />
          <span>System Admin</span>
        </div>
        <nav className={styles.nav}>
          <div className={styles.navItem}><Settings size={18} /> Global Settings</div>
          <div className={styles.navItem}><Users size={18} /> Access Control</div>
          <div className={styles.navItem}><Database size={18} /> Master Data</div>
          <div className={styles.navItem}><Globe size={18} /> Portal Config</div>
        </nav>
      </div>
      <div className={styles.main}>
        <div className={styles.overlay}>
          <div className={styles.lockBox}>
            <div className={styles.lockIcon}><Lock size={40} /></div>
            <h2 className={styles.lockTitle}>Admin Access Required</h2>
            <p className={styles.lockDesc}>This area is strictly restricted to system administrators. Unauthorized access attempts are logged.</p>
            <Link href="/permissions" className={styles.loginBtn}>
              Verify Admin Credentials <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
