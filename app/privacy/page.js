import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Itulah Nigeria Limited.',
  alternates: {
    canonical: 'https://www.itulahng.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal &amp; Governance"
        title="Privacy Policy"
        subtitle="Effective Date: July 17, 2026"
        breadcrumbLabel="Privacy Policy"
      />

      <section style={{ paddingBlock: 'clamp(48px, 6vw, 88px)', backgroundColor: 'var(--color-ivory)' }}>
        <Container size="narrow">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', lineHeight: 1.8 }}>
            <p>
              Itulah Nigeria Limited respects your privacy. We collect contact and commercial details submitted through our enquiry and quotation forms strictly to process quotation requests, fulfill product enquiries, and supply requested documentation.
            </p>
            <h2 style={{ fontSize: '1.75rem', marginTop: '16px' }}>1. Information Collection</h2>
            <p>
              We collect only the names, telephone numbers, email addresses, product enquiries, and uploaded specification files provided directly by you when submitting a contact or quotation form.
            </p>
            <h2 style={{ fontSize: '1.75rem', marginTop: '16px' }}>2. Information Use</h2>
            <p>
              Collected information is used strictly to prepare quotations, coordinate commercial orders, and communicate regarding beverages, fragrances and flavours, and PULS nutrition products. We do not sell or lease database records to third parties.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
