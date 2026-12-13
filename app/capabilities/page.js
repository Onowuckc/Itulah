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
    'Discover the operational capabilities of Itulah Nigeria Limited across global sourcing, industrial fragrance & flavour supply, wholesale beverage distribution, and project execution.',
};

export default function CapabilitiesPage() {
  const pillars = [
    {
      numeral: '01',
      title: 'International Sourcing & Brand Stewardship',
      description:
        'We partner with leading global fragrance houses and brand owners to import and steward fine perfumery oils, flavour formulations, beverages, and active nutrition products tailored for the Nigerian market.',
      tags: ['Global Perfume Houses', 'Brand Representation', 'Import Sourcing'],
      image: '/img/fragrance7.jpeg',
      alt: 'Frais Collections studio bottle presentation',
      contain: false,
    },
    {
      numeral: '02',
      title: 'Commercial & Retail Distribution',
      description:
        'Operating from our head office and distribution hub in Ogudu Phase 2, Lagos, we coordinate reliable supply to supermarkets, hospitality venues, retail outlets, and wholesale trade partners.',
      tags: ['Lagos Distribution Hub', 'Supermarkets & Retail', 'Hospitality Supply'],
      image: '/img/beverages/catalogue_cover.png',
      alt: 'Mikraid Beverage Catalogue 5-SKU commercial lineup',
      contain: false,
    },
    {
      numeral: '03',
      title: 'B2B Industrial Fragrance & Flavour Supply',
      description:
        'We supply concentrated aromatic oils, botanical extracts, and flavour formulations engineered for manufacturers producing fine perfumes, cosmetics, soaps, personal care lines, beverages, and confectionery.',
      tags: ['Cosmetics & Soaps', 'Food & Beverages', 'Confectionery Flavours'],
      image: '/img/Fragrance2.jpeg',
      alt: 'Wendie Collections retail pack and body sprays',
      contain: false,
    },
    {
      numeral: '04',
      title: 'Structured Project & Client Execution',
      description:
        'Every engagement is executed in line with industry-standard conventions and a clear commitment to meeting exact client specifications—uncompromised by any vested interest and backed by seasoned professionals.',
      tags: ['Private & Public Sector', 'Client Specifications', 'Quality Discipline'],
      image: '/img/Nutrition.png',
      alt: 'PULS Nutrition product range',
      contain: true,
    },
  ];

  const sectors = [
    {
      title: 'Hospitality & Beverage Trade',
      description: 'Carton-level supply of Wild Octopus Hibiscus Liqueur and Country Pride spirits to distributors, lounges, and hospitality buyers.',
    },
    {
      title: 'Cosmetics & Personal Care Manufacturing',
      description: 'Supply of aromatic fragrance oils and botanical essences for soaps, body care, and fine perfumery producers.',
    },
    {
      title: 'Food & Confectionery Producers',
      description: 'Vibrant citrus and tropical flavour concentrates designed for beverage and confectionery applications.',
    },
    {
      title: 'Supermarkets & Modern Retail',
      description: 'Direct retail placement of Wendie and Frais 100 ml body spray collections across commercial outlets.',
    },
    {
      title: 'Fitness & Active Lifestyle Channels',
      description: 'Distribution of PULS Nutrition whey protein complexes, mass gainers, pre-workouts, and athletic accessories.',
    },
    {
      title: 'Private & Public Sector Procurement',
      description: 'Formal quotation and specification-led fulfilment backed by over three decades of Nigerian commercial experience.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Operational Excellence"
        title="Our Capabilities"
        subtitle="Disciplined sourcing, commercial distribution, and specification-driven execution built across Nigeria since 1989."
        breadcrumbLabel="Our Capabilities"
      />

      {/* Core Capability Pillars */}
      <section className={`${styles.section} ${styles.ivory}`}>
        <Container>
          <div className={styles.pillarsList}>
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.numeral} delay={idx * 60}>
                <article className={styles.pillarRow}>
                  <div className={styles.pillarNumber}>{pillar.numeral}</div>

                  <div className={styles.pillarContent}>
                    <h2>{pillar.title}</h2>
                    <p>{pillar.description}</p>
                    <div className={styles.pillarTags}>
                      {pillar.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.pillarMedia}>
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(max-width: 960px) 100vw, 35vw"
                      style={{
                        objectFit: pillar.contain ? 'contain' : 'cover',
                        padding: pillar.contain ? '10px' : '0',
                        backgroundColor: pillar.contain ? '#FFFFFF' : 'transparent',
                      }}
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="editorial-placeholder-note" style={{ marginTop: '40px' }}>
            <strong>Documentation Note:</strong> Specific operational metrics such as warehouse capacity, delivery fleet statistics, and formal regulatory/quality certificates are intentionally omitted until verified documentation is provided by Itulah Nigeria Limited.
          </div>
        </Container>
      </section>

      {/* Sectors Served */}
      <section className={`${styles.section} ${styles.stone}`}>
        <Container>
          <SectionHeading
            eyebrow="Market Reach"
            title="Industries &amp; Commercial Channels Served"
            lead="Our operating model bridges international producers and Nigerian commercial buyers across six core channels."
          />

          <div className={styles.sectorsGrid}>
            {sectors.map((sector) => (
              <div key={sector.title} className={styles.sectorCard}>
                <h3>{sector.title}</h3>
                <p>{sector.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Standards CTA Band */}
      <section className={`${styles.section} ${styles.forest}`}>
        <Container>
          <div className={styles.standardsSplit}>
            <div>
              <span className="eyebrow eyebrow-light">Commercial Partnerships</span>
              <h2>Discuss Your Supply Requirements</h2>
              <p>
                Whether you are seeking wholesale beverage allocations, fragrance and flavour formulations, or PULS Nutrition retail stock, our Lagos commercial team provides prompt specifications and formal quotations.
              </p>
            </div>
            <div className={styles.standardsActions}>
              <Button href="/quote" variant="ivory" arrow>
                Request a Quote
              </Button>
              <Button href="/contact" variant="outlineLight">
                Contact Head Office
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
