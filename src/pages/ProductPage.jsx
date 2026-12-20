import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Heart, ShoppingBag, ShieldCheck } from 'lucide-react';
import { categoriesMap } from '../data/categories';
import { brandsMap } from '../data/brands';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  formatPersianDate,
  formatPrice,
  getDiscountPercent,
  toPersianDigits,
} from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductPackshot } from '../components/product/ProductPackshot';
import { ProductCard } from '../components/product/ProductCard';
import { RatingStars } from '../components/common/RatingStars';
import { QuantitySelector } from '../components/common/QuantitySelector';
import './ProductPage.css';

export function ProductPage() {
  const { slug } = useParams();
  const { products, getProductBySlug, getProductReviews, addReview } = useStore();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = getProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [activeSlide, setActiveSlide] = useState(0);

  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.brandSlug === product.brandSlug))
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <div className="empty-state">
          <h2>محصول مورد نظر پیدا نشد</h2>
          <p>ممکن است نشانی محصول تغییر کرده باشد یا این کالا دیگر در فهرست دمو نباشد.</p>
          <Link to="/shop" className="btn btn-primary">
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  const category = categoriesMap[product.categorySlug];
  const brand = brandsMap[product.brandSlug];
  const discountPercent = getDiscountPercent(product.price, product.originalPrice);
  const inWishlist = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;
  const reviews = getProductReviews(product.id);

  const handleAddToCart = () => {
    const res = addToCart(product.id, quantity);
    if (res.ok) {
      showToast(`${toPersianDigits(quantity)} عدد «${product.name}» به سبد خرید اضافه شد.`, 'success');
    } else {
      showToast('این محصول در حال حاضر ناموجود است.', 'error');
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) {
      showToast('لطفاً متن نظر خود را وارد کنید.', 'error');
      return;
    }
    addReview(product.id, {
      author: reviewAuthor.trim() || 'کاربر نوا بیوتی',
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
    showToast('نظر نمایشی شما با موفقیت ثبت شد.', 'success');
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'صفحه اصلی', item: '/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: category?.name || 'فروشگاه',
        item: category ? `/category/${category.slug}` : '/shop',
      },
      { '@type': 'ListItem', position: 3, name: product.name },
    ],
  };

  return (
    <div className="container" style={{ paddingBlockEnd: '3.5rem' }}>
      <SEOHead
        title={product.name}
        description={product.shortDescription}
        canonicalPath={`/product/${product.slug}`}
        structuredData={breadcrumbJsonLd}
      />

      <Breadcrumb
        items={[
          { label: category?.name || 'فروشگاه', to: `/category/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <div className="pdp-grid">
        {/* Gallery */}
        <div className="pdp-gallery">
          <div className="pdp-main-stage">
            <div className="product-card-badges">
              {discountPercent > 0 && (
                <span className="badge badge-burgundy">{toPersianDigits(discountPercent)}٪ تخفیف</span>
              )}
              {product.isNew && <span className="badge badge-gold">جدید</span>}
            </div>

            {activeSlide === 0 && <ProductPackshot product={product} size="lg" />}
            {activeSlide === 1 && (
              <img
                src={category?.image}
                alt={`فضای دسته‌بندی ${category?.name}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
            {activeSlide === 2 && (
              <div style={{ textAlign: 'center', padding: '1rem' }}>
                <div style={{ width: 170, height: 210, marginInline: 'auto' }}>
                  <ProductPackshot product={product} size="md" />
                </div>
                <p style={{ marginBlockStart: '0.75rem', fontSize: '0.8rem', color: 'var(--color-charcoal-muted)' }}>
                  حجم نمایشی: {product.volume} | کد کالا: {product.sku}
                </p>
              </div>
            )}
          </div>

          <div className="pdp-thumbs">
            <button
              type="button"
              className={`pdp-thumb ${activeSlide === 0 ? 'active' : ''}`}
              onClick={() => setActiveSlide(0)}
              aria-label="نمای اصلی محصول"
            >
              <ProductPackshot product={product} size="sm" />
            </button>
            <button
              type="button"
              className={`pdp-thumb ${activeSlide === 1 ? 'active' : ''}`}
              onClick={() => setActiveSlide(1)}
              aria-label="تصویر ادیتوریال دسته‌بندی"
            >
              <img src={category?.image} alt="" />
            </button>
            <button
              type="button"
              className={`pdp-thumb ${activeSlide === 2 ? 'active' : ''}`}
              onClick={() => setActiveSlide(2)}
              aria-label="جزئیات بسته‌بندی"
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-charcoal-muted)' }}>
                {product.volume}
              </span>
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="pdp-info">
          <div className="pdp-brand-row">
            <Link to={`/brand/${product.brandSlug}`} className="pdp-brand-link">
              {brand?.name} ({brand?.englishName})
            </Link>
            <span className="demo-pill">داده نمایشی</span>
          </div>

          <div>
            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-english-name">{product.englishName}</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size={15} />
            <span style={{ fontSize: '0.78rem', color: 'var(--color-charcoal-faint)' }}>
              کد کالا: <span className="ltr-inline">{product.sku}</span>
            </span>
          </div>

          <p className="pdp-short-desc">{product.shortDescription}</p>

          <div className="pdp-price-card">
            <div className="pdp-price-row">
              {outOfStock ? (
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-danger)' }}>
                  در حال حاضر ناموجود
                </span>
              ) : (
                <>
                  <span className="pdp-price">{formatPrice(product.price)}</span>
                  {discountPercent > 0 && (
                    <span className="pdp-old-price">{formatPrice(product.originalPrice)}</span>
                  )}
                  {discountPercent > 0 && (
                    <span className="badge badge-burgundy">
                      {toPersianDigits(discountPercent)}٪ صرفه‌جویی
                    </span>
                  )}
                </>
              )}
            </div>

            <div style={{ fontSize: '0.82rem', color: outOfStock ? 'var(--color-danger)' : 'var(--color-success)' }}>
              {outOfStock
                ? 'موجودی این کالا در انبار نمایشی به پایان رسیده است.'
                : `موجود در انبار نمایشی (${toPersianDigits(product.stock)} عدد)`}
            </div>

            <div className="pdp-actions-row">
              {!outOfStock && (
                <QuantitySelector
                  value={quantity}
                  max={product.stock}
                  onChange={setQuantity}
                />
              )}

              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
                disabled={outOfStock}
              >
                <ShoppingBag size={18} />
                <span>{outOfStock ? 'ناموجود' : 'افزودن به سبد خرید'}</span>
              </button>

              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => {
                  const added = toggleWishlist(product.id);
                  showToast(added ? 'به علاقه‌مندی‌ها اضافه شد.' : 'از علاقه‌مندی‌ها حذف شد.', 'info');
                }}
                aria-label="افزودن به علاقه‌مندی‌ها"
                style={{
                  paddingInline: '1rem',
                  color: inWishlist ? 'var(--color-burgundy)' : undefined,
                  borderColor: inWishlist ? 'var(--color-burgundy)' : undefined,
                }}
              >
                <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          <div className="pdp-features">
            {(product.features || []).map((feat) => (
              <div key={feat} className="pdp-feature-item">
                <Check size={15} color="#2F6B4F" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.78rem',
              color: 'var(--color-charcoal-muted)',
              paddingBlockStart: '0.5rem',
            }}
          >
            <ShieldCheck size={16} color="#C5A77D" />
            <span>تصویر نمایشی وکتوری است و قیمت/موجودی برای تست محلی ثبت شده است.</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <section className="pdp-tabs">
        <div className="pdp-tab-list" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'description'}
            className={`pdp-tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            توضیحات محصول
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'specs'}
            className={`pdp-tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            مشخصات فنی
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reviews'}
            className={`pdp-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            دیدگاه‌ها ({toPersianDigits(reviews.length)})
          </button>
        </div>

        <div className="pdp-tab-panel" role="tabpanel">
          {activeTab === 'description' && (
            <div style={{ maxWidth: '72ch', lineHeight: 2, color: 'var(--color-charcoal-soft)' }}>
              <p>{product.description}</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <table className="specs-table">
              <tbody>
                {Object.entries(product.specs || {}).map(([key, val]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'reviews' && (
            <div className="reviews-layout">
              <div>
                {reviews.length > 0 ? (
                  reviews.map((rv) => (
                    <article key={rv.id} className="review-card">
                      <div className="review-card-head">
                        <strong>{rv.author}</strong>
                        <span style={{ fontSize: '0.74rem', color: 'var(--color-charcoal-faint)' }}>
                          {formatPersianDate(rv.date)}
                        </span>
                      </div>
                      <RatingStars rating={rv.rating} showCount={false} size={13} />
                      <p style={{ marginBlockStart: '0.5rem', fontSize: '0.9rem', color: 'var(--color-charcoal-soft)' }}>
                        {rv.comment}
                      </p>
                    </article>
                  ))
                ) : (
                  <p style={{ color: 'var(--color-charcoal-muted)' }}>
                    هنوز دیدگاهی برای این محصول ثبت نشده است.
                  </p>
                )}
              </div>

              <form className="review-form" onSubmit={handleReviewSubmit}>
                <h3>ثبت دیدگاه نمایشی</h3>
                <div className="field">
                  <label htmlFor="review-author">نام شما</label>
                  <input
                    id="review-author"
                    type="text"
                    className="input"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="مثلاً: مریم الف."
                  />
                </div>
                <div className="field">
                  <label htmlFor="review-rating">امتیاز</label>
                  <select
                    id="review-rating"
                    className="select"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                  >
                    <option value={5}>۵ — عالی</option>
                    <option value={4}>۴ — خوب</option>
                    <option value={3}>۳ — متوسط</option>
                    <option value={2}>۲ — ضعیف</option>
                    <option value={1}>۱ — بسیار ضعیف</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="review-comment">متن دیدگاه</label>
                  <textarea
                    id="review-comment"
                    className="textarea"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="تجربه خود را بنویسید (در حافظه محلی ذخیره می‌شود)..."
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  ارسال دیدگاه
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <div className="section-header">
            <div>
              <span className="section-eyebrow">پیشنهاد مکمل</span>
              <h2 className="section-title">محصولات مرتبط</h2>
            </div>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
