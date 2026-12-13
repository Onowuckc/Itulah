import Image from 'next/image';
import Link from 'next/link';
import db from '@/lib/db';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import styles from './page.module.css';

export const metadata = {
  title: 'News & Insights',
  description:
    'Corporate news, brand perspectives, and official articles from Itulah Nigeria Limited.',
};

export const dynamic = 'force-dynamic';

export default function BlogPage() {
  let posts = [];
  try {
    posts = db.prepare('SELECT * FROM blogs ORDER BY id DESC').all();
  } catch (err) {
    console.error('Database query failed on BlogPage mount:', err);
  }

  const getSnippet = (htmlContent = '') => {
    const text = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > 165 ? `${text.substring(0, 162)}...` : text;
  };

  const [featuredPost, ...otherPosts] = posts;

  return (
    <div>
      <PageHeader
        eyebrow="Publications"
        title="News &amp; Insights"
        subtitle="Official announcements, product perspectives, and insights from our brand and commercial teams."
        breadcrumbLabel="News & Insights"
      />

      <section className={styles.section}>
        <Container>
          {posts.length === 0 ? (
            <div className="editorial-placeholder-note">
              No corporate articles are currently published. New articles published through the CMS portal will appear here automatically.
            </div>
          ) : (
            <>
              {featuredPost && (
                <article className={styles.featuredArticle}>
                  <div className={styles.featuredMedia}>
                    <Image
                      src={featuredPost.imageUrl || '/img/logo.png'}
                      alt={featuredPost.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 45vw"
                      style={{ objectFit: 'contain', padding: '16px' }}
                      priority
                    />
                  </div>
                  <div className={styles.featuredBody}>
                    <div className={styles.meta}>
                      <span>Featured</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{featuredPost.category || 'Corporate'}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{featuredPost.date}</span>
                    </div>
                    <h2 className={styles.featuredTitle}>{featuredPost.title}</h2>
                    <p className={styles.cardDesc}>{getSnippet(featuredPost.content)}</p>
                    {featuredPost.author && (
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                        By {featuredPost.author}
                      </p>
                    )}
                    <Link href={`/blog/${featuredPost.slug}`} className={styles.readMore}>
                      Read Article &rarr;
                    </Link>
                  </div>
                </article>
              )}

              {otherPosts.length > 0 && (
                <div className={styles.grid}>
                  {otherPosts.map((post) => (
                    <article key={post.id} className={styles.card}>
                      <div className={styles.imageWrapper}>
                        <Image
                          src={post.imageUrl || '/img/logo.png'}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <div className={styles.meta}>
                          <span>{post.category || 'Corporate'}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{post.date}</span>
                        </div>
                        <h3 className={styles.cardTitle}>{post.title}</h3>
                        <p className={styles.cardDesc}>{getSnippet(post.content)}</p>
                        <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                          Read Article &rarr;
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </div>
  );
}
