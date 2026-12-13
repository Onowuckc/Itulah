import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';

export const metadata = {
  title: 'Terms of Service',
  description: 'Commercial Terms of Service for Itulah Nigeria Limited.',
  alternates: {
    canonical: 'https://www.itulahng.com/terms',
  },
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal &amp; Governance"
        title="Terms of Service"
        subtitle="Last Updated: July 17, 2026"
        breadcrumbLabel="Terms of Service"
      />

      <section style={{ paddingBlock: 'clamp(48px, 6vw, 88px)', backgroundColor: 'var(--color-ivory)' }}>
        <Container size="narrow">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', lineHeight: 1.8 }}>
            <p>
              Welcome to the corporate website of Itulah Nigeria Limited. By accessing this platform, you agree to comply with our commercial terms regarding product enquiries, quotations, and distribution.
            </p>
            <h2 style={{ fontSize: '1.75rem', marginTop: '16px' }}>1. Quote Validity</h2>
            <p>
              Quotations issued via our online portal or follow-up correspondence remain estimates valid for 30 calendar days from the date of issue, subject to stock availability and prevailing market conditions.
            </p>
            <h2 style={{ fontSize: '1.75rem', marginTop: '16px' }}>2. Intellectual Property</h2>
            <p>
              All materials on this website, including corporate identity marks and product photography for Wild Octopus Hibiscus Liqueur, Country Pride spirits, Wendie &amp; Frais fragrances, and PULS Nutrition, belong to Itulah Nigeria Limited or its respective brand partners.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
