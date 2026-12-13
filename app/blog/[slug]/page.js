import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import db from '@/lib/db';
import Container from '@/components/ui/Container';
import ShareBar from '@/components/ShareBar';
import styles from '../page.module.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = db.prepare('SELECT * FROM blogs WHERE slug = ?').get(resolvedParams.slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: `${post.title} | News & Insights`,
    description: post.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 160),
    openGraph: {
      title: post.title,
      type: 'article',
      images: post.imageUrl ? [{ url: post.imageUrl }] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await params;
  const post = db.prepare('SELECT * FROM blogs WHERE slug = ?').get(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <section className={styles.articleSection}>
      <Container size="narrow">
        <Link href="/blog" className={styles.backLink}>
          &larr; Back to News &amp; Insights
        </Link>

        <article>
          <header className={styles.detailHeader}>
            <div className={styles.detailMeta}>
              <span>{post.category || 'Corporate'}</span>
              {post.author && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>By {post.author}</span>
                </>
              )}
              {post.date && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.date}</span>
                </>
              )}
            </div>
            <h1 className={styles.detailTitle}>{post.title}</h1>
          </header>

          <div className={styles.detailImageWrapper}>
            <Image
              src={post.imageUrl || '/img/logo.png'}
              alt={post.title}
              fill
              sizes="(max-width: 920px) 100vw, 920px"
              style={{ objectFit: 'contain', padding: '16px' }}
              priority
            />
          </div>

          <div
            className={styles.contentWrapper}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <ShareBar title={post.title} slug={post.slug} />
        </article>
      </Container>
    </section>
  );
}
