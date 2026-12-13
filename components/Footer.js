'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useFeatures } from '@/context/FeatureContext';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { flags } = useFeatures();

  const socialLinks = [
    { name: 'Mikraid NG', handle: '@mikraidng', url: 'https://instagram.com/mikraidng' },
    { name: 'Wild Octopus', handle: '@wildoctopus_mikraid', url: 'https://instagram.com/wildoctopus_mikraid' },
    { name: 'Country Pride', handle: '@countrypride_mikraid', url: 'https://instagram.com/countrypride_mikraid' },
    { name: 'PULS Nutrition', handle: '@Pulsnutrition_nigeria', url: 'https://instagram.com/Pulsnutrition_nigeria' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.mainContainer}>
        {/* Brand Identity Column */}
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.logoPlaque} aria-label="Itulah Nigeria Limited Home">
            <Image
              src="/img/logo.png"
              alt="Itulah Nigeria Limited"
              width={150}
              height={50}
              className={styles.logoImg}
            />
          </Link>
          <p className={styles.brandDesc}>
            A diversified Nigerian enterprise committed to quality, innovation, and enduring business relationships across beverages &amp; spirits, flavours &amp; fragrances, and active nutrition.
          </p>
          <span className={styles.established}>Established January 1, 1989 &middot; Lagos, Nigeria</span>
        </div>

        {/* Navigation Column */}
        <div>
          <h3 className={styles.colTitle}>Corporate Navigation</h3>
          <ul className={styles.linksList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Itulah</Link></li>
            <li><Link href="/businesses">Our Businesses</Link></li>
            <li><Link href="/capabilities">Our Capabilities</Link></li>
            <li><Link href="/gallery">Visual Gallery</Link></li>
            <li><Link href="/blog">News &amp; Insights</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/quote">Business Enquiry &amp; Quote</Link></li>
          </ul>
        </div>

        {/* Business Divisions & Portals */}
        <div>
          <h3 className={styles.colTitle}>Business Divisions</h3>
          <ul className={styles.linksList}>
            <li><Link href="/products?cat=beverages">Beverages &amp; Spirits (Mikraid)</Link></li>
            <li><Link href="/products?cat=fragrance">Flavours &amp; Fragrances</Link></li>
            <li><Link href="/products?cat=nutrition">Sports Nutrition (PULS)</Link></li>
            <li><Link href="/products">Complete Product Catalogue</Link></li>
            {flags.feature_auth && (
              <li><Link href="/login">Customer Sign In</Link></li>
            )}
            {flags.feature_dashboard && (
              <li><Link href="/account">Customer Portal</Link></li>
            )}
            <li><Link href="/admin/login">CMS Administration</Link></li>
          </ul>
        </div>

        {/* Head Office & Verified Social Channels */}
        <div>
          <h3 className={styles.colTitle}>Lagos Head Office</h3>
          <ul className={styles.contactList}>
            <li>
              <span className={styles.contactLabel}>Address</span>
              <p className={styles.contactValue}>
                Plot 4, Block 11, Prince Adesoji Ajose Street, Ogudu Phase 2, Lagos, Nigeria
              </p>
            </li>
            <li>
              <span className={styles.contactLabel}>Telephone</span>
              <p className={styles.contactValue}>
                <a href="tel:+2348079635408">+234 807 963 5408</a>
                <br />
                <a href="tel:+2348124491283">+234 812 449 1283</a>
              </p>
            </li>
            <li>
              <span className={styles.contactLabel}>Official Email</span>
              <p className={styles.contactValue}>
                <a href="mailto:Info@itulahng.com">Info@itulahng.com</a>
              </p>
            </li>
          </ul>

          <div className={styles.socialGrid}>
            <span className={styles.contactLabel}>Verified Brand Channels</span>
            {socialLinks.map((link) => (
              <a
                key={link.handle}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span>{link.name}</span>
                <span className={styles.socialHandle}>{link.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            &copy; {currentYear} Itulah Nigeria Limited. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <span className={styles.divider} aria-hidden="true">|</span>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
