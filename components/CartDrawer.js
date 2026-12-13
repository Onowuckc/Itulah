'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useFeatures } from '@/context/FeatureContext';
import { useAuth } from '@/context/AuthContext';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const router = useRouter();
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotal, totalItemCount } = useCart();
  const { flags } = useFeatures();
  const { user } = useAuth();

  if (!flags.feature_cart || !isCartOpen) return null;

  const handleCheckoutClick = (e) => {
    setIsCartOpen(false);
    if (flags.feature_auth && !user) {
      e.preventDefault();
      router.push('/login?redirect=/checkout');
    }
  };

  return (
    <div className={styles.overlay} onClick={() => setIsCartOpen(false)} role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <h2>Selection ({totalItemCount})</h2>
          </div>
          <button type="button" className={styles.closeBtn} onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            &times;
          </button>
        </div>

        <div className={styles.body}>
          {cart.length === 0 ? (
            <div className={styles.emptyCart}>
              <h3>Your selection is empty</h3>
              <p>Explore our beverages &amp; spirits, fragrances, and active nutrition products to add items.</p>
              <button type="button" className={styles.continueBtn} onClick={() => setIsCartOpen(false)}>
                Browse Catalogue
              </button>
            </div>
          ) : (
            <div className={styles.itemList}>
              {cart.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemImageWrapper}>
                    <Image
                      src={item.imageUrl || '/img/logo.png'}
                      alt={item.name}
                      width={52}
                      height={52}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                  <div className={styles.itemInfo}>
                    <h4 className={styles.itemName}>{item.name}</h4>
                    <span className={styles.itemPrice}>
                      {item.price ? `₦${item.price.toLocaleString()}` : 'Price on Quote'}
                    </span>

                    <div className={styles.qtyControls}>
                      <button type="button" onClick={() => updateQuantity(item.id, -1)} className={styles.qtyBtn} aria-label="Decrease quantity">-</button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)} className={styles.qtyBtn} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <div className={styles.itemAction}>
                    <span className={styles.itemTotal}>
                      ₦{((item.price || 0) * item.quantity).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className={styles.removeBtn}
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span>Subtotal</span>
              <span className={styles.subtotalValue}>₦{subtotal.toLocaleString()}</span>
            </div>
            <p className={styles.taxNotice}>Applicable delivery terms confirmed at next step.</p>

            {flags.feature_checkout ? (
              <Link
                href="/checkout"
                className={styles.checkoutBtn}
                onClick={handleCheckoutClick}
              >
                Proceed to Checkout &rarr;
              </Link>
            ) : (
              <Link
                href={`/quote?product=${encodeURIComponent(cart.map((c) => `${c.name} (x${c.quantity})`).join(', '))}`}
                className={styles.checkoutBtn}
                onClick={() => setIsCartOpen(false)}
              >
                Request Corporate Quote &rarr;
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
