'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useFeatures } from '@/context/FeatureContext';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import styles from './Header.module.css';

const BUSINESS_LINKS = [
  {
    href: '/businesses#beverages',
    index: '01',
    title: 'Beverages & Spirits',
    meta: 'Mikraid portfolio',
  },
  {
    href: '/businesses#fragrances',
    index: '02',
    title: 'Flavours & Fragrances',
    meta: 'Aromatics & personal care',
  },
  {
    href: '/businesses#nutrition',
    index: '03',
    title: 'Active Nutrition',
    meta: 'PULS Nigeria',
  },
];

const NAV_LINKS = [
  { name: 'About', path: '/about' },
  { name: 'Capabilities', path: '/capabilities' },
  { name: 'Portfolio', path: '/products' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News', path: '/blog' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBusinessOpen, setIsBusinessOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const { flags } = useFeatures();
  const { totalItemCount, setIsCartOpen } = useCart();
  const { user } = useAuth();

  const businessRef = useRef(null);
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const closeMenu = () => setIsMenuOpen(false);

  const isActivePath = (path) => {
    if (path === '/blog') return pathname === '/blog' || pathname?.startsWith('/blog/');
    if (path === '/products') {
      return pathname === '/products' || pathname === '/quote' || pathname === '/checkout';
    }
    return pathname === path;
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setIsMenuOpen(false);
    setIsBusinessOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    const triggerButton = menuButtonRef.current;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
      triggerButton?.focus();
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isBusinessOpen) return undefined;

    const onPointerDown = (event) => {
      if (businessRef.current && !businessRef.current.contains(event.target)) {
        setIsBusinessOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsBusinessOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isBusinessOpen]);

  return (
    <>
      <div className={styles.utilityBar}>
        <div className={styles.utilityInner}>
          <span className={styles.utilityLocation}>
            <span className={styles.utilityDot} aria-hidden="true" />
            Lagos, Nigeria &middot; Ogudu Phase 2
          </span>
          <span className={styles.utilityEstablished}>Established 1 January 1989</span>
          <div className={styles.utilityContact}>
            <a href="tel:+2348079635408">+234 807 963 5408</a>
            <a href="mailto:Info@itulahng.com">Info@itulahng.com</a>
          </div>
        </div>
      </div>

      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.logoLink}
            aria-label="Itulah Nigeria Limited — return to homepage"
          >
            <Image
              src="/img/logo.png"
              alt="Itulah Nigeria Limited"
              width={152}
              height={51}
              className={styles.logo}
              priority
            />
          </Link>

          <nav className={styles.desktopNav} aria-label="Main navigation">
            <ul className={styles.navList}>
              <li>
                <Link
                  href="/about"
                  className={`${styles.navLink} ${isActivePath('/about') ? styles.active : ''}`}
                >
                  About
                </Link>
              </li>

              <li className={styles.navItem} ref={businessRef}>
                <button
                  type="button"
                  className={`${styles.navLink} ${styles.navButton} ${
                    isBusinessOpen || pathname?.startsWith('/businesses') ? styles.active : ''
                  }`}
                  aria-expanded={isBusinessOpen}
                  aria-controls="businesses-menu"
                  onClick={() => setIsBusinessOpen((open) => !open)}
                >
                  Businesses
                  <span className={styles.caret} aria-hidden="true" />
                </button>

                <div
                  id="businesses-menu"
                  className={`${styles.dropdown} ${isBusinessOpen ? styles.dropdownOpen : ''}`}
                >
                  <div className={styles.dropdownInner}>
                    <span className={styles.dropdownLabel}>Our divisions</span>
                    {BUSINESS_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={styles.dropdownLink}
                        onClick={() => setIsBusinessOpen(false)}
                      >
                        <span className={styles.dropdownIndex}>{item.index}</span>
                        <span className={styles.dropdownCopy}>
                          <strong>{item.title}</strong>
                          <small>{item.meta}</small>
                        </span>
                        <span className={styles.dropdownArrow} aria-hidden="true">&rarr;</span>
                      </Link>
                    ))}
                    <Link
                      href="/businesses"
                      className={styles.dropdownAll}
                      onClick={() => setIsBusinessOpen(false)}
                    >
                      View the full portfolio
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </li>

              {NAV_LINKS.slice(1).map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`${styles.navLink} ${isActivePath(link.path) ? styles.active : ''}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            {flags.feature_cart && (
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className={styles.utilityAction}
                aria-label={`Open selection with ${totalItemCount} items`}
              >
                Selection
                {totalItemCount > 0 && <span className={styles.cartBadge}>{totalItemCount}</span>}
              </button>
            )}

            {flags.feature_auth && (
              <Link href={user ? '/account' : '/login'} className={styles.utilityAction}>
                {user ? user.name.split(' ')[0] : 'Sign in'}
              </Link>
            )}

            <Link href="/contact" className={styles.contactButton}>
              Contact us
            </Link>
          </div>

          <div className={styles.mobileControls}>
            {flags.feature_cart && (
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className={styles.mobileCart}
                aria-label={`Open selection with ${totalItemCount} items`}
              >
                <span>Selection</span>
                {totalItemCount > 0 && <span className={styles.cartBadge}>{totalItemCount}</span>}
              </button>
            )}
            <button
              ref={menuButtonRef}
              type="button"
              className={`${styles.menuButton} ${isMenuOpen ? styles.menuButtonOpen : ''}`}
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span className={styles.menuLabel}>{isMenuOpen ? 'Close' : 'Menu'}</span>
              <span className={styles.menuIcon} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`${styles.backdrop} ${isMenuOpen ? styles.backdropVisible : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        ref={drawerRef}
        id="mobile-navigation"
        className={`${styles.mobileDrawer} ${isMenuOpen ? styles.mobileDrawerOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isMenuOpen}
      >
        <div className={styles.drawerTop}>
          <Image
            src="/img/logo.png"
            alt="Itulah Nigeria Limited"
            width={132}
            height={44}
            className={styles.drawerLogo}
          />
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.drawerClose}
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <nav className={styles.drawerNav} aria-label="Mobile navigation">
          <Link href="/" className={styles.drawerLink} onClick={closeMenu}>
            <span>Home</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/about"
            className={`${styles.drawerLink} ${isActivePath('/about') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>About Itulah</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/businesses"
            className={`${styles.drawerLink} ${pathname?.startsWith('/businesses') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>Our Businesses</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/capabilities"
            className={`${styles.drawerLink} ${isActivePath('/capabilities') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>Capabilities</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/products"
            className={`${styles.drawerLink} ${isActivePath('/products') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>Portfolio</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/gallery"
            className={`${styles.drawerLink} ${isActivePath('/gallery') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>Gallery</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/blog"
            className={`${styles.drawerLink} ${isActivePath('/blog') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>News &amp; Insights</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/contact"
            className={`${styles.drawerLink} ${isActivePath('/contact') ? styles.drawerActive : ''}`}
            onClick={closeMenu}
          >
            <span>Contact</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </nav>

        <div className={styles.drawerDivisions}>
          <span className={styles.drawerLabel}>Business divisions</span>
          {BUSINESS_LINKS.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              <span>{item.index}</span>
              {item.title}
            </Link>
          ))}
        </div>

        <div className={styles.drawerFooter}>
          <p>
            Plot 4, Block 11, Prince Adesoji Ajose Street,
            <br />
            Ogudu Phase 2, Lagos, Nigeria
          </p>
          <a href="mailto:Info@itulahng.com">Info@itulahng.com</a>
          <a href="tel:+2348079635408">+234 807 963 5408</a>
          <Link href="/quote" className={styles.drawerQuote} onClick={closeMenu}>
            Request a quote <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
