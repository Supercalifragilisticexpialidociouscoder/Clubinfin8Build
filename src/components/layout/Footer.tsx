import Link from 'next/link';
import { Infinity, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import styles from './Footer.module.css';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Explore Clubs', href: '/clubs' },
  { label: 'Events', href: '/events' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Announcements', href: '/announcements' },
];

const clubLinks = [
  { label: 'Technical Club', href: '/clubs/technical-club' },
  { label: 'Innovation & Ent.', href: '/clubs/innovation-entrepreneurship-club' },
  { label: 'Media Club', href: '/clubs/media-club' },
  { label: 'Sports Club', href: '/clubs/sports-club' },
  { label: 'Financial Literacy', href: '/clubs/financial-literacy-club' },
  { label: 'Cultural Club', href: '/clubs/cultural-club' },
  { label: 'Women Empowerment', href: '/clubs/women-empowerment-club' },
  { label: 'Film Club', href: '/clubs/film-club' },
];

const portalLinks = [
  { label: 'Student Profile', href: '/profile' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Attendance', href: '/attendance' },
  { label: 'Resources', href: '/resources' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Analytics', href: '/analytics' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <Infinity size={24} strokeWidth={2.5} />
              </div>
              <div>
                <div className={styles.logoTitle}>Club Infin8</div>
                <div className={styles.logoSub}>Innovation Hub</div>
              </div>
            </div>
            <p className={styles.brandDesc}>
              The official club ecosystem fostering innovation, collaboration, and excellence across 8 student clubs.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <MapPin size={14} />
                <span>Club Infin8 Hub</span>
              </div>
              <div className={styles.contactItem}>
                <Mail size={14} />
                <span>contact@clubinfin8.edu</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={14} />
                <span>+91 40 1234 5678</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clubs */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Our Clubs</h4>
            <ul className={styles.linkList}>
              {clubLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Portals</h4>
            <ul className={styles.linkList}>
              {portalLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <div className={styles.externalLink}>
              <a href="#" className={styles.footerLink}>
                Infin8 Access <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Club Infin8. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/permissions" className={styles.bottomLink}>Permissions</Link>
            <span className={styles.divider}>·</span>
            <Link href="/resources" className={styles.bottomLink}>Resources</Link>
            <span className={styles.divider}>·</span>
            <Link href="/search" className={styles.bottomLink}>Search</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
