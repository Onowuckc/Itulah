'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useFeatures } from '@/context/FeatureContext';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import styles from './ProductList.module.css';

export default function ProductList({ initialProducts }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const catParam = searchParams.get('cat');

  const { flags } = useFeatures();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [products] = useState(initialProducts);
  const [syncedCatParam, setSyncedCatParam] = useState(catParam);
  const [selectedCategory, setSelectedCategory] = useState(catParam || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  if (catParam !== syncedCatParam) {
    setSyncedCatParam(catParam);
    setSelectedCategory(catParam || 'all');
  }

  const handleAddToCart = (product) => {
    if (flags.feature_auth && !user) {
      router.push('/login?notice=Please+sign+in+or+create+an+account+to+add+items+to+your+cart');
      return;
    }
    addToCart(product);
  };

  const categories = [
    { id: 'all', name: 'All Divisions' },
    { id: 'beverages', name: 'Beverages & Spirits' },
    { id: 'fragrance', name: 'Fragrances & Flavours' },
    { id: 'nutrition', name: 'PULS Nutrition' },
  ];

  const categoryLabels = {
    beverages: 'Beverages & Spirits',
    fragrance: 'Fragrances & Flavours',
    nutrition: 'PULS Nutrition',
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        eyebrow="Commercial Catalogue"
        title="Products &amp; Solutions"
        subtitle="Explore verified product lines across our Mikraid beverages, industrial & retail fragrances, and PULS active nutrition divisions."
        breadcrumbLabel="Products"
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.toolbar}>
            <div className={styles.searchWrapper}>
              <span className={styles.searchIcon} aria-hidden="true">
                <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" width="18" height="18">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="search"
                aria-label="Search products"
                placeholder="Search catalogue..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.filterTabs} role="tablist" aria-label="Product divisions">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`${styles.tabButton} ${selectedCategory === cat.id ? styles.activeTab : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.grid}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <article key={product.id} className={styles.card}>
                  <div className={styles.imageWrapper}>
                    {product.featured === 1 && <span className={styles.badge}>Featured</span>}
                    <Image
                      src={product.imageUrl || '/img/logo.png'}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                      style={{
                        objectFit: 'contain',
                        padding: '18px',
                      }}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <span className={styles.categoryLabel}>
                      {categoryLabels[product.category] || product.category}
                    </span>
                    <h2 className={styles.productName}>{product.name}</h2>
                    <p className={styles.productDesc}>{product.description}</p>

                    <div className={styles.cardFooter}>
                      <span className={styles.price}>
                        {product.price ? `₦${product.price.toLocaleString()}` : 'Quote on Request'}
                      </span>

                      <div className={styles.actionsGroup}>
                        {flags.feature_cart && (
                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className={styles.addToCartBtn}
                          >
                            Add to Selection
                          </button>
                        )}
                        <Link
                          href={`/quote?product=${encodeURIComponent(product.name)}`}
                          className={styles.quoteLink}
                        >
                          {flags.feature_cart ? 'Quote' : 'Enquire'}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className={styles.noResults}>
                <h3>No matching products found</h3>
                <p>Refine your search keyword or select another division tab.</p>
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
