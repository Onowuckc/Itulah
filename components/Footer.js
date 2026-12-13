'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useFeatures } from '@/context/FeatureContext';
import styles from './Footer.module.css';

const SOCIAL_LINKS = [
  { name: 'Mikraid', handle: '@mikraidng', url: 'https://instagram.com/mikraidng' },
  { name: 'Wild Octopus', handle: '@wildoctopus_mikraid', url: 'https://instagram.com/wildoctopus_mikraid' },
  { name: 'Country Pride', handle: '@countrypride_mikraid', url: 'https://instagram.com/countrypride_mikraid' },
  { name: 'PULS Nutrition', handle: '@Pulsnutrition_nigeria', url: 'https://instagram.com/Pulsnutrition_nigeria' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { flags } = useFeatures();

  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className={styles.upper}>
        <div className={styles.upperInner}>
          <p className={styles.upperStatement}>
            A legacy of quality.
            <br />
            A future of partnership.
          </p>
          <div className={styles.upperAction}>
            <span>Commercial enquiries</span>
            <Link href="/contact">
              Speak with our team <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logoPlaque} aria-label="Itulah Nigeria Limited home">
              <Image
                src="/img/logo.png"
                alt="Itulah Nigeria Limited"
                width={146}
                height={49}
                className={styles.logo}
              />
            </Link>
            <p className={styles.brandText}>
              A diversified Nigerian enterprise committed to quality, innovation and enduring
              business relationships across beverages, fragrances and active nutrition.
            </p>
            <p className={styles.established}>Established 1 January 1989 &middot; Lagos, Nigeria</p>
          </div>

          <nav className={styles.column} aria-label="Footer navigation">
            <h2 className={styles.columnTitle}>Navigate</h2>
            <ul className={styles.linkList}>
              <li><Link href="/about">About Itulah</Link></li>
              <li><Link href="/businesses">Our Businesses</Link></li>
              <li><Link href="/capabilities">Capabilities</Link></li>
              <li><Link href="/products">Portfolio</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/blog">News &amp; Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Divisions</h2>
            <ul className={styles.linkList}>
              <li><Link href="/businesses#beverages">Beverages &amp; Spirits</Link></li>
              <li><Link href="/businesses#fragrances">Flavours &amp; Fragrances</Link></li>
              <li><Link href="/businesses#nutrition">Active Nutrition</Link></li>
              <li><Link href="/quote">Request a Quote</Link></li>
              {flags.feature_auth && <li><Link href="/login">Client Sign In</Link></li>}
              <li><Link href="/admin/login">CMS Administration</Link></li>
            </ul>
          </div>

          <div className={`${styles.column} ${styles.contactColumn}`}>
            <h2 className={styles.columnTitle}>Head Office</h2>
            <address className={styles.address}>
              Plot 4, Block 11,
              <br />
              Prince Adesoji Ajose Street,
              <br />
              Ogudu Phase 2, Lagos, Nigeria
            </address>
            <div className={styles.contactLinks}>
              <a href="tel:+2348079635408">+234 807 963 5408</a>
              <a href="tel:+2348124491283">+234 812 449 1283</a>
              <a href="mailto:Info@itulahng.com">Info@itulahng.com</a>
            </div>

            <div className={styles.socials}>
              <span className={styles.columnTitle}>Brand Channels</span>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.handle}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <span>{link.name}</span>
                  <small>{link.handle}</small>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>&copy; {currentYear} Itulah Nigeria Limited. All rights reserved.</p>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <span className={styles.credit}>www.itulahng.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
