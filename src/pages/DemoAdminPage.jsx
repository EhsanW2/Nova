import { useState } from 'react';
import { RefreshCcw, ShieldAlert, Save } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCampaign } from '../context/CampaignContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { categoriesMap } from '../data/categories';
import { formatPersianDate, formatPrice, toPersianDigits } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';

export function DemoAdminPage() {
  const { products, updateProduct, resetAllDemoData } = useStore();
  const { campaign, updateCampaign, resetPopupDismissal, refreshFromStorage: refreshCampaign } = useCampaign();
  const { orders, refreshFromStorage: refreshAuth } = useAuth();
  const { refreshFromStorage: refreshCart } = useCart();
  const { refreshFromStorage: refreshWishlist } = useWishlist();
  const { showToast } = useToast();

  const [tab, setTab] = useState('products'); // 'products' | 'campaign' | 'orders'
  const [campaignDraft, setCampaignDraft] = useState(campaign);

  const handleSaveCampaign = (e) => {
    e.preventDefault();
    updateCampaign({
      ...campaignDraft,
      discountPercent: Number(campaignDraft.discountPercent) || 0,
      minOrderAmount: Number(campaignDraft.minOrderAmount) || 0,
      maxDiscountAmount: Number(campaignDraft.maxDiscountAmount) || 0,
      validityDays: Number(campaignDraft.validityDays) || 7,
    });
    showToast('تنظیمات کمپین خوشامدگویی در حافظه محلی ذخیره شد.', 'success');
  };

  const handleResetAll = () => {
    if (!window.confirm('آیا از بازنشانی تمام تغییرات محلی (محصولات، سبد خرید، سفارش‌ها و کمپین) مطمئن هستید؟')) {
      return;
    }
    resetAllDemoData();
    refreshCampaign();
    refreshAuth();
    refreshCart();
    refreshWishlist();
    showToast('تمام داده‌های نمایشی به حالت اولیه بازگردانده شدند.', 'success');
  };

  return (
    <div className="container" style={{ paddingBlockEnd: '4.5rem' }}>
      <SEOHead title="پنل مدیریت دمو" />
      <Breadcrumb items={[{ label: 'پنل مدیریت دمو' }]} />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: '0.9rem 1.15rem',
          backgroundColor: 'var(--color-danger-bg)',
          border: '1px solid rgba(155, 44, 62, 0.28)',
          color: 'var(--color-danger)',
          marginBottom: '1.5rem',
          fontSize: '0.84rem',
        }}
      >
        <ShieldAlert size={18} />
        <span>
          هشدار: این پنل صرفاً برای تست محلی (Local Prototype) است و هیچ احراز هویت یا امنیت سمت سروری ندارد.
        </span>
      </div>

      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.75rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: 'var(--text-3xl)' }}>مدیریت نمایشی فروشگاه</h1>
          <p style={{ fontSize: '0.86rem', color: 'var(--color-charcoal-muted)' }}>
            تغییرات شما فوراً در حافظه محلی مرورگر ذخیره و در فروشگاه اعمال می‌شوند.
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleResetAll}>
          <RefreshCcw size={15} />
          <span>بازنشانی کامل داده‌های نمایشی</span>
        </button>
      </header>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${tab === 'products' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('products')}
        >
          محصولات ({toPersianDigits(products.length)})
        </button>
        <button
          type="button"
          className={`btn btn-sm ${tab === 'campaign' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('campaign')}
        >
          کمپین خوشامدگویی
        </button>
        <button
          type="button"
          className={`btn btn-sm ${tab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('orders')}
        >
          سفارش‌های نمایشی ({toPersianDigits(orders.length)})
        </button>
      </div>

      {tab === 'products' && (
        <div style={{ overflowX: 'auto', backgroundColor: 'var(--color-white)', border: '1px solid var(--color-border)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 780, fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--color-ivory-light)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '0.85rem', textAlign: 'right' }}>محصول</th>
                <th style={{ padding: '0.85rem', textAlign: 'right' }}>دسته‌بندی</th>
                <th style={{ padding: '0.85rem', textAlign: 'right' }}>قیمت (تومان)</th>
                <th style={{ padding: '0.85rem', textAlign: 'right' }}>موجودی</th>
                <th style={{ padding: '0.85rem', textAlign: 'center' }}>منتخب</th>
                <th style={{ padding: '0.85rem', textAlign: 'center' }}>وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} style={{ borderBottom: '1px solid var(--color-ivory-dark)' }}>
                  <td style={{ padding: '0.75rem 0.85rem', fontWeight: 600 }}>{product.name}</td>
                  <td style={{ padding: '0.75rem 0.85rem', color: 'var(--color-charcoal-muted)' }}>
                    {categoriesMap[product.categorySlug]?.name}
                  </td>
                  <td style={{ padding: '0.75rem 0.85rem' }}>
                    <input
                      type="number"
                      className="input"
                      style={{ minHeight: 34, width: 130, fontSize: '0.82rem' }}
                      defaultValue={product.price}
                      onBlur={(e) => {
                        const val = Math.max(0, Math.round(Number(e.target.value) || 0));
                        if (val !== product.price) {
                          updateProduct(product.id, { price: val });
                          showToast(`قیمت «${product.name}» به‌روزرسانی شد.`, 'success');
                        }
                      }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem 0.85rem' }}>
                    <input
                      type="number"
                      className="input"
                      style={{ minHeight: 34, width: 80, fontSize: '0.82rem' }}
                      defaultValue={product.stock}
                      onBlur={(e) => {
                        const val = Math.max(0, Math.round(Number(e.target.value) || 0));
                        if (val !== product.stock) {
                          updateProduct(product.id, { stock: val });
                          showToast(`موجودی «${product.name}» به‌روزرسانی شد.`, 'success');
                        }
                      }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(product.isFeatured)}
                      onChange={(e) => updateProduct(product.id, { isFeatured: e.target.checked })}
                      style={{ accentColor: 'var(--color-burgundy)', width: 16, height: 16 }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>
                    <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
                      {product.stock > 0 ? 'موجود' : 'ناموجود'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'campaign' && (
        <form
          onSubmit={handleSaveCampaign}
          style={{
            maxWidth: 620,
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <label className="filter-check">
            <input
              type="checkbox"
              checked={Boolean(campaignDraft.enabled)}
              onChange={(e) => setCampaignDraft({ ...campaignDraft, enabled: e.target.checked })}
            />
            <span>کمپین خوشامدگویی فعال باشد</span>
          </label>

          <div className="field">
            <label htmlFor="camp-code">کد تخفیف</label>
            <input
              id="camp-code"
              type="text"
              dir="ltr"
              className="input"
              value={campaignDraft.code}
              onChange={(e) => setCampaignDraft({ ...campaignDraft, code: e.target.value.toUpperCase() })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="field">
              <label htmlFor="camp-percent">درصد تخفیف</label>
              <input
                id="camp-percent"
                type="number"
                className="input"
                value={campaignDraft.discountPercent}
                onChange={(e) => setCampaignDraft({ ...campaignDraft, discountPercent: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="camp-min">حداقل خرید (تومان)</label>
              <input
                id="camp-min"
                type="number"
                className="input"
                value={campaignDraft.minOrderAmount}
                onChange={(e) => setCampaignDraft({ ...campaignDraft, minOrderAmount: e.target.value })}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="camp-headline">تیتر پاپ‌آپ</label>
            <input
              id="camp-headline"
              type="text"
              className="input"
              value={campaignDraft.headline}
              onChange={(e) => setCampaignDraft({ ...campaignDraft, headline: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              <span>ذخیره تنظیمات کمپین</span>
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                resetPopupDismissal();
                showToast('وضعیت بستن پاپ‌آپ بازنشانی شد.', 'info');
              }}
            >
              نمایش مجدد پاپ‌آپ در بازدید بعدی
            </button>
          </div>
        </form>
      )}

      {tab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.length === 0 ? (
            <div className="empty-state">
              <h3>هنوز سفارشی ثبت نشده است</h3>
              <p>پس از تکمیل فرآیند تسویه‌حساب نمایشی، سفارش‌ها اینجا نمایش داده می‌شوند.</p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                style={{
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border)',
                  padding: '1.25rem',
                  fontSize: '0.88rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <strong className="ltr-inline" style={{ color: 'var(--color-burgundy)' }}>
                    {order.id}
                  </strong>
                  <span>{formatPersianDate(order.createdAt)}</span>
                </div>
                <p style={{ color: 'var(--color-charcoal-muted)', marginBottom: '0.4rem' }}>
                  گیرنده: {order.customer.fullName} — {order.customer.mobile} — {order.customer.province}، {order.customer.city}
                </p>
                <p>
                  <strong>مبلغ نهایی:</strong> {formatPrice(order.total)}
                  {order.couponCode ? ` (با کد ${order.couponCode})` : ''}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
