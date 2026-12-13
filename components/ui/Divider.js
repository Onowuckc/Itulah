import styles from './Divider.module.css';

export default function Divider({ children, theme = 'light' }) {
  return (
    <div className={`${styles.divider} ${theme === 'dark' ? styles.dark : ''}`}>
      {children && <span className={styles.text}>{children}</span>}
    </div>
  );
}
