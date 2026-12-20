import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useCampaign } from '../context/CampaignContext';
import { useToast } from '../context/ToastContext';
import { brandsMap } from '../data/brands';
import { formatPrice, toPersianDigits } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductPackshot } from '../components/product/ProductPackshot';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { ProductCard } from '../components/product/ProductCard';

export function CartPage() {
  const {
    items,
    subtotal,
    productDiscountTotal,
    appliedCouponCode,
    couponStatus,
    couponDiscount,
    totalAfterDiscount,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const { products } = useStore();
  const { campaign } = useCampaign();
  const { showToast } = useToast();

  const [couponInput, setCouponInput] = useState(appliedCouponCode || '');

  const cartIds = new Set(items.map((i) => i.productId));
  const suggestions = products.filter((p) => !cartIds.has(p.id) && p.stock > 0).slice(0, 4);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    showToast(res.message, res.valid ? 'success' : 'error');
  };

  if (items.length === 0) {
    return (
      <div className="container" style={{ paddingBlockEnd: '4rem' }}>
        <SEOHead title="سبد خرید" />
        <Breadcrumb items={[{ label: 'سبد خرید' }]} />
        <div className="empty-state" style={{ marginBottom: '3rem' }}>
          <div className="empty-state-icon">
            <ShoppingBag size={24} />
          </div>
          <h1>سبد خرید شما خالی است</h1>
          <p>می‌توانید از میان محصولات مراقبت پوست، آرایشی، مو و عطر انتخاب‌های خود را اضافه کنید.</p>
          <Link to="/shop" className="btn btn-primary">
            شروع خرید
          </Link>
        </div>
        {suggestions.length > 0 && (
          <section>
            <div className="section-header">
              <h2 className="section-title">پیشنهادهایی برای شروع</h2>
            </div>
            <div className="product-grid">
              {suggestions.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead title="سبد خرید" />
      <Breadcrumb items={[{ label: 'سبد خرید' }]} />

      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.75rem' }}>
        سبد خرید ({toPersianDigits(items.reduce((s, i) => s + i.quantity, 0))} کالا)
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}
      >
        {/* Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', gridColumn: 'span 1' }}>
          {items.map(({ product, quantity, unitPrice, lineTotal }) => (
            <div
              key={product.id}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-border)',
                padding: '1rem',
                display: 'flex',
                gap: '1rem',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link
                to={`/product/${product.slug}`}
                style={{
                  width: 84,
                  height: 96,
                  flexShrink: 0,
                  backgroundColor: 'var(--color-ivory-light)',
                  padding: '0.5rem',
                }}
              >
                <ProductPackshot product={product} size="sm" />
              </Link>

              <div style={{ flex: 1, minWidth: 160 }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-gold-dark)', fontWeight: 600 }}>
                  {brandsMap[product.brandSlug]?.name}
                </span>
                <Link
                  to={`/product/${product.slug}`}
                  style={{ display: 'block', fontWeight: 700, fontSize: '0.94rem', marginBlock: '0.2rem' }}
                >
                  {product.name}
                </Link>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-charcoal-muted)' }}>
                  قیمت واحد: {formatPrice(unitPrice)}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginInlineStart: 'auto' }}>
                <QuantitySelector
                  size="sm"
                  value={quantity}
                  max={product.stock}
                  onChange={(q) => updateQuantity(product.id, q)}
                />
                <div style={{ textAlign: 'left', minWidth: 110 }}>
                  <strong style={{ fontSize: '0.94rem' }}>{formatPrice(lineTotal)}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeFromCart(product.id);
                    showToast('کالا از سبد خرید حذف شد.', 'info');
                  }}
                  aria-label="حذف کالا"
                  style={{ color: 'var(--color-charcoal-faint)', padding: '0.35rem' }}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem',
            position: 'sticky',
            top: 132,
          }}
        >
          <h2 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--color-ivory-dark)', paddingBottom: '0.75rem' }}>
            خلاصه سفارش
          </h2>

          {/* Coupon Form */}
          <form onSubmit={handleApplyCoupon} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="cart-coupon" style={{ fontSize: '0.78rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Tag size={13} color="#752B49" />
              <span>کد تخفیف نمایشی (پیشنهاد: {campaign.code})</span>
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                id="cart-coupon"
                type="text"
                dir="ltr"
                className="input"
                placeholder="WELCOME20"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                style={{ minHeight: 40 }}
              />
              <button type="submit" className="btn btn-outline btn-sm" style={{ minHeight: 40 }}>
                اعمال
              </button>
            </div>
            {appliedCouponCode && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  padding: '0.45rem 0.65rem',
                  backgroundColor: couponStatus.valid ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
                  color: couponStatus.valid ? 'var(--color-success)' : 'var(--color-danger)',
                }}
              >
                <span>{couponStatus.message}</span>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    setCouponInput('');
                  }}
                  aria-label="حذف کد تخفیف"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-charcoal-muted)' }}>جمع کالاها</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {productDiscountTotal > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-success)' }}>
                <span>تخفیف محصولات</span>
                <span>{formatPrice(productDiscountTotal)}</span>
              </div>
            )}
            {couponDiscount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-burgundy)' }}>
                <span>کد تخفیف ({appliedCouponCode})</span>
                <span>- {formatPrice(couponDiscount)}</span>
              </div>
            )}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--color-border)',
                fontSize: '1.05rem',
                fontWeight: 800,
              }}
            >
              <span>مبلغ قابل پرداخت</span>
              <span style={{ color: 'var(--color-burgundy)' }}>{formatPrice(totalAfterDiscount)}</span>
            </div>
          </div>

          <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
            <span>ادامه و ثبت سفارش نمایشی</span>
            <ArrowLeft size={17} />
          </Link>

          <p style={{ fontSize: '0.72rem', color: 'var(--color-charcoal-faint)', textAlign: 'center' }}>
            هزینه ارسال نمایشی در مرحله بعد محاسبه می‌شود.
          </p>
        </aside>
      </div>
    </div>
  );
}
