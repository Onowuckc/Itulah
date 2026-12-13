import db from '@/lib/db';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  const baseUrl = 'https://www.itulahng.com';
  const lastModified = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/businesses',
    '/capabilities',
    '/products',
    '/gallery',
    '/blog',
    '/contact',
    '/quote',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.85,
  }));

  let postRoutes = [];
  try {
    postRoutes = db
      .prepare('SELECT slug FROM blogs ORDER BY id DESC')
      .all()
      .map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
      }));
  } catch (err) {
    console.error('Unable to include blog posts in sitemap:', err);
  }

  return [...staticRoutes, ...postRoutes];
}
