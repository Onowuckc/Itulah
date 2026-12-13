'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import styles from './page.module.css';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Mikraid Beverage Catalogue (Oct 2026)',
    category: 'Beverages & Spirits',
    description: 'Complete 5-SKU curated spirits and hibiscus liqueur portfolio distributed by Itulah Nigeria Limited.',
    image: '/img/beverages/catalogue_cover.png',
    contain: false,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 2,
    title: 'Wild Octopus Hibiscus Liqueur (250 ml)',
    category: 'Beverages & Spirits',
    description: 'SKU #001 — 12 × 250 ml per carton. Hibiscus-infused herbal liqueur bottled for vibrant hospitality and retail service.',
    image: '/img/sku_001_wild_octopus_250ml_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 3,
    title: 'Wild Octopus Hibiscus Liqueur (750 ml)',
    category: 'Beverages & Spirits',
    description: 'SKU #002 — 6 × 750 ml per carton. Signature 750 ml presentation for celebration, events, and premium nightlife.',
    image: '/img/sku_002_wild_octopus_750ml_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 4,
    title: 'Country Pride Gin (750 ml)',
    category: 'Beverages & Spirits',
    description: 'SKU #003 — 6 × 750 ml per carton. Refined botanical gin suited for classic cocktails or neat service.',
    image: '/img/sku_003_country_pride_gin_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 5,
    title: 'Country Pride Whiskey (750 ml)',
    category: 'Beverages & Spirits',
    description: 'SKU #004 — 6 × 750 ml per carton. Rich barrel-aged character with notes of oak, vanilla, and dark honey.',
    image: '/img/sku_004_country_pride_whiskey_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 6,
    title: 'Country Pride Whiskey Cinnamon (750 ml)',
    category: 'Beverages & Spirits',
    description: 'SKU #005 — 6 × 750 ml per carton. Warm spiced cinnamon-infused whiskey delivering a smooth aromatic finish.',
    image: '/img/sku_005_country_pride_whiskey_cinnamon_clean.png',
    contain: true,
    brochure: '/brochure_beverages.pdf',
  },
  {
    id: 7,
    title: 'Frais Collections — Studio Presentation',
    category: 'Fragrances & Flavours',
    description: 'Frais 100 ml perfume body spray crafted for refreshing long-lasting everyday fragrance.',
    image: '/img/fragrance7.jpeg',
    contain: false,
  },
  {
    id: 8,
    title: 'Wendie Collections — Studio Presentation',
    category: 'Fragrances & Flavours',
    description: 'Wendie 100 ml signature perfume body spray distributed across major supermarkets and retail channels.',
    image: '/img/fragrance11.jpeg',
    contain: false,
  },
  {
    id: 9,
    title: 'Wendie Collections — Retail Carton & Sprays',
    category: 'Fragrances & Flavours',
    description: 'Retail counter box and 100 ml canisters from the Wendie perfume body spray line.',
    image: '/img/Fragrance2.jpeg',
    contain: false,
  },
  {
    id: 10,
    title: 'Frais Collections — Retail Carton & Sprays',
    category: 'Fragrances & Flavours',
    description: 'Retail pack presentation for the Frais 100 ml body spray line.',
    image: '/img/fragrance12.jpeg',
    contain: false,
  },
  {
    id: 11,
    title: 'Wendie Botanical Trio Presentation',
    category: 'Fragrances & Flavours',
    description: 'Botanical styling showcasing the Wendie 100 ml fragrance collection.',
    image: '/img/fragrance10.jpeg',
    contain: false,
  },
  {
    id: 12,
    title: 'Frais Aquatic Fragrance Presentation',
    category: 'Fragrances & Flavours',
    description: 'Crisp aquatic identity for the Frais 100 ml perfume body spray.',
    image: '/img/fragrance4.jpeg',
    contain: false,
  },
  {
    id: 13,
    title: 'PULS Sports & Active Nutrition Line',
    category: 'Active Nutrition',
    description: 'PULS Whey Protein Complex (600 g & 2 kg), Mass High Protein Muscle Gainer (4 kg), and Pre-Workout Lemon (300 g).',
    image: '/img/Nutrition.png',
    contain: true,
  },
];

const CATEGORIES = ['All', 'Beverages & Spirits', 'Fragrances & Flavours', 'Active Nutrition'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
  }, [visibleItems.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length));
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <div>
      <PageHeader
        eyebrow="Visual Archive"
        title="Corporate &amp; Brand Gallery"
        subtitle="Curated photography across our beverage catalogue, fine fragrance lines, and active nutrition portfolio."
        breadcrumbLabel="Gallery"
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.filterBar}>
            <div className={styles.filterTabs} role="tablist" aria-label="Filter gallery by division">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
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
            <span className={styles.countLabel}>
              Showing {visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className={styles.grid}>
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={styles.card}
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View ${item.title} in lightbox`}
              >
                <div className={styles.imageFrame}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    style={{
                      objectFit: item.contain ? 'contain' : 'cover',
                      padding: item.contain ? '20px' : '0',
                    }}
                  />
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.cardCat}>{item.category}</span>
                  <h2 className={styles.cardTitle}>{item.title}</h2>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {activeItem && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div className={styles.lightboxDialog} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
            >
              &times;
            </button>

            <div className={styles.lightboxVisual}>
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 820px) 100vw, 55vw"
                style={{
                  objectFit: activeItem.contain ? 'contain' : 'cover',
                  padding: activeItem.contain ? '28px' : '0',
                }}
                priority
              />
            </div>

            <div className={styles.lightboxInfo}>
              <div className={styles.lightboxTop}>
                <span className="eyebrow">{activeItem.category}</span>
                <h3 className={styles.lightboxTitle}>{activeItem.title}</h3>
                <p className={styles.lightboxDesc}>{activeItem.description}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
                  <Link
                    href={`/quote?product=${encodeURIComponent(activeItem.title)}`}
                    className={styles.navBtn}
                    style={{ backgroundColor: 'var(--color-forest)', color: 'var(--color-ivory)', borderColor: 'var(--color-forest)' }}
                  >
                    Enquire About Item
                  </Link>
                  {activeItem.brochure && (
                    <a
                      href={activeItem.brochure}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.navBtn}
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
                    &larr; Prev
                  </button>
                  <button type="button" onClick={handleNext} className={styles.navBtn}>
                    Next &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
