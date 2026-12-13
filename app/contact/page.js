import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import ContactForm from './ContactForm';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact Itulah Nigeria Limited at our Lagos head office in Ogudu Phase 2 for beverage, fragrance and flavour supply, PULS Nutrition distribution, or corporate enquiries.',
  alternates: {
    canonical: 'https://www.itulahng.com/contact',
  },
  openGraph: {
    title: 'Contact Itulah Nigeria Limited',
    description:
      'Speak with our Lagos team about wholesale beverages, fragrance and flavour supply, or active nutrition distribution.',
    url: 'https://www.itulahng.com/contact',
    images: [{ url: '/img/beverages/catalogue_cover.png' }],
  },
};

const CONTACT_DETAILS = [
  {
    label: 'Head office',
    value: (
      <>
        Plot 4, Block 11, Prince Adesoji Ajose Street,
        <br />
        Ogudu Phase 2, Lagos, Nigeria
      </>
    ),
  },
  {
    label: 'Telephone',
    value: (
      <>
        <a href="tel:+2348079635408">+234 807 963 5408</a>
        <br />
        <a href="tel:+2348124491283">+234 812 449 1283</a>
      </>
    ),
  },
  {
    label: 'Email',
    value: <a href="mailto:Info@itulahng.com">Info@itulahng.com</a>,
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Head Office"
        title="Contact Us"
        subtitle="Speak with our commercial and operations team about wholesale distribution, product procurement or corporate partnerships."
        breadcrumbLabel="Contact"
        meta={['Lagos, Nigeria', 'Commercial enquiries', 'Established 1989']}
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.layout}>
            <aside className={styles.details}>
              <div className={styles.detailsIntro}>
                <span className="eyebrow">Direct Contact</span>
                <h2>Our Lagos head office.</h2>
                <p>
                  All enquiries are received by our head office team. For formal quotations or
                  orders requiring supporting specifications, use the quote portal below.
                </p>
              </div>

              <dl className={styles.detailList}>
                {CONTACT_DETAILS.map((item) => (
                  <div key={item.label} className={styles.detailRow}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className={styles.quoteCallout}>
                <span className={styles.calloutLabel}>Formal quotation</span>
                <h3>Need pricing or a documented quote?</h3>
                <p>
                  The quote portal lets you specify products, volumes and delivery requirements so
                  our team can respond with accurate terms.
                </p>
                <Button href="/quote" variant="ivory" size="sm" arrow>
                  Open quote form
                </Button>
              </div>
            </aside>

            <ContactForm />
          </div>

          <figure className={styles.mapSection}>
            <figcaption className={styles.mapHeader}>
              <div>
                <span className={styles.mapLabel}>Find us</span>
                <h2 className={styles.mapTitle}>Ogudu Phase 2, Lagos</h2>
              </div>
              <a
                href="https://maps.google.com/?q=Prince+Adesoji+Ajose+Street,+Ogudu+Phase+2,+Lagos,+Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                Open in Google Maps <span aria-hidden="true">&rarr;</span>
              </a>
            </figcaption>
            <div className={styles.mapFrameWrap}>
              <iframe
                title="Map showing Itulah Nigeria Limited head office in Ogudu Phase 2, Lagos"
                src="https://maps.google.com/maps?q=Prince%20Adesoji%20Ajose%20Street%2C%20Ogudu%20Phase%202%2C%20Lagos%2C%20Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className={styles.mapFrame}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </figure>
        </Container>
      </section>
    </div>
  );
}
