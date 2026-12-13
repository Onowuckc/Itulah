'use client';

import { useState } from 'react';
import styles from './page.module.css';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  productType: 'General Enquiry',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus({
        type: 'error',
        message: 'Please complete your name, email address and message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: formData.phone.trim(),
          subject: formData.subject.trim() || `${formData.productType} from ${cleanName}`,
          productType: formData.productType,
          message: cleanMessage,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: 'success',
          message:
            'Thank you. Your enquiry has been received by our Lagos head office and we will respond promptly.',
        });
        setFormData(EMPTY_FORM);
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Unable to send your enquiry right now. Please try again.',
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        message: 'Could not connect to the server. Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formCard}>
      <div className={styles.formHead}>
        <span className="eyebrow">Send an enquiry</span>
        <h2 className={styles.formHeading}>How can we help?</h2>
        <p className={styles.formSub}>
          Complete the form and your message will be routed directly to our head office team.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {status.type === 'success' && (
          <div className={styles.successMessage} role="status">
            {status.message}
          </div>
        )}
        {status.type === 'error' && (
          <div className={styles.errorMessage} role="alert">
            {status.message}
          </div>
        )}

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="contact-name">
              Full name or organisation <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              className={styles.input}
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name or company"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="contact-email">
              Email address <span className={styles.required}>*</span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              className={styles.input}
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.com"
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="contact-phone">
              Telephone
            </label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              className={styles.input}
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234 ..."
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="contact-division">
              Business division
            </label>
            <select
              id="contact-division"
              name="productType"
              className={styles.select}
              value={formData.productType}
              onChange={handleChange}
            >
              <option value="General Enquiry">General corporate enquiry</option>
              <option value="Beverages & Spirits">Beverages &amp; spirits (Mikraid)</option>
              <option value="Fragrances & Personal Care">Flavours &amp; fragrances</option>
              <option value="PULS Nutrition">Sports &amp; active nutrition (PULS)</option>
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="contact-subject">
            Subject
          </label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            className={styles.input}
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject of your enquiry"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="contact-message">
            Message <span className={styles.required}>*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            className={styles.textarea}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Share details of your enquiry, required volumes or partnership interest..."
          />
        </div>

        <div className={styles.submitRow}>
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            <span>{loading ? 'Sending enquiry' : 'Submit enquiry'}</span>
            <span aria-hidden="true">{loading ? '…' : '\u2192'}</span>
          </button>
          <p className={styles.formNote}>
            Required fields are marked <span aria-hidden="true">*</span>
            <span className="u-sr-only">with an asterisk</span>.
          </p>
        </div>
      </form>
    </div>
  );
}
