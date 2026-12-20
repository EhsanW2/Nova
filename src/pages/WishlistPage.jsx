import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { brandsMap } from '../data/brands';
import { formatPrice } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductPackshot } from '../components/product/ProductPackshot';

export function WishlistPage() {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { productsMap } = useStore();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const savedProducts = wishlistIds.map((id) => productsMap[id]).filter(Boolean);

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead title="لیست علاقه‌مندی‌ها" />
      <Breadcrumb items={[{ label: 'علاقه‌مندی‌ها' }]} />

      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.75rem' }}>
        علاقه‌مندی‌های من
      </h1>

      {savedProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Heart size={24} />
          </div>
          <h2>لیست علاقه‌مندی‌های شما خالی است</h2>
          <p>روی آیکون قلب در کارت محصولات کلیک کنید تا انتخاب‌های محبوبتان اینجا ذخیره شوند.</p>
          <Link to="/shop" className="btn btn-primary">
            کاوش در محصولات
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {savedProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-card-media">
                <button
                  type="button"
                  className="product-card-wishlist active"
                  onClick={() => {
                    removeFromWishlist(product.id);
                    showToast('از علاقه‌مندی‌ها حذف شد.', 'info');
                  }}
                  aria-label="حذف از علاقه‌مندی‌ها"
                >
                  <Trash2 size={14} />
                </button>
                <Link to={`/product/${product.slug}`} className="product-card-media-link">
                  <ProductPackshot product={product} />
                </Link>
              </div>
              <div className="product-card-body">
                <span className="product-card-brand">{brandsMap[product.brandSlug]?.name}</span>
                <Link to={`/product/${product.slug}`} className="product-card-title">
                  {product.name}
                </Link>
                <div className="product-card-footer">
                  <span className="product-card-price">{formatPrice(product.price)}</span>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={product.stock <= 0}
                    onClick={() => {
                      const res = addToCart(product.id, 1);
                      if (res.ok) showToast(`«${product.name}» به سبد خرید اضافه شد.`, 'success');
                    }}
                  >
                    <ShoppingBag size={14} />
                    <span>افزودن</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
