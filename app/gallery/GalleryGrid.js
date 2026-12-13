'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './GalleryGrid.module.css';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Mikraid Beverage Catalogue',
    category: 'Beverages & Spirits',
    description:
      'The complete five-SKU Mikraid portfolio — Wild Octopus Hibiscus Liqueur and the Country Pride spirits range.',
    image: '/img/beverages/catalogue_cover.png',
    contain: false,
    brochure: '/brochure_beverages.pdf',
    wide: true,
  },
  {
    id: 2,
    title: 'Wild Octopus Hibiscus Liqueur',
    category: 'Beverages & Spirits',
    description:
      'SKU 001 — 250 ml, packed 12 per carton. Hibiscus-infused herbal liqueur for hospitality and retail service.',
    image: '/img/sku_001_wild_octopus_250ml_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 3,
    title: 'Wild Octopus Hibiscus Liqueur',
    category: 'Beverages & Spirits',
    description:
      'SKU 002 — 750 ml, packed 6 per carton. The signature presentation for celebrations and premium service.',
    image: '/img/sku_002_wild_octopus_750ml_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 4,
    title: 'Country Pride Gin',
    category: 'Beverages & Spirits',
    description:
      'SKU 003 — 750 ml, packed 6 per carton. A refined botanical gin suited to classic cocktails or neat service.',
    image: '/img/sku_003_country_pride_gin_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 5,
    title: 'Country Pride Whiskey',
    category: 'Beverages & Spirits',
    description:
      'SKU 004 — 750 ml, packed 6 per carton. Rich barrel-aged character with notes of oak, vanilla and dark honey.',
    image: '/img/sku_004_country_pride_whiskey_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 6,
    title: 'Country Pride Whiskey Cinnamon',
    category: 'Beverages & Spirits',
    description:
      'SKU 005 — 750 ml, packed 6 per carton. Warm spiced cinnamon with a smooth aromatic finish.',
    image: '/img/sku_005_country_pride_whiskey_cinnamon_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 7,
    title: 'Frais Collections',
    category: 'Fragrances & Flavours',
    description: 'Frais 100 ml perfume body spray, created for refreshing everyday fragrance.',
    image: '/img/fragrance7.jpeg',
    contain: false,
  },
  {
    id: 8,
    title: 'Wendie Collections',
    category: 'Fragrances & Flavours',
    description:
      'Wendie 100 ml signature perfume body spray, distributed across supermarkets and retail channels.',
    image: '/img/fragrance11.jpeg',
    contain: false,
  },
  {
    id: 9,
    title: 'Wendie Collections — Retail Presentation',
    category: 'Fragrances & Flavours',
    description: 'Retail counter carton and 100 ml canisters from the Wendie body spray line.',
    image: '/img/Fragrance2.jpeg',
    contain: false,
    wide: true,
  },
  {
    id: 10,
    title: 'Frais Collections — Retail Presentation',
    category: 'Fragrances & Flavours',
    description: 'Retail pack presentation for the Frais 100 ml body spray line.',
    image: '/img/fragrance12.jpeg',
    contain: false,
  },
  {
    id: 11,
    title: 'Wendie Botanical Presentation',
    category: 'Fragrances & Flavours',
    description: 'Botanical styling for the Wendie 100 ml fragrance collection.',
    image: '/img/fragrance10.jpeg',
    contain: false,
  },
  {
    id: 12,
    title: 'Frais Aquatic Presentation',
    category: 'Fragrances & Flavours',
    description: 'Crisp aquatic identity for the Frais 100 ml perfume body spray.',
    image: '/img/fragrance4.jpeg',
    contain: false,
  },
  {
    id: 13,
    title: 'PULS Sports & Active Nutrition',
    category: 'Active Nutrition',
    description:
      'Whey protein complex, mass gainer and pre-workout range, distributed in Nigeria by Itulah.',
    image: '/img/Nutrition.png',
    contain: true,
  },
];

const CATEGORIES = ['All', 'Beverages & Spirits', 'Fragrances & Flavours', 'Active Nutrition'];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  const close = useCallback(() => setSelectedIndex(null), []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
  }, [visibleItems.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key === 'ArrowRight') handleNext();
      if (event.key === 'ArrowLeft') handlePrev();

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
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
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
    };
  }, [selectedIndex, handleNext, handlePrev, close]);

  useEffect(() => {
    if (selectedIndex === null) {
      triggerRef.current?.focus();
    }
  }, [selectedIndex]);

  const openItem = (index, event) => {
    triggerRef.current = event.currentTarget;
    setSelectedIndex(index);
  };

  return (
    <>
      <div className={styles.filterBar}>
        <div className={styles.filterTabs} role="group" aria-label="Filter gallery by division">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`${styles.filterBtn} ${activeCategory === category ? styles.activeFilter : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
        <span className={styles.countLabel} aria-live="polite">
          {visibleItems.length} {visibleItems.length === 1 ? 'image' : 'images'}
        </span>
      </div>

      <div className={styles.grid}>
        {visibleItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.card} ${item.wide ? styles.cardWide : ''}`}
            onClick={(event) => openItem(index, event)}
            aria-label={`View ${item.title} in lightbox`}
          >
            <span className={`${styles.imageFrame} ${item.contain ? styles.imageContain : ''}`}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                style={{ objectFit: item.contain ? 'contain' : 'cover' }}
              />
            </span>
            <span className={styles.cardBody}>
              <span className={styles.cardCat}>{item.category}</span>
              <span className={styles.cardTitle}>{item.title}</span>
            </span>
          </button>
        ))}
      </div>

      <div className={styles.archiveNote}>
        <p>
          <strong>Photography note:</strong> This archive currently presents product and brand
          imagery. Corporate, facility and event photography will be added once supplied by Itulah
          Nigeria Limited.
        </p>
      </div>

      {activeItem && (
        <div className={styles.lightboxOverlay} onClick={close} role="presentation">
          <div
            ref={dialogRef}
            className={styles.lightboxDialog}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeBtn}
              onClick={close}
              aria-label="Close lightbox"
            >
              <span aria-hidden="true">&times;</span>
            </button>

            <div className={styles.lightboxVisual}>
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 820px) 100vw, 58vw"
                style={{
                  objectFit: activeItem.contain ? 'contain' : 'cover',
                  padding: activeItem.contain ? 'clamp(20px, 4vw, 44px)' : '0',
                }}
                priority
              />
            </div>

            <div className={styles.lightboxInfo}>
              <div className={styles.lightboxTop}>
                <span className={styles.cardCat}>{activeItem.category}</span>
                <h2 id="lightbox-title" className={styles.lightboxTitle}>{activeItem.title}</h2>
                <p className={styles.lightboxDesc}>{activeItem.description}</p>

                <div className={styles.lightboxActions}>
                  <Link
                    href={`/quote?product=${encodeURIComponent(activeItem.title)}`}
                    className={styles.primaryAction}
                  >
                    Enquire about this item
                  </Link>
                  {activeItem.brochure && (
                    <a
                      href={activeItem.brochure}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryAction}
                    >
                      Catalogue PDF
                    </a>
                  )}
                </div>
              </div>

              <div className={styles.lightboxControls}>
                <span className={styles.countLabel}>
                  {selectedIndex + 1} / {visibleItems.length}
                </span>
                <div className={styles.navGroup}>
                  <button type="button" onClick={handlePrev} className={styles.navBtn}>
                    <span aria-hidden="true">&larr;</span> Prev
                  </button>
                  <button type="button" onClick={handleNext} className={styles.navBtn}>
                    Next <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
