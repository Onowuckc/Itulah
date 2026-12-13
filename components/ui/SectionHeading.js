import styles from './SectionHeading.module.css';

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  theme = 'light',
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as;
  const isDark = theme === 'dark';

  return (
    <div
      className={`${styles.wrapper} ${align === 'center' ? styles.center : styles.left} ${className}`.trim()}
    >
      {eyebrow && (
        <span className={`eyebrow ${isDark ? 'eyebrow-light' : ''}`}>
          {eyebrow}
        </span>
      )}
      <HeadingTag className={`${styles.title} ${isDark ? styles.darkTitle : ''}`}>
        {title}
      </HeadingTag>
      {lead && (
        <p className={`${styles.lead} ${isDark ? styles.darkLead : ''}`}>
          {lead}
        </p>
      )}
    </div>
  );
}
