import Link from 'next/link';
import Container from './Container';
import styles from './PageHeader.module.css';

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  theme = 'light',
  meta = [],
}) {
  const isDark = theme === 'dark';

  return (
    <section className={`${styles.header} ${isDark ? styles.dark : ''} ${isDark ? 'on-dark' : ''}`}>
      <Container>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span className={styles.sep} aria-hidden="true">/</span>
          <span aria-current="page">{breadcrumbLabel || title}</span>
        </nav>

        <div className={styles.content}>
          <div>
            {eyebrow && (
              <span className={`eyebrow ${isDark ? 'eyebrow-light' : ''}`}>
                {eyebrow}
              </span>
            )}
            <h1 className={styles.title}>{title}</h1>
          </div>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        {meta.length > 0 && (
          <div className={styles.metaRow}>
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
