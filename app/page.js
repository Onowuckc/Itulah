import Image from 'next/image';
import Link from 'next/link';
import db from '@/lib/db';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import styles from './page.module.css';

export const dynamic = 'force-dynamic';

export default function Home() {
  let recentPosts = [];
  try {
    recentPosts = db.prepare('SELECT id, title, slug, content, category, author, date, imageUrl FROM blogs ORDER BY id DESC LIMIT 3').all();
  } catch (err) {
    console.error('Error loading recent news on homepage:', err);
  }

  const getSnippet = (htmlContent = '') => {
    const text = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > 165 ? `${text.substring(0, 162)}...` : text;
  };

  const capabilities = [
    {
      numeral: 'I',
      title: 'Global Brand & Ingredient Sourcing',
      description:
        'Importing fine fragrances from established international perfume houses alongside high-demand consumer beverages and nutritional formulations.',
    },
    {
      numeral: 'II',
      title: 'Commercial & Retail Distribution',
      description:
        'Operating from our Lagos head office to supply supermarkets, hospitality groups, wholesale merchants, and commercial buyers across Nigeria.',
    },
    {
      numeral: 'III',
      title: 'Industrial Flavour & Essence Supply',
      description:
        'Providing aromatic fragrance oils and flavour concentrates for Nigerian manufacturers in cosmetics, soaps, personal care, beverages, and confectionery.',
    },
    {
      numeral: 'IV',
      title: 'Disciplined Project Execution',
      description:
        'Approaching every commercial engagement through industry-standard conventions to meet exact client specifications with integrity and responsiveness.',
    },
  ];

  const milestones = [
    {
      date: 'January 1, 1989',
      title: 'Establishment in Nigeria',
      description:
        'Itulah Nigeria Limited commenced operations, building a foundation of dependable service to both private and public sector clients.',
    },
    {
      date: 'Strategic Growth',
      title: 'Diversified Expansion',
      description:
        'Expanded into complementary consumer and industrial sectors spanning fine fragrances, personal care, active sports nutrition, and beverages.',
    },
    {
      date: 'October 2026',
      title: 'Mikraid Beverage Portfolio',
      description:
        'Released the curated 5-SKU Mikraid Beverage Catalogue featuring Wild Octopus Hibiscus Liqueur and the Country Pride spirits range.',
    },
    {
      date: 'Ongoing',
      title: 'Enduring Value Creation',
      description:
        'Guided by seasoned professionals committed to quality, responsiveness, and long-term partnerships from our Lagos headquarters.',
    },
  ];

  return (
    <div>
      {/* 1. Editorial Hero Section */}
      <section className={styles.hero}>
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className="eyebrow">Established January 1, 1989 &middot; Lagos, Nigeria</span>
              <h1 className={styles.heroTitle}>
                Building a Legacy.{' '}
                <span className={styles.heroTitleAccent}>Creating Lasting Value.</span>
              </h1>
              <p className={styles.heroLead}>
                A diversified Nigerian enterprise committed to quality, innovation and enduring business relationships.
              </p>
              <div className={styles.heroActions}>
                <Button href="/businesses" variant="primary" arrow>
                  Discover Our Business
                </Button>
                <Button href="/about" variant="secondary">
                  About Itulah
                </Button>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroFramePrimary}>
                <Image
                  src="/img/fragrance11.jpeg"
                  alt="Fine fragrance and personal care presentation by Itulah Nigeria Limited"
                  fill
                  sizes="(max-width: 1023px) 60vw, 28vw"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
              <div className={styles.heroFrameColumn}>
                <div className={styles.heroFrameBottle}>
                  <Image
                    src="/img/sku_002_wild_octopus_750ml_clean.png"
                    alt="Wild Octopus Hibiscus Liqueur 750ml bottle"
                    fill
                    sizes="(max-width: 1023px) 40vw, 18vw"
                    style={{ objectFit: 'contain', padding: '16px' }}
                    priority
                  />
                </div>
                <div className={styles.heroFrameCaption}>
                  <span className={styles.heroCaptionLabel}>Diversified Portfolio</span>
                  <p className={styles.heroCaptionText}>
                    Beverages, Fragrances &amp; Active Nutrition
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Company Introduction */}
      <section className={styles.introSection}>
        <Container>
          <div className={styles.introGrid}>
            <Reveal>
              <span className="eyebrow">Corporate Heritage</span>
              <h2 className={styles.introQuote}>
                Over three decades of disciplined growth across Nigeria&apos;s private and public sectors.
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className={styles.introBody}>
                <p>
                  Since our inception on 1st January, 1989, Itulah Nigeria Limited has built a proven record of delivering reliable products and services to a wide spectrum of private and public sector clients.
                </p>
                <p>
                  Managed by seasoned professionals, we have pursued dynamic, diversified expansion—operating across curated beverages and spirits, fine fragrances and industrial flavours, and sports nutrition while keeping client satisfaction at the centre of every engagement.
                </p>

                <div className={styles.factsBar}>
                  <div className={styles.factItem}>
                    <span className={styles.factLabel}>Commenced Business</span>
                    <span className={styles.factValue}>Jan 1, 1989</span>
                  </div>
                  <div className={styles.factItem}>
                    <span className={styles.factLabel}>Headquarters</span>
                    <span className={styles.factValue}>Lagos, Nigeria</span>
                  </div>
                  <div className={styles.factItem}>
                    <span className={styles.factLabel}>Business Pillars</span>
                    <span className={styles.factValue}>Three Divisions</span>
                  </div>
                </div>

                <div>
                  <Button href="/about" variant="ghost" arrow>
                    Read Our Corporate Profile
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Business Divisions Overview */}
      <section className={styles.divisionsSection}>
        <Container>
          <div className={styles.sectionTopRow}>
            <SectionHeading
              eyebrow="Our Businesses"
              title="Three Core Divisions, One Standard of Excellence"
              lead="Each operating vertical combines international sourcing standards with deep knowledge of Nigerian commercial and consumer markets."
            />
            <Button href="/businesses" variant="secondary" arrow>
              Full Portfolio
            </Button>
          </div>

          <div className={styles.divisionsGrid}>
            {/* Division 01: Beverages & Spirits */}
            <Reveal>
              <article className={styles.divisionCard}>
                <div className={styles.divisionVisual}>
                  <div className={styles.bottleTrio}>
                    <div className={styles.bottleSlot}>
                      <Image
                        src="/img/sku_002_wild_octopus_750ml_clean.png"
                        alt="Wild Octopus Hibiscus Liqueur 750ml"
                        fill
                        sizes="(max-width: 960px) 30vw, 12vw"
                        style={{ objectFit: 'contain' }}
                      />
                    </div>
                    <div className={styles.bottleSlot}>
                      <Image
                        src="/img/sku_003_country_pride_gin_clean.png"
                        alt="Country Pride Gin 750ml"
                        fill
                        sizes="(max-width: 960px) 30vw, 12vw"
                        style={{ objectFit: 'contain' }}
                      />
                    </div>
                    <div className={styles.bottleSlot}>
                      <Image
                        src="/img/sku_005_country_pride_whiskey_cinnamon_clean.png"
                        alt="Country Pride Whiskey Cinnamon 750ml"
                        fill
                        sizes="(max-width: 960px) 30vw, 12vw"
                        style={{ objectFit: 'contain' }}
                      />
                    </div>
                  </div>
                </div>
                <div className={styles.divisionBody}>
                  <span className={styles.divisionIndex}>Division 01 &middot; Mikraid</span>
                  <h3 className={styles.divisionTitle}>Beverages &amp; Spirits</h3>
                  <p className={styles.divisionText}>
                    Curated distribution of Wild Octopus Hibiscus Liqueur (250 ml and 750 ml cartons) alongside Country Pride Gin, Whiskey, and Cinnamon Whiskey for wholesale and hospitality partners.
                  </p>
                  <Link href="/products?cat=beverages" className={styles.divisionLink}>
                    <span>Explore Beverages</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Division 02: Flavours & Fragrances */}
            <Reveal delay={80}>
              <article className={styles.divisionCard}>
                <div className={styles.divisionVisual}>
                  <Image
                    src="/img/fragrance7.jpeg"
                    alt="Frais and Wendie fine fragrance and body spray collection"
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.divisionBody}>
                  <span className={styles.divisionIndex}>Division 02 &middot; Aromatics</span>
                  <h3 className={styles.divisionTitle}>Flavours &amp; Fragrances</h3>
                  <p className={styles.divisionText}>
                    Fine fragrance oils and botanical flavour concentrates imported from premier global perfume houses for cosmetics, soaps, beverages, and confectionery, plus Wendie &amp; Frais retail body sprays.
                  </p>
                  <Link href="/products?cat=fragrance" className={styles.divisionLink}>
                    <span>Explore Fragrances</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Division 03: PULS Active Nutrition */}
            <Reveal delay={160}>
              <article className={styles.divisionCard}>
                <div className={styles.divisionVisual}>
                  <div className={styles.nutritionFrame}>
                    <Image
                      src="/img/Nutrition.png"
                      alt="PULS Nutrition whey protein, mass gainer, and pre-workout range"
                      fill
                      sizes="(max-width: 960px) 100vw, 33vw"
                      style={{ objectFit: 'contain', padding: '12px' }}
                    />
                  </div>
                </div>
                <div className={styles.divisionBody}>
                  <span className={styles.divisionIndex}>Division 03 &middot; PULS Nigeria</span>
                  <h3 className={styles.divisionTitle}>Sports &amp; Active Nutrition</h3>
                  <p className={styles.divisionText}>
                    Direct Nigerian distribution of PULS Nutrition whey protein complexes, mass gainers, pre-workout formulations, and athletic hydration accessories for fitness retailers and active consumers.
                  </p>
                  <Link href="/products?cat=nutrition" className={styles.divisionLink}>
                    <span>Explore Nutrition</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. Corporate Capabilities */}
      <section className={styles.capabilitiesSection}>
        <Container>
          <div className={styles.sectionTopRow}>
            <SectionHeading
              theme="dark"
              eyebrow="Our Capabilities"
              title="Structured Execution From Sourcing to Market"
              lead="Built on dependable supplier relationships, Lagos-based commercial distribution, and strict adherence to client requirements."
            />
            <Button href="/capabilities" variant="outlineLight" arrow>
              View Capabilities
            </Button>
          </div>

          <div className={styles.capGrid}>
            {capabilities.map((cap) => (
              <div key={cap.numeral} className={styles.capItem}>
                <span className={styles.capNumeral}>{cap.numeral}</span>
                <h3 className={styles.capTitle}>{cap.title}</h3>
                <p className={styles.capDesc}>{cap.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Company Heritage & Milestones */}
      <section className={styles.heritageSection}>
        <Container>
          <SectionHeading
            eyebrow="Heritage & Milestones"
            title="Continuity Built Over Three Decades"
            lead="A verified record of commercial longevity, measured diversification, and principled client service in Nigeria."
          />

          <div className={styles.milestonesGrid}>
            {milestones.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className={styles.milestoneCard}>
                  <span className={styles.milestoneDate}>{item.date}</span>
                  <h3 className={styles.milestoneTitle}>{item.title}</h3>
                  <p className={styles.milestoneDesc}>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Featured News & Announcements */}
      <section className={styles.newsSection}>
        <Container>
          <div className={styles.sectionTopRow}>
            <SectionHeading
              eyebrow="News & Insights"
              title="Corporate & Brand Perspectives"
              lead="Official publications, product background, and insights from our brand specialists."
            />
            <Button href="/blog" variant="secondary" arrow>
              All News &amp; Insights
            </Button>
          </div>

          {recentPosts.length === 1 ? (
            <article className={styles.newsFeaturedCard}>
              <div className={styles.newsImage}>
                <Image
                  src={recentPosts[0].imageUrl || '/img/sku_002_wild_octopus_750ml_clean.png'}
                  alt={recentPosts[0].title}
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: 'contain', backgroundColor: '#FAF7F2', padding: '16px' }}
                />
              </div>
              <div className={styles.newsContent}>
                <div className={styles.newsMeta}>
                  <span>{recentPosts[0].category || 'Corporate'}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{recentPosts[0].date}</span>
                  {recentPosts[0].author && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span>By {recentPosts[0].author}</span>
                    </>
                  )}
                </div>
                <h3 className={styles.newsTitle}>{recentPosts[0].title}</h3>
                <p className={styles.newsSnippet}>{getSnippet(recentPosts[0].content)}</p>
                <div>
                  <Button href={`/blog/${recentPosts[0].slug}`} variant="ghost" arrow>
                    Read Article
                  </Button>
                </div>
              </div>
            </article>
          ) : recentPosts.length > 1 ? (
            <div className={styles.newsGrid}>
              {recentPosts.map((post) => (
                <article key={post.id} className={styles.newsCard}>
                  <div className={styles.newsImage}>
                    <Image
                      src={post.imageUrl || '/img/logo.png'}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className={styles.newsContent}>
                    <div className={styles.newsMeta}>
                      <span>{post.category || 'Corporate'}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className={styles.newsTitle}>{post.title}</h3>
                    <p className={styles.newsSnippet}>{getSnippet(post.content)}</p>
                    <div>
                      <Button href={`/blog/${post.slug}`} variant="ghost" arrow>
                        Read Article
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="editorial-placeholder-note">
              No published corporate announcements are currently queued. Publish updates directly via the CMS portal.
            </div>
          )}
        </Container>
      </section>

      {/* 7. Partnership / Business Enquiry Call-to-Action */}
      <section className={styles.ctaSection}>
        <Container>
          <div className={styles.ctaPanel}>
            <div>
              <span className="eyebrow">Commercial Enquiries</span>
              <h2 className={styles.introQuote} style={{ marginTop: '14px' }}>
                Partner with an Established Nigerian Enterprise
              </h2>
              <p style={{ marginTop: '14px', color: 'var(--color-muted)', maxWidth: '56ch', lineHeight: 1.75 }}>
                Connect with our Lagos head office for wholesale beverage orders, industrial fragrance and flavour procurement, PULS nutrition retail partnerships, or formal quotations.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/contact" variant="primary" arrow>
                Contact Our Team
              </Button>
              <Button href="/quote" variant="secondary">
                Request a Quote
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
