import Image from 'next/image';
import Link from 'next/link';
import db from '@/lib/db';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import styles from './page.module.css';

export const dynamic = 'force-dynamic';

const DIVISIONS = [
  {
    index: '01',
    kicker: 'Mikraid Beverages',
    title: 'Beverages & Spirits',
    description:
      'A curated portfolio of hibiscus liqueur and refined spirits, supplied at carton level to wholesale, hospitality and retail partners across Nigeria.',
    points: [
      'Wild Octopus Hibiscus Liqueur — 250 ml & 750 ml',
      'Country Pride Gin, Whiskey & Cinnamon Whiskey',
      'Trade supply, hospitality and retail distribution',
    ],
    href: '/businesses#beverages',
    linkLabel: 'Explore beverages',
    image: '/img/beverages/catalogue_cover.png',
    alt: 'Mikraid Beverage Catalogue featuring Wild Octopus and Country Pride',
    fit: 'cover',
  },
  {
    index: '02',
    kicker: 'Aromatics & Personal Care',
    title: 'Flavours & Fragrances',
    description:
      'Fine fragrance oils and botanical flavour concentrates sourced from international houses, alongside Wendie and Frais body spray collections for modern retail.',
    points: [
      'Perfumery oils and aromatic essences',
      'Flavour formulations for food and beverage',
      'Wendie & Frais personal care collections',
    ],
    href: '/businesses#fragrances',
    linkLabel: 'Explore fragrances',
    image: '/img/fragrance7.jpeg',
    alt: 'Fine fragrance presentation from the Itulah Nigeria Limited portfolio',
    fit: 'cover',
  },
  {
    index: '03',
    kicker: 'PULS Nigeria',
    title: 'Sports & Active Nutrition',
    description:
      'Direct Nigerian distribution of PULS Nutrition whey proteins, mass gainers, pre-workout formulations and athletic accessories for fitness and health retailers.',
    points: [
      'Whey protein complexes and mass gainers',
      'Pre-workout formulations',
      'Fitness retail and active lifestyle channels',
    ],
    href: '/businesses#nutrition',
    linkLabel: 'Explore nutrition',
    image: '/img/Nutrition.png',
    alt: 'PULS Nutrition whey protein, mass gainer and pre-workout range',
    fit: 'contain',
  },
];

const CAPABILITIES = [
  {
    index: '01',
    title: 'Global brand & ingredient sourcing',
    description:
      'Importing fine fragrances, flavour formulations and consumer products from established international suppliers.',
  },
  {
    index: '02',
    title: 'Commercial & retail distribution',
    description:
      'Supplying supermarkets, hospitality groups, wholesale merchants and commercial buyers from our Lagos base.',
  },
  {
    index: '03',
    title: 'Industrial flavour & essence supply',
    description:
      'Providing aromatic oils and flavour concentrates for cosmetics, soaps, personal care, beverages and confectionery.',
  },
  {
    index: '04',
    title: 'Disciplined project execution',
    description:
      'Approaching every engagement through industry-standard conventions, with integrity and responsiveness.',
  },
];

const MILESTONES = [
  {
    mark: '1989',
    title: 'Establishment in Nigeria',
    description:
      'Itulah Nigeria Limited commenced business on 1 January 1989, building a foundation of dependable service to private and public sector clients.',
  },
  {
    mark: 'Growth',
    title: 'Diversified expansion',
    description:
      'Structured expansion into complementary consumer and industrial sectors spanning fragrances, personal care, active nutrition and beverages.',
  },
  {
    mark: '2026',
    title: 'Mikraid beverage portfolio',
    description:
      'Released the curated five-SKU Mikraid Beverage Catalogue featuring Wild Octopus Hibiscus Liqueur and the Country Pride spirits range.',
  },
  {
    mark: 'Today',
    title: 'Enduring value creation',
    description:
      'Guided by seasoned professionals committed to quality, responsiveness and long-term partnerships from our Lagos headquarters.',
  },
];

function getSnippet(htmlContent = '') {
  const text = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > 180 ? `${text.substring(0, 177)}...` : text;
}

export default function Home() {
  let recentPosts = [];
  try {
    recentPosts = db
      .prepare('SELECT id, title, slug, content, category, author, date, imageUrl FROM blogs ORDER BY id DESC LIMIT 3')
      .all();
  } catch (err) {
    console.error('Error loading recent news on homepage:', err);
  }

  const featuredPost = recentPosts[0];

  return (
    <div className={styles.page}>
      {/* 01 — Editorial hero */}
      <section className={styles.hero}>
        <Container size="wide">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.heroKicker}>
                <span className="eyebrow">Itulah Nigeria Limited</span>
                <span className={styles.kickerMeta}>Est. 1989 &middot; Lagos</span>
              </p>

              <h1 className={styles.heroTitle}>
                Building a legacy.{' '}
                <em>Creating lasting value.</em>
              </h1>

              <p className={styles.heroLead}>
                A diversified Nigerian enterprise committed to quality, innovation and enduring
                business relationships.
              </p>

              <div className={styles.heroActions}>
                <Button href="/businesses" variant="primary" arrow>
                  Discover our business
                </Button>
                <Button href="/about" variant="secondary">
                  About Itulah
                </Button>
              </div>

              <dl className={styles.heroFacts}>
                <div>
                  <dt>Established</dt>
                  <dd>1 January 1989</dd>
                </div>
                <div>
                  <dt>Headquarters</dt>
                  <dd>Lagos, Nigeria</dd>
                </div>
                <div>
                  <dt>Operating divisions</dt>
                  <dd>Three</dd>
                </div>
              </dl>
            </div>

            <div className={styles.heroVisual} aria-label="Itulah brand portfolio">
              <figure className={styles.heroPrimary}>
                <Image
                  src="/img/fragrance11.jpeg"
                  alt="Fine fragrance presentation from the Itulah Nigeria Limited portfolio"
                  fill
                  sizes="(max-width: 900px) 88vw, 34vw"
                  style={{ objectFit: 'cover' }}
                  priority
                />
                <figcaption className={styles.heroCaption}>
                  <span>Fine fragrance</span>
                  <span>Personal care</span>
                </figcaption>
              </figure>

              <figure className={styles.heroInset}>
                <Image
                  src="/img/sku_002_wild_octopus_750ml_clean.png"
                  alt="Wild Octopus Hibiscus Liqueur 750 ml bottle"
                  fill
                  sizes="(max-width: 900px) 34vw, 15vw"
                  style={{ objectFit: 'contain', padding: '14px' }}
                  priority
                />
              </figure>

              <p className={styles.heroVertical}>Beverages &middot; Fragrances &middot; Nutrition</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Division index strip */}
      <div className={styles.indexStrip}>
        <Container size="wide">
          <ul>
            {DIVISIONS.map((division) => (
              <li key={division.index}>
                <Link href={division.href}>
                  <span>{division.index}</span>
                  {division.title}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
            <li className={styles.indexSince}>
              <span aria-hidden="true">&#9679;</span>
              Independent Nigerian enterprise since 1989
            </li>
          </ul>
        </Container>
      </div>

      {/* 02 — Company introduction */}
      <section className={styles.intro}>
        <Container>
          <div className={styles.introGrid}>
            <div className={styles.introAside}>
              <span className="eyebrow">The Company</span>
              <span className={styles.sectionIndex}>01</span>
            </div>

            <Reveal className={styles.introStatement}>
              <h2>
                An established Nigerian enterprise, built for the long term.
              </h2>
            </Reveal>

            <Reveal delay={80} className={styles.introBody}>
              <p>
                Since inception on 1 January 1989, Itulah Nigeria Limited has built a proven record
                of delivering reliable products and services to a wide spectrum of private and
                public sector clients.
              </p>
              <p>
                Managed by seasoned professionals, we have pursued dynamic, diversified expansion
                across curated beverages and spirits, fine fragrances and industrial flavours, and
                sports nutrition — keeping client satisfaction at the centre of every engagement.
              </p>
              <Button href="/about" variant="ghost" arrow>
                Read our corporate profile
              </Button>
            </Reveal>
          </div>

          <div className={styles.factBand}>
            <div>
              <span>01</span>
              <strong>Heritage</strong>
              <p>Operating from Lagos since 1 January 1989.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Diversification</strong>
              <p>Three complementary commercial divisions.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Partnership</strong>
              <p>Private and public sector client relationships.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 — Business divisions */}
      <section className={styles.divisions} id="businesses">
        <Container>
          <div className={styles.sectionHead}>
            <SectionHeading
              eyebrow="Our Businesses"
              title="Three divisions. One standard of excellence."
              lead="Each operating vertical combines international sourcing standards with deep knowledge of Nigerian commercial and consumer markets."
            />
            <Button href="/businesses" variant="secondary" arrow>
              Business portfolio
            </Button>
          </div>

          <div className={styles.divisionList}>
            {DIVISIONS.map((division, index) => (
              <Reveal key={division.index} delay={index * 60}>
                <article
                  className={`${styles.divisionRow} ${index % 2 === 1 ? styles.divisionReverse : ''}`}
                >
                  <Link href={division.href} className={styles.divisionMedia}>
                    <Image
                      src={division.image}
                      alt={division.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 48vw"
                      style={{
                        objectFit: division.fit,
                        padding: division.fit === 'contain' ? 'clamp(20px, 4vw, 52px)' : '0',
                      }}
                    />
                    <span className={styles.mediaLabel}>{division.kicker}</span>
                  </Link>

                  <div className={styles.divisionBody}>
                    <span className={styles.divisionIndex}>{division.index}</span>
                    <h3>{division.title}</h3>
                    <p>{division.description}</p>
                    <ul className={styles.divisionPoints}>
                      {division.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <Link href={division.href} className={styles.textLink}>
                      {division.linkLabel}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 04 — Corporate capabilities */}
      <section className={`${styles.capabilities} on-dark`}>
        <Container>
          <div className={styles.capHead}>
            <SectionHeading
              theme="dark"
              eyebrow="Our Capabilities"
              title="Structured execution, from sourcing to market."
              lead="Built on dependable supplier relationships, Lagos-based commercial distribution and strict adherence to client requirements."
            />
            <Button href="/capabilities" variant="outlineLight" arrow>
              View capabilities
            </Button>
          </div>

          <ol className={styles.capList}>
            {CAPABILITIES.map((capability, index) => (
              <li key={capability.index}>
                <Reveal delay={index * 50} className={styles.capRow}>
                  <span className={styles.capIndex}>{capability.index}</span>
                  <div>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 05 — Heritage timeline */}
      <section className={styles.heritage}>
        <Container>
          <div className={styles.heritageGrid}>
            <div className={styles.heritageIntro}>
              <span className="eyebrow">Heritage &amp; Milestones</span>
              <h2>Continuity, measured in decades.</h2>
              <p>
                A documented record of commercial longevity, measured diversification and
                principled client service in Nigeria.
              </p>
              <Button href="/about#milestones" variant="ghost" arrow>
                View corporate milestones
              </Button>
            </div>

            <ol className={styles.timeline}>
              {MILESTONES.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={index * 50} className={styles.timelineRow}>
                    <span className={styles.timelineMark}>{item.mark}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 06 — Gallery preview */}
      <section className={styles.gallery}>
        <Container>
          <div className={styles.sectionHead}>
            <SectionHeading
              eyebrow="The Portfolio in Focus"
              title="A considered visual identity."
              lead="Selected imagery from our beverage, fragrance and active nutrition portfolios."
            />
            <Button href="/gallery" variant="secondary" arrow>
              View gallery
            </Button>
          </div>

          <div className={styles.galleryGrid}>
            {[
              {
                src: '/img/beverages/catalogue_cover.png',
                alt: 'Mikraid Beverage Catalogue cover',
                label: 'Mikraid',
                href: '/gallery',
                className: styles.galleryWide,
                fit: 'cover',
              },
              {
                src: '/img/Fragrance2.jpeg',
                alt: 'Wendie Collections retail presentation',
                label: 'Wendie Collections',
                href: '/gallery',
                fit: 'cover',
              },
              {
                src: '/img/sku_005_country_pride_whiskey_cinnamon_clean.png',
                alt: 'Country Pride Whiskey Cinnamon bottle',
                label: 'Country Pride',
                href: '/gallery',
                fit: 'contain',
              },
              {
                src: '/img/Nutrition.png',
                alt: 'PULS Nutrition product range',
                label: 'PULS Nutrition',
                href: '/gallery',
                fit: 'contain',
              },
            ].map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`${styles.galleryItem} ${item.className || ''}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={index === 0 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw'}
                  style={{
                    objectFit: item.fit,
                    padding: item.fit === 'contain' ? 'clamp(16px, 3vw, 34px)' : '0',
                  }}
                />
                <span className={styles.galleryLabel}>{item.label}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 07 — News and insights */}
      <section className={styles.news}>
        <Container>
          <div className={styles.sectionHead}>
            <SectionHeading
              eyebrow="News & Insights"
              title="Corporate and brand perspectives."
              lead="Official publications, product background and insights from our brand specialists."
            />
            <Button href="/blog" variant="secondary" arrow>
              All news
            </Button>
          </div>

          {featuredPost ? (
            <article className={styles.newsFeature}>
              <Link href={`/blog/${featuredPost.slug}`} className={styles.newsMedia}>
                <Image
                  src={featuredPost.imageUrl || '/img/beverages/catalogue_cover.png'}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 46vw"
                  style={{ objectFit: 'contain', padding: 'clamp(20px, 4vw, 44px)' }}
                />
              </Link>

              <div className={styles.newsBody}>
                <div className={styles.newsMeta}>
                  <span>{featuredPost.category || 'Corporate'}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{featuredPost.date}</span>
                  {featuredPost.author && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span>By {featuredPost.author}</span>
                    </>
                  )}
                </div>
                <h3>
                  <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h3>
                <p>{getSnippet(featuredPost.content)}</p>
                <Button href={`/blog/${featuredPost.slug}`} variant="ghost" arrow>
                  Read the article
                </Button>
              </div>
            </article>
          ) : (
            <div className="editorial-placeholder-note">
              <strong>Content placeholder:</strong> No corporate announcements are currently
              published. Articles added through the CMS will appear here automatically.
            </div>
          )}
        </Container>
      </section>

      {/* 08 — Partnership call to action */}
      <section className={`${styles.cta} on-dark`}>
        <Container>
          <div className={styles.ctaPanel}>
            <span className={styles.ctaWatermark} aria-hidden="true">1989</span>
            <div className={styles.ctaCopy}>
              <span className="eyebrow eyebrow-light">Commercial Enquiries</span>
              <h2>Partner with an established Nigerian enterprise.</h2>
              <p>
                Connect with our Lagos head office for wholesale beverage orders, industrial
                fragrance and flavour procurement, PULS Nutrition retail partnerships, or formal
                quotations.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/contact" variant="ivory" arrow>
                Contact our team
              </Button>
              <Button href="/quote" variant="outlineLight">
                Request a quote
              </Button>
              <p>
                Plot 4, Block 11, Prince Adesoji Ajose Street, Ogudu Phase 2, Lagos
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
