import Image from 'next/image';
import Link from 'next/link';
import db from '@/lib/db';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export const metadata = {
  title: 'News & Insights',
  description:
    'Corporate announcements, product background and perspectives from the Itulah Nigeria Limited brand and commercial teams.',
  alternates: {
    canonical: 'https://www.itulahng.com/blog',
  },
  openGraph: {
    title: 'News & Insights | Itulah Nigeria Limited',
    description:
      'Corporate announcements and brand perspectives from Itulah Nigeria Limited.',
    url: 'https://www.itulahng.com/blog',
    images: [{ url: '/img/beverages/catalogue_cover.png' }],
  },
};

export const dynamic = 'force-dynamic';

function getSnippet(htmlContent = '', limit = 165) {
  const text = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > limit ? `${text.substring(0, limit - 3)}...` : text;
}

export default function BlogPage() {
  let posts = [];
  try {
    posts = db.prepare('SELECT * FROM blogs ORDER BY id DESC').all();
  } catch (err) {
    console.error('Database query failed on BlogPage mount:', err);
  }

  const [featuredPost, ...otherPosts] = posts;

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Publications"
        title="News & Insights"
        subtitle="Official announcements, product background and considered perspectives from our brand and commercial teams."
        breadcrumbLabel="News & Insights"
      />

      <section className={styles.section}>
        <Container>
          {posts.length === 0 ? (
            <div className="editorial-placeholder-note">
              <strong>No articles yet:</strong> Corporate publications added through the CMS will
              appear here automatically.
            </div>
          ) : (
            <>
              {featuredPost && (
                <article className={styles.featured}>
                  <Link href={`/blog/${featuredPost.slug}`} className={styles.featuredMedia}>
                    <Image
                      src={featuredPost.imageUrl || '/img/logo.png'}
                      alt={featuredPost.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 52vw"
                      style={{ objectFit: 'contain', padding: 'clamp(20px, 4vw, 48px)' }}
                      priority
                    />
                    <span className={styles.featuredTag}>Featured</span>
                  </Link>

                  <div className={styles.featuredBody}>
                    <div className={styles.meta}>
                      <span>{featuredPost.category || 'Corporate'}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{featuredPost.date}</span>
                      {featuredPost.author && (
                        <>
                          <span aria-hidden="true">&middot;</span>
                          <span>By {featuredPost.author}</span>
                        </>
                      )}
                    </div>

                    <h2 className={styles.featuredTitle}>
                      <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                    </h2>

                    <p className={styles.featuredDesc}>
                      {getSnippet(featuredPost.content, 240)}
                    </p>

                    <Button href={`/blog/${featuredPost.slug}`} variant="ghost" arrow>
                      Read the article
                    </Button>
                  </div>
                </article>
              )}

              {otherPosts.length > 0 && (
                <div className={styles.archive}>
                  <div className={styles.archiveHead}>
                    <span className="eyebrow">Archive</span>
                    <span className={styles.archiveCount}>
                      {otherPosts.length} {otherPosts.length === 1 ? 'article' : 'articles'}
                    </span>
                  </div>

                  <ul className={styles.postList}>
                    {otherPosts.map((post) => (
                      <li key={post.id}>
                        <Link href={`/blog/${post.slug}`} className={styles.postRow}>
                          <div className={styles.postMeta}>
                            <span>{post.category || 'Corporate'}</span>
                            <span>{post.date}</span>
                          </div>
                          <div className={styles.postCopy}>
                            <h3>{post.title}</h3>
                            <p>{getSnippet(post.content)}</p>
                          </div>
                          <span className={styles.postArrow} aria-hidden="true">
                            &rarr;
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </div>
  );
}
