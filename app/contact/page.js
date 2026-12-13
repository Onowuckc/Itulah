import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import ContactForm from './ContactForm';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact Itulah Nigeria Limited at our Lagos Head Office in Ogudu Phase 2. Reach our team for wholesale beverages, fragrances & flavours, and PULS nutrition enquiries.',
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Head Office &amp; Inquiries"
        title="Contact Itulah Nigeria Limited"
        subtitle="Speak with our commercial and operations team regarding wholesale distribution, product procurement, or corporate partnerships."
        breadcrumbLabel="Contact Us"
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.grid}>
            <div className={styles.infoPanel}>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Head Office</span>
                <h2 className={styles.infoTitle}>Lagos Address</h2>
                <p className={styles.infoBody}>
                  Plot 4, Block 11, Prince Adesoji Ajose Street,
                  <br />
                  Ogudu Phase 2, Lagos, Nigeria.
                </p>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Telephone</span>
                <h2 className={styles.infoTitle}>Direct Lines</h2>
                <p className={styles.infoBody}>
                  <a href="tel:+2348079635408">+234 807 963 5408</a>
                  <br />
                  <a href="tel:+2348124491283">+234 812 449 1283</a>
                </p>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Electronic Mail</span>
                <h2 className={styles.infoTitle}>Official Email</h2>
                <p className={styles.infoBody}>
                  <a href="mailto:Info@itulahng.com">Info@itulahng.com</a>
                </p>
              </div>

              <div className={styles.quoteCallout}>
                <span className="eyebrow eyebrow-light">Document Uploads</span>
                <h3>Need a Formal Quotation?</h3>
                <p>
                  For bulk orders or enquiries requiring supporting purchase specifications or attachments, use our dedicated quotation portal.
                </p>
                <div style={{ marginTop: '6px' }}>
                  <Button href="/quote" variant="ivory" size="sm" arrow>
                    Open Quotation Form
                  </Button>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>

          <div className={styles.mapSection}>
            <div className={styles.mapHeader}>
              <h2 className={styles.mapTitle}>Head Office Location — Ogudu Phase 2, Lagos</h2>
              <span className={styles.infoLabel}>Plot 4, Block 11, Prince Adesoji Ajose St</span>
            </div>
            <iframe
              title="Map showing Itulah Nigeria Limited Head Office in Ogudu Phase 2, Lagos"
              src="https://maps.google.com/maps?q=Prince%20Adesoji%20Ajose%20Street%2C%20Ogudu%20Phase%202%2C%20Lagos%2C%20Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className={styles.mapFrame}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
