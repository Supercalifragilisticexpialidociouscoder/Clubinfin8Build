import Link from 'next/link';
import { Lock, ShieldCheck, ArrowRight, LayoutDashboard, Calendar, Users, Megaphone, FileText } from 'lucide-react';
import styles from './page.module.css';

export const metadata = { title: 'Coordinator Portal — Club Infin8' };

export default function CoordinatorPortalPage() {
  return (
    <div className={styles.page}>
      <div className={styles.sidebar}>
        <div className={styles.brand}>
          <ShieldCheck size={24} className={styles.brandIcon} />
          <span>Coordinator</span>
        </div>
        <nav className={styles.nav}>
          <div className={styles.navItem}><LayoutDashboard size={18} /> Dashboard</div>
          <div className={styles.navItem}><Calendar size={18} /> Manage Events</div>
          <div className={styles.navItem}><Users size={18} /> Registrations</div>
          <div className={styles.navItem}><Megaphone size={18} /> Announcements</div>
          <div className={styles.navItem}><FileText size={18} /> Generate Reports</div>
        </nav>
      </div>
      <div className={styles.main}>
        <div className={styles.overlay}>
          <div className={styles.lockBox}>
            <div className={styles.lockIcon}><Lock size={40} /></div>
            <h2 className={styles.lockTitle}>Portal Locked</h2>
            <p className={styles.lockDesc}>The Coordinator Portal requires authentication via Infin8 Access. Only authorized faculty and student leads can access this area.</p>
            <Link href="/permissions" className={styles.loginBtn}>
              Login with Infin8 Access <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
