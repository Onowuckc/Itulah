import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import GalleryGrid from './GalleryGrid';
import styles from './page.module.css';

export const metadata = {
  title: 'Gallery',
  description:
    'A visual archive of the Itulah Nigeria Limited portfolio — Mikraid beverages, Wendie and Frais fragrance collections, and PULS active nutrition.',
  alternates: {
    canonical: 'https://www.itulahng.com/gallery',
  },
  openGraph: {
    title: 'Gallery | Itulah Nigeria Limited',
    description:
      'Curated product photography from the Itulah Nigeria Limited portfolio.',
    url: 'https://www.itulahng.com/gallery',
    images: [{ url: '/img/beverages/catalogue_cover.png' }],
  },
};

export default function GalleryPage() {
  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Visual Archive"
        title="Gallery"
        subtitle="Selected imagery across our beverage catalogue, fragrance collections and active nutrition portfolio."
        breadcrumbLabel="Gallery"
        meta={['Beverages', 'Fragrances', 'Nutrition']}
      />

      <section className={styles.section}>
        <Container>
          <GalleryGrid />
        </Container>
      </section>
    </div>
  );
}
