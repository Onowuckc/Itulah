import Image from 'next/image';
import db from '@/lib/db';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import styles from './page.module.css';

export const metadata = {
  title: 'Our Businesses',
  description:
    'Explore the operating business divisions of Itulah Nigeria Limited: Mikraid Beverages & Spirits, Flavours & Fragrances, and PULS Active Nutrition.',
};

export const dynamic = 'force-dynamic';

export default function BusinessesPage() {
  let beverages = [];
  let fragrances = [];
  let nutrition = [];

  try {
    beverages = db.prepare('SELECT * FROM products WHERE category = ? ORDER BY id ASC').all('beverages');
    fragrances = db.prepare('SELECT * FROM products WHERE category = ? ORDER BY id ASC').all('fragrance');
    nutrition = db.prepare('SELECT * FROM products WHERE category = ? ORDER BY id ASC').all('nutrition');
  } catch (err) {
    console.error('Failed to load business portfolio products:', err);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Business Portfolio"
        title="Our Businesses"
        subtitle="Three complementary divisions serving Nigeria's commercial, industrial, hospitality, and retail sectors under one disciplined corporate standard."
        breadcrumbLabel="Our Businesses"
      />

      {/* Portfolio Index Summary */}
      <section className={`${styles.section} ${styles.stone}`}>
        <Container>
          <div className={styles.overviewGrid}>
            <a href="#beverages" className={styles.overviewCard}>
              <span className={styles.overviewNum}>Division 01</span>
              <h2>Beverages &amp; Spirits</h2>
              <p>
                Mikraid curated spirits and liqueurs ({beverages.length || 5} active SKUs), led by Wild Octopus Hibiscus Liqueur and Country Pride.
              </p>
            </a>
            <a href="#fragrances" className={styles.overviewCard}>
              <span className={styles.overviewNum}>Division 02</span>
              <h2>Flavours &amp; Fragrances</h2>
              <p>
                Imported fine fragrance oils, food &amp; cosmetic flavour essences, and Wendie &amp; Frais body sprays ({fragrances.length || 14} catalogued lines).
              </p>
            </a>
            <a href="#nutrition" className={styles.overviewCard}>
              <span className={styles.overviewNum}>Division 03</span>
              <h2>Sports &amp; Active Nutrition</h2>
              <p>
                Direct Nigerian distribution of PULS Nutrition whey proteins, mass gainers, pre-workouts, and athletic hydration gear.
              </p>
            </a>
          </div>
        </Container>
      </section>

      {/* Division 01: Beverages & Spirits */}
      <section id="beverages" className={`${styles.section} ${styles.ivory}`}>
        <Container>
          <div className={styles.divisionBlock}>
            <div className={styles.visualStage}>
              <div className={styles.coverFrame}>
                <Image
                  src="/img/beverages/catalogue_cover.png"
                  alt="Mikraid Beverage Catalogue — Wild Octopus and Country Pride"
                  fill
                  sizes="(max-width: 980px) 100vw, 45vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className={styles.skuStrip}>
                <div className={styles.skuThumb}>
                  <Image src="/img/sku_001_wild_octopus_250ml_clean.png" alt="Wild Octopus 250ml" fill sizes="120px" style={{ objectFit: 'contain' }} />
                </div>
                <div className={styles.skuThumb}>
                  <Image src="/img/sku_002_wild_octopus_750ml_clean.png" alt="Wild Octopus 750ml" fill sizes="120px" style={{ objectFit: 'contain' }} />
                </div>
                <div className={styles.skuThumb}>
                  <Image src="/img/sku_003_country_pride_gin_clean.png" alt="Country Pride Gin" fill sizes="120px" style={{ objectFit: 'contain' }} />
                </div>
                <div className={styles.skuThumb}>
                  <Image src="/img/sku_004_country_pride_whiskey_clean.png" alt="Country Pride Whiskey" fill sizes="120px" style={{ objectFit: 'contain' }} />
                </div>
                <div className={styles.skuThumb}>
                  <Image src="/img/sku_005_country_pride_whiskey_cinnamon_clean.png" alt="Country Pride Whiskey Cinnamon" fill sizes="120px" style={{ objectFit: 'contain' }} />
                </div>
              </div>
            </div>

            <Reveal>
              <div className={styles.contentColumn}>
                <span className="eyebrow">Division 01 &middot; Mikraid Beverages</span>
                <h2>Beverages &amp; Curated Spirits</h2>
                <p className={styles.lead}>
                  Our beverage division delivers curated liqueurs and locally refined spirits across wholesale trade, hospitality venues, and retail distribution. Anchored by the October 2026 Mikraid Beverage Catalogue, the portfolio combines distinctive botanical formulations with reliable carton-level supply.
                </p>

                {beverages.length > 0 && (
                  <table className={styles.skuTable}>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Specification</th>
                        <th>Carton Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {beverages.map((item) => (
                        <tr key={item.id}>
                          <td><strong>{item.name}</strong></td>
                          <td>{item.description?.split('.')[0]}</td>
                          <td>{item.price ? `₦${item.price.toLocaleString()}` : 'On Request'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                <div className={styles.actionsRow}>
                  <Button href="/products?cat=beverages" variant="primary" arrow>
                    Browse Beverage SKUs
                  </Button>
                  <Button href="/quote?product=Beverages%20%26%20Spirits%20Wholesale" variant="secondary">
                    Wholesale Enquiry
                  </Button>
                  <a
                    href="/brochure_beverages.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eyebrow"
                    style={{ paddingBlock: '12px' }}
                  >
                    Download Catalogue (PDF) &rarr;
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Division 02: Flavours & Fragrances */}
      <section id="fragrances" className={`${styles.section} ${styles.stone}`}>
        <Container>
          <div className={styles.divisionBlock}>
            <Reveal>
              <div className={styles.contentColumn}>
                <span className="eyebrow">Division 02 &middot; Aromatics &amp; Personal Care</span>
                <h2>Flavours &amp; Fragrances</h2>
                <p className={styles.lead}>
                  Itulah Nigeria Limited imports and distributes fine fragrance oils, aromatic essences, and botanical flavour concentrates sourced from international fragrance houses—serving manufacturers across perfumery, cosmetics, soaps, personal care, beverages, and confectionery.
                </p>
                <p className={styles.lead}>
                  In consumer personal care, the division also distributes the Wendie Collections and Frais Collections 100 ml perfume body spray lines across major supermarkets and retail outlets.
                </p>

                <ul className={styles.highlightsList}>
                  <li>
                    <span>Fine Fragrance &amp; Perfumery Oils (N&deg; 1 – 12)</span>
                    <span>Cosmetics, Soaps &amp; Personal Care</span>
                  </li>
                  <li>
                    <span>Citrus &amp; Tropical Flavour Oils</span>
                    <span>Food, Beverage &amp; Confectionery</span>
                  </li>
                  <li>
                    <span>Pure Botanical Extracts</span>
                    <span>Healthcare &amp; Aromatherapy</span>
                  </li>
                  <li>
                    <span>Wendie &amp; Frais Body Sprays</span>
                    <span>100 ml Retail Collections</span>
                  </li>
                </ul>

                <div className={styles.actionsRow}>
                  <Button href="/products?cat=fragrance" variant="primary" arrow>
                    View Fragrance Range
                  </Button>
                  <Button href="/quote?product=Flavours%20%26%20Fragrances%20Supply" variant="secondary">
                    Request Samples / Quote
                  </Button>
                </div>
              </div>
            </Reveal>

            <div className={styles.visualStage}>
              <div className={styles.studioFrame}>
                <Image
                  src="/img/fragrance7.jpeg"
                  alt="Frais Collections body spray studio presentation"
                  fill
                  sizes="(max-width: 980px) 100vw, 45vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className={styles.studioFrame} style={{ borderTop: '1px solid var(--color-border)' }}>
                <Image
                  src="/img/Fragrance2.jpeg"
                  alt="Wendie Collections perfume body spray and retail pack"
                  fill
                  sizes="(max-width: 980px) 100vw, 45vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Division 03: PULS Active Nutrition */}
      <section id="nutrition" className={`${styles.section} ${styles.ivory}`}>
        <Container>
          <div className={styles.divisionBlock}>
            <div className={styles.visualStage}>
              <div className={styles.nutritionStage}>
                <Image
                  src="/img/Nutrition.png"
                  alt="PULS Nutrition whey protein, mass gainer, and pre-workout supplements"
                  fill
                  sizes="(max-width: 980px) 100vw, 45vw"
                  style={{ objectFit: 'contain', padding: '12px' }}
                />
              </div>
            </div>

            <Reveal>
              <div className={styles.contentColumn}>
                <span className="eyebrow">Division 03 &middot; PULS Nigeria</span>
                <h2>Sports &amp; Active Nutrition</h2>
                <p className={styles.lead}>
                  Through direct Nigerian distribution of PULS Nutrition (@Pulsnutrition_nigeria), Itulah supports fitness retailers, gyms, and health-focused consumers with clean whey protein formulations, mass gainers, pre-workout powders, and branded hydration accessories.
                </p>

                {nutrition.length > 0 && (
                  <ul className={styles.highlightsList}>
                    {nutrition.map((item) => (
                      <li key={item.id}>
                        <span>{item.name}</span>
                        <span>{item.price ? `₦${item.price.toLocaleString()}` : 'Quote on Request'}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className={styles.actionsRow}>
                  <Button href="/products?cat=nutrition" variant="primary" arrow>
                    Explore Nutrition Line
                  </Button>
                  <Button href="/quote?product=PULS%20Nutrition%20Distribution" variant="secondary">
                    Distribution Enquiry
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
