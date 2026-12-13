import { Suspense } from 'react';
import db from '@/lib/db';
import ProductList from './ProductList';

export const metadata = {
  title: 'Products & Solutions',
  description:
    'Browse the official catalogue of Itulah Nigeria Limited: Mikraid beverages and spirits, fine fragrances and flavour oils, and PULS nutrition supplements.',
  alternates: {
    canonical: 'https://www.itulahng.com/products',
  },
};

export const dynamic = 'force-dynamic';

export default function ProductsPage() {
  let initialProducts = [];
  try {
    initialProducts = db.prepare('SELECT * FROM products ORDER BY category ASC, id ASC').all();
  } catch (err) {
    console.error('Database query failed on ProductsPage mount:', err);
  }

  return (
    <Suspense fallback={<div style={{ padding: '120px 24px', textAlign: 'center', color: 'var(--color-muted)' }}>Loading product catalogue...</div>}>
      <ProductList initialProducts={initialProducts} />
    </Suspense>
  );
}
