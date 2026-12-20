import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { brandsMap } from '../../data/brands';
import { formatPrice, getDiscountPercent, toPersianDigits } from '../../utils/formatters';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { ProductPackshot } from './ProductPackshot';
import { RatingStars } from '../common/RatingStars';
import './ProductCard.css';

export function ProductCard({ product, variant = 'default' }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const brand = brandsMap[product.brandSlug];
  const discountPercent = getDiscountPercent(product.price, product.originalPrice);
  const inWishlist = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added ? 'به علاقه‌مندی‌ها اضافه شد.' : 'از علاقه‌مندی‌ها حذف شد.',
      'info'
    );
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = addToCart(product.id, 1);
    if (res.ok) {
      showToast(`«${product.name}» به سبد خرید اضافه شد.`, 'success');
    } else {
      showToast('این محصول در حال حاضر ناموجود است.', 'error');
    }
  };

  return (
    <article className={`product-card ${variant === 'horizontal' ? 'product-card-horizontal' : ''}`}>
      <div className="product-card-media">
        <div className="product-card-badges">
          {discountPercent > 0 && (
            <span className="badge badge-burgundy">
              {toPersianDigits(discountPercent)}٪ تخفیف
            </span>
          )}
          {product.isNew && discountPercent === 0 && (
            <span className="badge badge-gold">جدید</span>
          )}
          {outOfStock && <span className="badge badge-muted">ناموجود</span>}
        </div>

        <button
          type="button"
          className={`product-card-wishlist ${inWishlist ? 'active' : ''}`}
          onClick={handleToggleWishlist}
          aria-label={inWishlist ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          aria-pressed={inWishlist}
        >
          <Heart size={15} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>

        <Link
          to={`/product/${product.slug}`}
          className="product-card-media-link"
          aria-label={`مشاهده ${product.name}`}
        >
          <ProductPackshot product={product} />
        </Link>
      </div>

      <div className="product-card-body">
        <Link to={`/brand/${product.brandSlug}`} className="product-card-brand">
          {brand?.name || product.brandSlug}
        </Link>

        <Link to={`/product/${product.slug}`} className="product-card-title">
          {product.name}
        </Link>

        {variant !== 'horizontal' && (
          <div className="product-card-meta">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size={12} />
            {product.stock > 0 && product.stock <= 12 && (
              <span style={{ fontSize: '0.68rem', color: 'var(--color-danger)' }}>
                فقط {toPersianDigits(product.stock)} عدد
              </span>
            )}
          </div>
        )}

        <div className="product-card-footer">
          <div className="product-card-prices">
            {outOfStock ? (
              <span className="product-card-out">اتمام موجودی</span>
            ) : (
              <>
                {discountPercent > 0 && (
                  <span className="product-card-old-price">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="product-card-price">{formatPrice(product.price)}</span>
              </>
            )}
          </div>

          <button
            type="button"
            className="product-card-add"
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            title="افزودن به سبد خرید"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
