'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './page.module.css';

function getProductCategory(prodName) {
  const name = prodName.toLowerCase();
  if (
    name.includes('octopus') ||
    name.includes('liqueur') ||
    name.includes('whiskey') ||
    name.includes('gin') ||
    name.includes('beverage') ||
    name.includes('mikraid')
  ) {
    return 'Beverages & Spirits';
  }
  if (
    name.includes('fragrance') ||
    name.includes('spray') ||
    name.includes('perfume') ||
    name.includes('frais') ||
    name.includes('wendie') ||
    name.includes('aroma') ||
    name.includes('flavour')
  ) {
    return 'Fragrances & Personal Care';
  }
  if (
    name.includes('puls') ||
    name.includes('supplement') ||
    name.includes('shaker') ||
    name.includes('water bottle') ||
    name.includes('nutrition')
  ) {
    return 'PULS Nutrition';
  }
  return 'General Enquiry';
}

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get('product');

  const [syncedProduct, setSyncedProduct] = useState(initialProduct);
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    productType: initialProduct ? getProductCategory(initialProduct) : 'Beverages & Spirits',
    subject: initialProduct ? `Quotation Request: ${initialProduct}` : '',
    message: initialProduct
      ? `Hello, I would like to request a commercial quotation and availability details for: ${initialProduct}.`
      : '',
  }));

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  if (initialProduct !== syncedProduct) {
    setSyncedProduct(initialProduct);
    if (initialProduct) {
      setFormData((prev) => ({
        ...prev,
        productType: getProductCategory(initialProduct),
        subject: `Quotation Request: ${initialProduct}`,
        message: `Hello, I would like to request a commercial quotation and availability details for: ${initialProduct}.`,
      }));
    }
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', cleanName);
      data.append('email', cleanEmail);
      data.append('phone', formData.phone.trim());
      data.append('productType', formData.productType);
      data.append('subject', formData.subject.trim() || `Quotation Request: ${formData.productType}`);
      data.append('message', cleanMessage);
      if (file) {
        data.append('file', file);
      }

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();
      if (res.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you. Your quotation request has been logged and forwarded to our commercial team.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          productType: 'Beverages & Spirits',
          subject: '',
          message: '',
        });
        setFile(null);
      } else {
        setStatus({
          type: 'error',
          message: result.error || 'Failed to submit quotation request. Please try again.',
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        message: 'Could not connect to the server. Please verify your connection.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formBlock}>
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
            <label className={styles.label} htmlFor="quote-name">
              Your Name / Organization *
            </label>
            <input
              type="text"
              id="quote-name"
              name="name"
              className={styles.input}
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="quote-email">
              Email Address *
            </label>
            <input
              type="email"
              id="quote-email"
              name="email"
              className={styles.input}
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="quote-phone">
              Telephone
            </label>
            <input
              type="tel"
              id="quote-phone"
              name="phone"
              className={styles.input}
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="quote-type">
              Business Division
            </label>
            <select
              id="quote-type"
              name="productType"
              className={styles.select}
              value={formData.productType}
              onChange={handleChange}
            >
              <option value="Beverages & Spirits">Beverages &amp; Spirits (Mikraid)</option>
              <option value="Fragrances & Personal Care">Flavours &amp; Fragrances</option>
              <option value="PULS Nutrition">Sports &amp; Active Nutrition (PULS)</option>
              <option value="General Enquiry">General Commercial Enquiry</option>
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="quote-subject">
            Subject / Reference *
          </label>
          <input
            type="text"
            id="quote-subject"
            name="subject"
            className={styles.input}
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g. Wholesale allocation inquiry for Wild Octopus Hibiscus Liqueur"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="quote-message">
            Requirements &amp; Quantities *
          </label>
          <textarea
            id="quote-message"
            name="message"
            className={styles.textarea}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Specify SKU quantities, delivery location, or formulation requirements..."
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="quote-file">
            Supporting Specification or Order Sheet (Optional)
          </label>
          <div className={styles.fileDropArea}>
            <input
              type="file"
              id="quote-file"
              onChange={handleFileChange}
              className={styles.fileInput}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
            />
            <p className={styles.filePrompt}>
              Click or drag a document here (PDF, Word, Excel, PNG, JPG)
            </p>
            {file && <p className={styles.fileName}>Attached: {file.name}</p>}
          </div>
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'Submitting Request...' : 'Submit Quotation Request'}
        </button>
      </form>
    </div>
  );
}
