'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Search, Infinity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Clubs',
    href: '/clubs',
    children: [
      { label: 'Explore All Clubs', href: '/clubs' },
      { label: 'Technical Club', href: '/clubs/technical-club' },
      { label: 'Innovation & Ent.', href: '/clubs/innovation-entrepreneurship-club' },
      { label: 'Media Club', href: '/clubs/media-club' },
      { label: 'Sports Club', href: '/clubs/sports-club' },
      { label: 'Financial Literacy', href: '/clubs/financial-literacy-club' },
      { label: 'Cultural Club', href: '/clubs/cultural-club' },
      { label: 'Women Empowerment', href: '/clubs/women-empowerment-club' },
      { label: 'Film Club', href: '/clubs/film-club' },
    ],
  },
  { label: 'Events', href: '/events' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Gallery', href: '/gallery' },
  {
    label: 'More',
    href: '#',
    children: [
      { label: 'Announcements', href: '/announcements' },
      { label: 'Activity Reports', href: '/reports' },
      { label: 'Resources', href: '/resources' },
      { label: 'Calendar', href: '/calendar' },
      { label: 'Certificates', href: '/certificates' },
      { label: 'Analytics', href: '/analytics' },
    ],
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <Infinity size={28} strokeWidth={2.5} />
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>Club Infin8</span>
              <span className={styles.logoSubtitle}>Innovation Hub</span>
            </div>
          </Link>

          <div className={styles.desktopNav} onMouseLeave={() => setHoveredNav(null)}>
            {navLinks.map((link) => (
              <div
                key={link.label}
                className={styles.navItem}
                onMouseEnter={() => {
                  link.children && setActiveDropdown(link.label);
                  setHoveredNav(link.label);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link href={link.href} className={`${styles.navLink} relative`}>
                  {link.label}
                  {link.children && <ChevronDown size={14} className={styles.chevron} />}
                  {hoveredNav === link.label && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      style={{ bottom: '-4px', background: 'var(--color-primary)' }}
                    />
                  )}
                </Link>
                <AnimatePresence>
                  {link.children && activeDropdown === link.label && (
                    <motion.div 
                      className={styles.dropdown}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      style={{ transformOrigin: 'top center' }}
                    >
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} className={styles.dropdownLink}>
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="/search" className={styles.searchBtn} aria-label="Search">
              <Search size={20} />
            </Link>
            <Link href="/profile" className={styles.profileBtn}>
              Portal
            </Link>
            <button
              className={styles.mobileToggle}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        <div className={styles.mobileMenuContent}>
          {navLinks.map((link) => (
            <div key={link.label} className={styles.mobileNavItem}>
              <Link
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => !link.children && setMobileOpen(false)}
              >
                {link.label}
              </Link>
              {link.children && (
                <div className={styles.mobileSubMenu}>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={styles.mobileSubLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className={styles.mobileActions}>
            <Link href="/search" className={styles.mobileActionBtn} onClick={() => setMobileOpen(false)}>
              Search
            </Link>
            <Link href="/profile" className={styles.mobileActionBtn} onClick={() => setMobileOpen(false)}>
              Student Portal
            </Link>
            <Link href="/coordinator" className={styles.mobileActionBtn} onClick={() => setMobileOpen(false)}>
              Coordinator Portal
            </Link>
            <Link href="/admin" className={styles.mobileActionBtn} onClick={() => setMobileOpen(false)}>
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
