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
    'Three operating divisions of Itulah Nigeria Limited: Mikraid beverages and spirits, fine flavours and fragrances, and PULS active nutrition — sourced and distributed from Lagos.',
  alternates: {
    canonical: 'https://www.itulahng.com/businesses',
  },
  openGraph: {
    title: 'Our Businesses | Itulah Nigeria Limited',
    description:
      'Explore the Mikraid beverage portfolio, fine fragrance and flavour supply, and PULS active nutrition distribution.',
    url: 'https://www.itulahng.com/businesses',
    images: [{ url: '/img/beverages/catalogue_cover.png' }],
  },
};

export const dynamic = 'force-dynamic';

const DIVISION_INDEX = [
  {
    id: 'beverages',
    index: '01',
    label: 'Mikraid Beverages',
    title: 'Beverages & Spirits',
    summary: 'Curated liqueurs and refined spirits supplied at carton level to trade, hospitality and retail.',
  },
  {
    id: 'fragrances',
    index: '02',
    label: 'Aromatics & Personal Care',
    title: 'Flavours & Fragrances',
    summary: 'Fine fragrance oils, flavour essences and the Wendie and Frais body spray collections.',
  },
  {
    id: 'nutrition',
    index: '03',
    label: 'PULS Nigeria',
    title: 'Active Nutrition',
    summary: 'Direct Nigerian distribution of whey proteins, mass gainers and training accessories.',
  },
];

const FRAGRANCE_GROUPS = [
  {
    title: 'Fine fragrance & perfumery oils',
    detail: 'Aromatic essences for perfumes, cosmetics, soaps and personal care lines.',
  },
  {
    title: 'Flavour concentrates',
    detail: 'Citrus, tropical and botanical flavour oils for beverages and confectionery.',
  },
  {
    title: 'Wendie Collections',
    detail: '100 ml perfume body sprays presented for supermarkets and modern retail.',
  },
  {
    title: 'Frais Collections',
    detail: '100 ml refreshing body sprays for everyday personal care.',
  },
];

const NUTRITION_POINTS = [
  'Whey protein complexes for recovery and daily nutrition',
  'Mass gainers for strength and conditioning programmes',
  'Pre-workout formulations for training performance',
  'Branded shakers and hydration accessories',
];

export default function BusinessesPage() {
  let beverages = [];
  let nutrition = [];

  try {
    beverages = db
      .prepare('SELECT * FROM products WHERE category = ? ORDER BY id ASC')
      .all('beverages');
    nutrition = db
      .prepare('SELECT * FROM products WHERE category = ? ORDER BY id ASC')
      .all('nutrition');
  } catch (err) {
    console.error('Failed to load business portfolio products:', err);
  }

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Business Portfolio"
        title="Our Businesses"
        subtitle="Three complementary divisions, each built on international sourcing standards and a close reading of Nigerian commercial and consumer markets."
        breadcrumbLabel="Our Businesses"
        meta={['Beverages & spirits', 'Flavours & fragrances', 'Active nutrition']}
      />

      {/* Division index */}
      <section className={styles.index} aria-label="Business divisions">
        <Container>
          <ol className={styles.indexGrid}>
            {DIVISION_INDEX.map((division) => (
              <li key={division.id}>
                <a href={`#${division.id}`} className={styles.indexItem}>
                  <span className={styles.indexNum}>{division.index}</span>
                  <span className={styles.indexLabel}>{division.label}</span>
                  <strong className={styles.indexTitle}>{division.title}</strong>
                  <span className={styles.indexSummary}>{division.summary}</span>
                  <span className={styles.indexLink}>
                    View division <span aria-hidden="true">&rarr;</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 01 — Beverages */}
      <section id="beverages" className={`${styles.division} ${styles.divisionIvory}`}>
        <Container>
          <div className={styles.divisionHead}>
            <span className={styles.divisionIndex}>01 / Mikraid Beverages</span>
            <h2>Beverages &amp; Spiced Spirits</h2>
            <p>
              A concise, considered portfolio of hibiscus liqueur and refined spirits, supplied to
              wholesale trade, hospitality venues and retail partners. Every line is offered at
              carton level with clear specifications.
            </p>
          </div>

          <div className={styles.mediaSplit}>
            <Reveal className={styles.mediaMain}>
              <figure className={styles.coverFrame}>
                <Image
                  src="/img/beverages/catalogue_cover.png"
                  alt="Mikraid Beverage Catalogue featuring Wild Octopus and Country Pride"
                  fill
                  sizes="(max-width: 900px) 100vw, 58vw"
                  style={{ objectFit: 'cover' }}
                  priority
                />
                <figcaption className={styles.frameCaption}>
                  <span>Mikraid Beverage Catalogue</span>
                  <span>Five SKUs &middot; 2026</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className={styles.skuRail}>
              {[
                { src: '/img/sku_001_wild_octopus_250ml_clean.png', label: 'Wild Octopus 250 ml' },
                { src: '/img/sku_002_wild_octopus_750ml_clean.png', label: 'Wild Octopus 750 ml' },
                { src: '/img/sku_003_country_pride_gin_clean.png', label: 'Country Pride Gin' },
                { src: '/img/sku_004_country_pride_whiskey_clean.png', label: 'Country Pride Whiskey' },
                { src: '/img/sku_005_country_pride_whiskey_cinnamon_clean.png', label: 'Cinnamon Whiskey' },
              ].map((sku) => (
                <figure key={sku.label} className={styles.railItem}>
                  <div className={styles.railImage}>
                    <Image
                      src={sku.src}
                      alt={sku.label}
                      fill
                      sizes="(max-width: 640px) 30vw, 12vw"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                  <figcaption>{sku.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className={styles.dataBlock}>
            <div className={styles.dataIntro}>
              <span className="eyebrow">Trade Schedule</span>
              <h3>Carton specifications &amp; pricing</h3>
              <p>
                Indicative carton pricing is listed below. For volume allocations, delivery
                scheduling or trade terms, contact our Lagos commercial team.
              </p>
            </div>

            {beverages.length > 0 ? (
              <div className={styles.tableWrap}>
                <table className={styles.skuTable}>
                  <caption className="u-sr-only">
                    Mikraid beverage products with packaging and carton pricing
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col">Packaging</th>
                      <th scope="col">Carton price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {beverages.map((item) => (
                      <tr key={item.id}>
                        <th scope="row">{item.name}</th>
                        <td>{item.description?.split('.')[0]}</td>
                        <td className={styles.priceCell}>
                          {item.price ? `₦${item.price.toLocaleString('en-NG')}` : 'On request'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="editorial-placeholder-note">
                <strong>Portfolio placeholder:</strong> Beverage lines will appear here once they
                are published through the CMS.
              </div>
            )}

            <div className={styles.actionRow}>
              <Button href="/products?cat=beverages" variant="primary" arrow>
                Browse beverage SKUs
              </Button>
              <Button href="/quote?product=Beverages%20%26%20Spirits%20Wholesale" variant="secondary">
                Wholesale enquiry
              </Button>
              <a
                href="/brochure_beverages.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.fileLink}
              >
                Download catalogue (PDF) <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — Fragrances */}
      <section id="fragrances" className={`${styles.division} ${styles.divisionStone}`}>
        <Container>
          <div className={`${styles.divisionHead} ${styles.divisionHeadRight}`}>
            <span className={styles.divisionIndex}>02 / Aromatics &amp; Personal Care</span>
            <h2>Flavours &amp; Fragrances</h2>
            <p>
              Imported fine fragrance oils, aromatic essences and botanical flavour concentrates,
              supplied to manufacturers across perfumery, cosmetics, soaps, personal care,
              beverages and confectionery.
            </p>
          </div>

          <div className={`${styles.mediaSplit} ${styles.mediaSplitReverse}`}>
            <Reveal className={styles.mediaPair}>
              <figure className={styles.stackFrame}>
                <Image
                  src="/img/fragrance7.jpeg"
                  alt="Frais Collections perfume body spray studio presentation"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  style={{ objectFit: 'cover' }}
                />
              </figure>
              <figure className={styles.stackFrame}>
                <Image
                  src="/img/Fragrance2.jpeg"
                  alt="Wendie Collections retail carton and body sprays"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  style={{ objectFit: 'cover' }}
                />
              </figure>
            </Reveal>

            <div className={styles.fragranceBody}>
              <ol className={styles.rangeList}>
                {FRAGRANCE_GROUPS.map((group, index) => (
                  <li key={group.title}>
                    <span className={styles.rangeNum}>0{index + 1}</span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className={styles.actionRow}>
                <Button href="/products?cat=fragrance" variant="primary" arrow>
                  View fragrance range
                </Button>
                <Button href="/quote?product=Flavours%20%26%20Fragrances%20Supply" variant="secondary">
                  Request samples
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 — Nutrition */}
      <section id="nutrition" className={`${styles.division} ${styles.divisionIvory}`}>
        <Container>
          <div className={styles.divisionHead}>
            <span className={styles.divisionIndex}>03 / PULS Nigeria</span>
            <h2>Sports &amp; Active Nutrition</h2>
            <p>
              Direct Nigerian distribution of PULS Nutrition formulations for fitness retailers,
              gyms and health-focused consumers — supported by branded training accessories.
            </p>
          </div>

          <div className={styles.mediaSplit}>
            <Reveal className={styles.nutritionMedia}>
              <figure className={styles.nutritionFrame}>
                <Image
                  src="/img/Nutrition.png"
                  alt="PULS Nutrition whey protein, mass gainer and pre-workout range"
                  fill
                  sizes="(max-width: 900px) 100vw, 52vw"
                  style={{ objectFit: 'contain' }}
                />
              </figure>
            </Reveal>

            <div className={styles.nutritionBody}>
              <ul className={styles.pointList}>
                {NUTRITION_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {nutrition.length > 0 && (
                <div className={styles.priceList}>
                  <span className={styles.priceHead}>Selected lines</span>
                  {nutrition.map((item) => (
                    <div key={item.id} className={styles.priceRow}>
                      <span>{item.name}</span>
                      <span>{item.price ? `₦${item.price.toLocaleString('en-NG')}` : 'On request'}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className={styles.actionRow}>
                <Button href="/products?cat=nutrition" variant="primary" arrow>
                  Explore nutrition line
                </Button>
                <Button href="/quote?product=PULS%20Nutrition%20Distribution" variant="secondary">
                  Distribution enquiry
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className={`${styles.cta} on-dark`}>
        <Container>
          <div className={styles.ctaInner}>
            <div>
              <span className="eyebrow eyebrow-light">Commercial Partnership</span>
              <h2>Source with a single, accountable partner.</h2>
              <p>
                Our Lagos team coordinates specifications, quotations and delivery for beverage,
                fragrance and nutrition requirements across Nigeria.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/contact" variant="ivory" arrow>
                Contact our team
              </Button>
              <Button href="/quote" variant="outlineLight">
                Request a quote
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
