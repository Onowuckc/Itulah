import { Suspense } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import QuoteForm from './QuoteForm';
import styles from './page.module.css';

export const metadata = {
  title: 'Request a Quote',
  description:
    'Request a formal commercial quotation from Itulah Nigeria Limited for Mikraid beverages, fragrance & flavour oils, or PULS active nutrition.',
  alternates: {
    canonical: 'https://www.itulahng.com/quote',
  },
};

export default function QuotePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Commercial Desk"
        title="Request a Corporate Quote"
        subtitle="Submit your product requirements, wholesale carton volumes, or specification documents for a tailored commercial response."
        breadcrumbLabel="Request a Quote"
      />

      <section className={styles.section}>
        <Container size="narrow">
          <Suspense
            fallback={
              <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-muted)' }}>
                Loading quotation form...
              </div>
            }
          >
            <QuoteForm />
          </Suspense>
        </Container>
      </section>
    </div>
  );
}
