'use client';

import { useState } from 'react';
import styles from './ShareBar.module.css';

export default function ShareBar({ title, slug }) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return `https://www.itulahng.com/blog/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, url: getUrl() });
      } catch {
        // User cancelled native share
      }
    } else {
      handleCopy();
    }
  };

  const encodedUrl = encodeURIComponent(`https://www.itulahng.com/blog/${slug}`);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className={styles.shareBar} aria-label="Share this article">
      <span className={styles.label}>Share Article</span>

      <button
        type="button"
        onClick={handleCopy}
        className={`${styles.action} ${copied ? styles.copied : ''}`}
      >
        {copied ? 'Link Copied' : 'Copy Link'}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className={styles.action}
      >
        Share
      </button>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.action}
      >
        LinkedIn
      </a>

      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        className={styles.action}
      >
        Email
      </a>
    </div>
  );
}
