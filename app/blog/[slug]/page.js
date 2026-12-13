import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import db from '@/lib/db';
import Container from '@/components/ui/Container';
import ShareBar from '@/components/ShareBar';
import styles from '../page.module.css';

export const dynamic = 'force-dynamic';

function toIsoDate(value) {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = db.prepare('SELECT * FROM blogs WHERE slug = ?').get(resolvedParams.slug);
  if (!post) return { title: 'Article Not Found' };

  const description = post.content
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .substring(0, 160);

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `https://www.itulahng.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      url: `https://www.itulahng.com/blog/${post.slug}`,
      publishedTime: toIsoDate(post.date),
      authors: post.author ? [post.author] : undefined,
      images: post.imageUrl
        ? [{ url: post.imageUrl }]
        : [{ url: '/img/beverages/catalogue_cover.png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await params;
  const post = db.prepare('SELECT * FROM blogs WHERE slug = ?').get(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 200),
    image: post.imageUrl
      ? `https://www.itulahng.com${post.imageUrl}`
      : 'https://www.itulahng.com/img/beverages/catalogue_cover.png',
    datePublished: toIsoDate(post.date),
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', name: 'Itulah Nigeria Limited' },
    publisher: {
      '@type': 'Organization',
      name: 'Itulah Nigeria Limited',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.itulahng.com/img/logo.png',
      },
    },
    mainEntityOfPage: `https://www.itulahng.com/blog/${post.slug}`,
  };

  return (
    <article className={styles.articleSection}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Container>
        <header className={styles.articleHeader}>
          <Link href="/blog" className={styles.backLink}>
            <span aria-hidden="true">&larr;</span> All news &amp; insights
          </Link>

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
            src={post.imageUrl || '/img/beverages/catalogue_cover.png'}
            alt={post.title}
            fill
            sizes="(max-width: 920px) 100vw, 1120px"
            style={{ objectFit: 'contain', padding: 'clamp(16px, 3vw, 36px)' }}
            priority
          />
        </div>

        <div
          className={styles.contentWrapper}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className={styles.articleFooter}>
          <p className={styles.articleFooterText}>
            Published by Itulah Nigeria Limited, Lagos.
          </p>
          <div className={styles.articleFooterActions}>
            <Link href="/blog" className={styles.backLink} style={{ marginBottom: 0 }}>
              <span aria-hidden="true">&larr;</span> Back to news
            </Link>
            <Link href="/contact" className={styles.backLink} style={{ marginBottom: 0 }}>
              Contact the team <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <ShareBar title={post.title} slug={post.slug} />
      </Container>
    </article>
  );
}
