import Image from 'next/image';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import styles from './page.module.css';

export const metadata = {
  title: 'About Itulah',
  description:
    'Discover Itulah Nigeria Limited — founded on 1st January, 1989. Explore our corporate history, vision, mission, core values, and heritage.',
};

export default function AboutPage() {
  const values = [
    { index: '01', name: 'Integrity' },
    { index: '02', name: 'Professionalism' },
    { index: '03', name: 'Commitment' },
    { index: '04', name: 'Responsiveness' },
    { index: '05', name: 'Can-do Attitude' },
  ];

  const milestones = [
    {
      period: 'January 1, 1989',
      title: 'Commencement of Operations',
      description:
        'Itulah Nigeria Limited commenced business on 1st January, 1989, establishing a commitment to dependable products and quality service across private and public sector clients.',
    },
    {
      period: 'Diversified Expansion',
      title: 'Multi-Sector Growth Initiatives',
      description:
        'Embarked on structured business expansion initiatives across beverages and spirits, fine fragrances and industrial flavours, and sports nutrition distribution.',
    },
    {
      period: 'October 2026',
      title: 'Mikraid Beverage Catalogue Release',
      description:
        'Issued the curated 5-SKU Mikraid Beverage Catalogue featuring Wild Octopus Hibiscus Liqueur (250 ml and 750 ml) alongside Country Pride Gin, Whiskey, and Cinnamon Whiskey.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Corporate Background"
        title="About Itulah Nigeria Limited"
        subtitle="Serving private and public sector clients with discipline, integrity, and diversified commercial expertise since 1st January, 1989."
        breadcrumbLabel="About Itulah"
      />

      {/* Company Overview & History */}
      <section className={`${styles.section} ${styles.ivory}`}>
        <Container>
          <div className={styles.historyGrid}>
            <div className={styles.mediaColumn}>
              <div className={styles.mediaFrame}>
                <Image
                  src="/img/fragrance11.jpeg"
                  alt="Itulah Nigeria Limited — Corporate brand and product presentation"
                  fill
                  sizes="(max-width: 960px) 100vw, 40vw"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
              <p className={styles.mediaCaption}>
                Product presentation from our Personal Care &amp; Fragrance distribution vertical, overseen from our Ogudu Phase 2, Lagos headquarters.
              </p>
            </div>

            <Reveal>
              <div className={styles.narrative}>
                <span className="eyebrow">Establishment &amp; Heritage</span>
                <h2>Our Journey Since 1989</h2>
                <p>
                  Since inception, Itulah Nigeria Limited has been endowed with a successful history of providing quality services to a vast array of private and public sector clients.
                </p>
                <p>
                  We commenced business on 1st January, 1989 and have consistently embarked on a series of dynamic and diversified business expansion initiatives. Ever since, we have gone on to grow highly successful businesses in sectors ranging from premium beverages and sports nutrition to fragrance and flavours distribution.
                </p>
                <p>
                  We have grown with the ability to create and respond directly to market opportunities. Customer satisfaction and consistent delivery of high-quality solutions are essential to our philosophy, and we approach every engagement in the same proven manner.
                </p>
                <p>
                  Each project is implemented based on industry-standard conventions with a striving commitment to meet the client&apos;s exact requirements, uncompromised by any vested interest. We are a highly diversified and multifaceted organization managed by seasoned professionals.
                </p>
                <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <Button href="/businesses" variant="primary" arrow>
                    Explore Our Businesses
                  </Button>
                  <Button href="/contact" variant="secondary">
                    Contact Head Office
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className={`${styles.section} ${styles.stone}`}>
        <Container>
          <div className={styles.mvGrid}>
            <Reveal>
              <div className={styles.mvCard}>
                <span className="eyebrow">Corporate Direction</span>
                <h2>Our Vision</h2>
                <p>
                  To serve our esteemed customers with superior products and services that create value, driven by our ardour and commitment to excellence.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className={styles.mvCard}>
                <span className="eyebrow">Operating Purpose</span>
                <h2>Our Mission</h2>
                <p>
                  To provide products and services that deliver satisfaction to our customers whilst ensuring sustainable growth, utilizing best practices and assuring value to our stakeholders.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className={`${styles.section} ${styles.ivory}`}>
        <Container>
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Our Core Values"
            lead="Five principles that govern how we engage clients, supply partners, and stakeholders across every division."
          />

          <div className={styles.valuesGrid}>
            {values.map((v) => (
              <div key={v.name} className={styles.valueCell}>
                <span className={styles.valueIndex}>{v.index}</span>
                <h3 className={styles.valueTitle}>{v.name}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Corporate Belief */}
      <section className={`${styles.section} ${styles.forest}`}>
        <Container>
          <div className={styles.beliefQuote}>
            <span className="eyebrow eyebrow-light">Our Corporate Belief</span>
            <blockquote>
              &ldquo;We believe in making a difference by ensuring full customer satisfaction. We stand for value, quality, innovation, fun, and senses of competitive challenges.&rdquo;
            </blockquote>
          </div>
        </Container>
      </section>

      {/* Milestones & Leadership */}
      <section className={`${styles.section} ${styles.ivory}`}>
        <Container>
          <SectionHeading
            eyebrow="Verified Chronology"
            title="Corporate Milestones &amp; Governance"
            lead="Documented milestones reflecting our continuity since 1989."
          />

          <div className={styles.milestoneList}>
            {milestones.map((item) => (
              <div key={item.title} className={styles.milestoneRow}>
                <div className={styles.milestoneTime}>{item.period}</div>
                <div className={styles.milestoneBody}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.placeholderBox} aria-label="Leadership profile notice">
            <span className={styles.placeholderTag}>Corporate Governance &amp; Leadership — Content Pending Submission</span>
            <h3>Executive Leadership &amp; Board Profiles</h3>
            <p>
              Verified executive biographies, board designations, and official corporate portraits are maintained exclusively from company-approved records and will be published in this section upon receipt from Itulah Nigeria Limited management.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
