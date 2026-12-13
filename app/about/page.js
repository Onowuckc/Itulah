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
    'Discover Itulah Nigeria Limited — established on 1 January 1989. Explore our corporate history, vision, mission, values and heritage.',
  alternates: {
    canonical: 'https://www.itulahng.com/about',
  },
  openGraph: {
    title: 'About Itulah Nigeria Limited',
    description:
      'A diversified Nigerian enterprise established in 1989, serving private and public sector clients with discipline, integrity and diversified commercial expertise.',
    url: 'https://www.itulahng.com/about',
    images: [{ url: '/img/beverages/catalogue_cover.png' }],
  },
};

const VALUES = [
  {
    index: '01',
    name: 'Integrity',
    description: 'Conducting every engagement with honesty and consistency.',
  },
  {
    index: '02',
    name: 'Professionalism',
    description: 'Applying disciplined standards to every client relationship.',
  },
  {
    index: '03',
    name: 'Commitment',
    description: 'Seeing each brief through with focus and accountability.',
  },
  {
    index: '04',
    name: 'Responsiveness',
    description: 'Responding promptly to the needs of our partners.',
  },
  {
    index: '05',
    name: 'Can-do attitude',
    description: 'Approaching challenges with resolve and commercial pragmatism.',
  },
];

const MILESTONES = [
  {
    period: '1 January 1989',
    title: 'Commencement of operations',
    description:
      'Itulah Nigeria Limited commenced business, establishing a commitment to dependable products and quality service across private and public sector clients.',
  },
  {
    period: 'Diversified growth',
    title: 'Multi-sector expansion',
    description:
      'Embarked on structured business expansion across beverages and spirits, fine fragrances and industrial flavours, and sports nutrition distribution.',
  },
  {
    period: 'October 2026',
    title: 'Mikraid beverage catalogue',
    description:
      'Issued the curated five-SKU Mikraid Beverage Catalogue featuring Wild Octopus Hibiscus Liqueur alongside Country Pride Gin, Whiskey and Cinnamon Whiskey.',
  },
  {
    period: 'Today',
    title: 'Enduring client partnerships',
    description:
      'Continuing to serve commercial, industrial, hospitality and retail channels from our Lagos head office.',
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Corporate Profile"
        title="About Itulah"
        subtitle="Serving private and public sector clients with discipline, integrity and diversified commercial expertise since 1 January 1989."
        breadcrumbLabel="About Itulah"
        meta={['Established 1989', 'Lagos, Nigeria', 'Diversified enterprise']}
      />

      {/* Company overview */}
      <section className={styles.overview}>
        <Container>
          <div className={styles.overviewGrid}>
            <div className={styles.mediaColumn}>
              <figure className={styles.mediaFrame}>
                <Image
                  src="/img/fragrance11.jpeg"
                  alt="Fine fragrance presentation from the Itulah Nigeria Limited portfolio"
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </figure>
              <figcaption className={styles.mediaCaption}>
                <span>Portfolio in focus</span>
                <span>Personal care &amp; fragrance</span>
              </figcaption>
            </div>

            <Reveal className={styles.narrative}>
              <span className="eyebrow">Establishment &amp; Heritage</span>
              <h2>Our journey since 1989.</h2>
              <p>
                Since inception, Itulah Nigeria Limited has been endowed with a successful history
                of providing quality services to a vast array of private and public sector clients.
              </p>
              <p>
                We commenced business on 1 January 1989 and have consistently embarked on a series
                of dynamic and diversified business expansion initiatives. Ever since, we have
                grown successful businesses in sectors ranging from premium beverages and sports
                nutrition to fragrance and flavour distribution.
              </p>
              <p>
                We have grown with the ability to create and respond directly to market
                opportunities. Customer satisfaction and the consistent delivery of high-quality
                solutions are essential to our philosophy, and we approach every engagement in the
                same proven manner.
              </p>
              <p>
                Each project is implemented in line with industry-standard conventions, with a
                commitment to meeting the client&apos;s exact requirements and backed by seasoned
                professionals.
              </p>
              <div className={styles.narrativeActions}>
                <Button href="/businesses" variant="primary" arrow>
                  Explore our businesses
                </Button>
                <Button href="/contact" variant="secondary">
                  Contact head office
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Facts */}
      <section className={styles.factsBand} aria-label="Corporate facts">
        <Container>
          <div className={styles.factsGrid}>
            <div>
              <span>Established</span>
              <strong>1 January 1989</strong>
            </div>
            <div>
              <span>Head office</span>
              <strong>Lagos, Nigeria</strong>
            </div>
            <div>
              <span>Operating divisions</span>
              <strong>Three</strong>
            </div>
            <div>
              <span>Client base</span>
              <strong>Private &amp; public sector</strong>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision & mission */}
      <section className={styles.direction}>
        <Container>
          <SectionHeading
            eyebrow="Corporate Direction"
            title="Purpose, clearly stated."
            lead="Our vision and mission define how we serve customers, partners and stakeholders across every division."
          />

          <div className={styles.directionGrid}>
            <Reveal>
              <article className={styles.directionCard}>
                <span className={styles.cardIndex}>01 &middot; Vision</span>
                <h3>To create value through superior products and services.</h3>
                <p>
                  To serve our esteemed customers with superior products and services that create
                  value, driven by our ardour and commitment to excellence.
                </p>
              </article>
            </Reveal>

            <Reveal delay={80}>
              <article className={styles.directionCard}>
                <span className={styles.cardIndex}>02 &middot; Mission</span>
                <h3>To deliver satisfaction while ensuring sustainable growth.</h3>
                <p>
                  To provide products and services that deliver satisfaction to our customers
                  whilst ensuring sustainable growth, utilising best practices and assuring value
                  to our stakeholders.
                </p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <Container>
          <div className={styles.valuesGrid}>
            <div className={styles.valuesIntro}>
              <span className="eyebrow">Guiding Principles</span>
              <h2>Our core values.</h2>
              <p>
                Five principles govern how we engage clients, supply partners and stakeholders
                across every division.
              </p>
            </div>

            <ol className={styles.valuesList}>
              {VALUES.map((value, index) => (
                <li key={value.name}>
                  <Reveal delay={index * 40} className={styles.valueRow}>
                    <span>{value.index}</span>
                    <div>
                      <h3>{value.name}</h3>
                      <p>{value.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Corporate belief */}
      <section className={`${styles.belief} on-dark`}>
        <Container size="narrow">
          <span className="eyebrow eyebrow-light">Our Corporate Belief</span>
          <blockquote>
            &ldquo;We believe in making a difference by ensuring full customer satisfaction. We
            stand for value, quality, innovation, fun, and senses of competitive
            challenges.&rdquo;
          </blockquote>
        </Container>
      </section>

      {/* Milestones */}
      <section className={styles.milestones} id="milestones">
        <Container>
          <div className={styles.milestonesHead}>
            <SectionHeading
              eyebrow="Verified Chronology"
              title="Corporate milestones."
              lead="Documented milestones reflecting our continuity and measured expansion since 1989."
            />
          </div>

          <ol className={styles.timeline}>
            {MILESTONES.map((item) => (
              <li key={item.title}>
                <span className={styles.timelinePeriod}>{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.leadershipNote}>
            <span className={styles.noteLabel}>Corporate governance &amp; leadership</span>
            <h3>Executive and board profiles</h3>
            <p>
              Verified biographies, board designations and official corporate portraits are
              published only from company-approved records. These materials are pending receipt
              from Itulah Nigeria Limited management.
            </p>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className={`${styles.cta} on-dark`}>
        <Container>
          <div className={styles.ctaInner}>
            <div>
              <span className="eyebrow eyebrow-light">Partnership</span>
              <h2>Build a lasting commercial relationship.</h2>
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
