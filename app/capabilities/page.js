import Image from 'next/image';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import styles from './page.module.css';

export const metadata = {
  title: 'Our Capabilities',
  description:
    'International sourcing, Lagos-based distribution, industrial fragrance and flavour supply, and specification-led project execution from Itulah Nigeria Limited.',
  alternates: {
    canonical: 'https://www.itulahng.com/capabilities',
  },
  openGraph: {
    title: 'Our Capabilities | Itulah Nigeria Limited',
    description:
      'How Itulah Nigeria Limited sources, supplies and distributes across Nigerian commercial channels.',
    url: 'https://www.itulahng.com/capabilities',
    images: [{ url: '/img/beverages/catalogue_cover.png' }],
  },
};

const PILLARS = [
  {
    index: '01',
    title: 'International sourcing & brand stewardship',
    description:
      'We work with established global fragrance houses and brand owners to import fine perfumery oils, flavour formulations, beverages and active nutrition products suited to the Nigerian market.',
    image: '/img/fragrance7.jpeg',
    alt: 'Frais Collections perfume body spray studio presentation',
    fit: 'cover',
  },
  {
    index: '02',
    title: 'Commercial & retail distribution',
    description:
      'From our head office and distribution base in Ogudu Phase 2, Lagos, we coordinate supply to supermarkets, hospitality venues, retail outlets and wholesale trade partners.',
    image: '/img/beverages/catalogue_cover.png',
    alt: 'Mikraid Beverage Catalogue five-SKU commercial range',
    fit: 'cover',
  },
  {
    index: '03',
    title: 'Industrial fragrance & flavour supply',
    description:
      'We supply concentrated aromatic oils, botanical extracts and flavour formulations for manufacturers producing perfumes, cosmetics, soaps, personal care lines, beverages and confectionery.',
    image: '/img/Fragrance2.jpeg',
    alt: 'Wendie Collections retail carton and body sprays',
    fit: 'cover',
  },
  {
    index: '04',
    title: 'Structured project & client execution',
    description:
      'Every engagement follows industry-standard conventions and a clear commitment to exact client specifications — delivered by seasoned professionals and free of conflicting vested interest.',
    image: '/img/Nutrition.png',
    alt: 'PULS Nutrition product range',
    fit: 'contain',
  },
];

const SECTORS = [
  {
    title: 'Hospitality & beverage trade',
    description:
      'Carton-level supply of Wild Octopus Hibiscus Liqueur and Country Pride spirits to distributors, lounges and hospitality buyers.',
  },
  {
    title: 'Cosmetics & personal care',
    description:
      'Aromatic fragrance oils and botanical essences for soaps, body care and fine perfumery producers.',
  },
  {
    title: 'Food & confectionery',
    description:
      'Citrus and tropical flavour concentrates formulated for beverage and confectionery applications.',
  },
  {
    title: 'Supermarkets & modern retail',
    description:
      'Retail placement of Wendie and Frais 100 ml body spray collections across commercial outlets.',
  },
  {
    title: 'Fitness & active lifestyle',
    description:
      'Distribution of PULS Nutrition whey proteins, mass gainers, pre-workouts and training accessories.',
  },
  {
    title: 'Public & private procurement',
    description:
      'Formal quotation and specification-led fulfilment, backed by commercial experience dating to 1989.',
  },
];

const PROCESS = [
  {
    step: 'Source',
    detail:
      'We identify products and materials from established international suppliers and brand owners.',
  },
  {
    step: 'Specify',
    detail:
      'Requirements, packaging and volumes are agreed in writing before any order is placed.',
  },
  {
    step: 'Import',
    detail:
      'Goods are consolidated and cleared into Nigeria with attention to documentation and handling.',
  },
  {
    step: 'Supply',
    detail:
      'Orders are distributed from Lagos to trade, retail, hospitality and industrial buyers.',
  },
];

export default function CapabilitiesPage() {
  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Operational Excellence"
        title="Our Capabilities"
        subtitle="Disciplined sourcing, dependable distribution and specification-led execution, built across Nigeria since 1989."
        breadcrumbLabel="Our Capabilities"
        meta={['International sourcing', 'Lagos distribution', 'Specification-led']}
      />

      {/* Statement */}
      <section className={styles.statement}>
        <Container>
          <div className={styles.statementGrid}>
            <Reveal className={styles.statementLead}>
              <span className="eyebrow">Our Operating Model</span>
              <h2>
                From source to shelf, one accountable partner.
              </h2>
            </Reveal>
            <Reveal delay={80} className={styles.statementBody}>
              <p>
                Itulah Nigeria Limited connects international producers and brand owners with
                Nigerian commercial buyers. We handle sourcing, specification, importation and
                distribution as a single, coordinated function.
              </p>
              <p>
                That continuity matters: our clients deal with one team that understands the
                product, the paperwork and the market it is entering.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section className={styles.pillars} aria-label="Core capabilities">
        <Container>
          <div className={styles.sectionHead}>
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Four disciplines, applied consistently."
            />
          </div>

          <div className={styles.pillarList}>
            {PILLARS.map((pillar) => (
              <article key={pillar.index} className={styles.pillarRow}>
                <Reveal className={styles.pillarCopy}>
                  <span className={styles.pillarIndex}>{pillar.index}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </Reveal>

                <div className={styles.pillarMedia}>
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 38vw"
                    style={{
                      objectFit: pillar.fit,
                      padding: pillar.fit === 'contain' ? 'clamp(16px, 3vw, 32px)' : '0',
                      backgroundColor: pillar.fit === 'contain' ? 'var(--color-alabaster)' : 'transparent',
                    }}
                  />
                </div>
              </article>
            ))}
          </div>

          <div className="editorial-placeholder-note" role="note">
            <strong>Documentation note:</strong> Operational metrics such as warehouse capacity,
            fleet size and formal regulatory certificates are intentionally omitted until verified
            documentation is supplied by Itulah Nigeria Limited.
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className={`${styles.process} on-dark`}>
        <Container>
          <div className={styles.processHead}>
            <SectionHeading
              theme="dark"
              eyebrow="How We Work"
              title="A clear path from enquiry to delivery."
            />
          </div>

          <ol className={styles.processGrid}>
            {PROCESS.map((item, index) => (
              <li key={item.step} className={styles.processCell}>
                <Reveal delay={index * 50} className={styles.processStep}>
                  <span className={styles.stepIndex}>0{index + 1}</span>
                  <h3>{item.step}</h3>
                  <p>{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Sectors */}
      <section className={styles.sectors}>
        <Container>
          <div className={styles.sectorsHead}>
            <SectionHeading
              eyebrow="Market Reach"
              title="Channels we serve."
              lead="Our operating model bridges international producers and Nigerian commercial buyers across six core channels."
            />
          </div>

          <ul className={styles.sectorList}>
            {SECTORS.map((sector) => (
              <li key={sector.title} className={styles.sectorRow}>
                <h3>{sector.title}</h3>
                <p>{sector.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <Container>
          <div className={styles.ctaInner}>
            <div>
              <span className="eyebrow">Commercial Partnerships</span>
              <h2>Discuss your supply requirements.</h2>
              <p>
                Whether you need wholesale beverage allocations, fragrance and flavour
                formulations, or PULS Nutrition retail stock, our Lagos commercial team provides
                specifications and formal quotations.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/quote" variant="primary" arrow>
                Request a quote
              </Button>
              <Button href="/contact" variant="secondary">
                Contact head office
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
