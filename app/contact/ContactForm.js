'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    productType: 'General Enquiry',
    subject: '',
    message: '',
  });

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
      setStatus({ type: 'error', message: 'Please complete your name, email address, and message.' });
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
          message: 'Thank you. Your enquiry has been received by our Lagos head office and we will respond promptly.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          productType: 'General Enquiry',
          subject: '',
          message: '',
        });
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
      <h2 className={styles.formHeading}>Send a Corporate Enquiry</h2>
      <p className={styles.formSub}>
        Direct communications are routed to our head office team at Info@itulahng.com.
      </p>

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
              Full Name / Organization *
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              className={styles.input}
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name or company"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="contact-email">
              Email Address *
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              className={styles.input}
              required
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
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234 ..."
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="contact-division">
              Business Division
            </label>
            <select
              id="contact-division"
              name="productType"
              className={styles.select}
              value={formData.productType}
              onChange={handleChange}
            >
              <option value="General Enquiry">General Corporate Enquiry</option>
              <option value="Beverages & Spirits">Beverages &amp; Spirits (Mikraid)</option>
              <option value="Fragrances & Personal Care">Flavours &amp; Fragrances</option>
              <option value="PULS Nutrition">Sports &amp; Active Nutrition (PULS)</option>
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="contact-subject">
            Subject *
          </label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            className={styles.input}
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject of your enquiry"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="contact-message">
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            className={styles.textarea}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Share details of your business enquiry, wholesale volume, or partnership interest..."
          />
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'Sending Enquiry...' : 'Submit Enquiry'}
        </button>
      </form>
    </div>
  );
}
