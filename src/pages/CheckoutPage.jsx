import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { iranProvinces } from '../data/provinces';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { useCampaign } from '../context/CampaignContext';
import { useToast } from '../context/ToastContext';
import {
  formatPrice,
  generateDemoOrderId,
  isValidIranMobile,
  isValidPostalCode,
  normalizeIranMobile,
  toLatinDigits,
} from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';

export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    appliedCouponCode,
    couponStatus,
    couponDiscount,
    totalAfterDiscount,
    clearCart,
  } = useCart();
  const { user, saveDemoOrder } = useAuth();
  const { decrementStock } = useStore();
  const { markCouponUsed } = useCampaign();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    mobile: user?.mobile || '',
    province: 'تهران',
    city: '',
    postalCode: '',
    address: '',
    notes: '',
  });
  const [shippingId, setShippingId] = useState(siteConfig.shippingMethods[0].id);
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <SEOHead title="تسویه‌حساب" />
        <div className="empty-state">
          <h1>سبد خرید شما خالی است</h1>
          <p>برای تکمیل سفارش نمایشی ابتدا حداقل یک محصول به سبد خرید اضافه کنید.</p>
          <Link to="/shop" className="btn btn-primary">
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  const shippingMethod =
    siteConfig.shippingMethods.find((m) => m.id === shippingId) || siteConfig.shippingMethods[0];
  const shippingCost =
    shippingMethod.freeAbove > 0 && totalAfterDiscount >= shippingMethod.freeAbove
      ? 0
      : shippingMethod.cost;
  const finalTotal = totalAfterDiscount + shippingCost;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'نام و نام خانوادگی گیرنده الزامی است.';
    if (!isValidIranMobile(form.mobile)) next.mobile = 'شماره موبایل معتبر ایرانی وارد کنید.';
    if (!form.city.trim()) next.city = 'نام شهر را وارد کنید.';
    if (!isValidPostalCode(form.postalCode)) next.postalCode = 'کد پستی باید ۱۰ رقم باشد.';
    if (form.address.trim().length < 8) next.address = 'نشانی کامل را وارد کنید.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('لطفاً خطاهای فرم ارسال را برطرف کنید.', 'error');
      return;
    }

    const orderId = generateDemoOrderId();
    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: 'ثبت شده (دمو)',
      isDemo: true,
      customer: {
        ...form,
        mobile: normalizeIranMobile(form.mobile),
        postalCode: toLatinDigits(form.postalCode),
      },
      shipping: {
        id: shippingMethod.id,
        title: shippingMethod.title,
        eta: shippingMethod.eta,
        cost: shippingCost,
      },
      items: items.map((i) => ({
        productId: i.productId,
        name: i.product.name,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        lineTotal: i.lineTotal,
      })),
      subtotal,
      couponCode: couponStatus.valid ? appliedCouponCode : null,
      couponDiscount,
      total: finalTotal,
    };

    saveDemoOrder(order);
    decrementStock(order.items);
    if (order.couponCode) {
      markCouponUsed(order.couponCode);
    }
    clearCart();
    showToast(`سفارش نمایشی ${orderId} ثبت شد.`, 'success');
    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead title="تسویه‌حساب نمایشی" />
      <Breadcrumb items={[{ label: 'سبد خرید', to: '/cart' }, { label: 'تسویه‌حساب' }]} />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: '0.85rem 1.15rem',
          backgroundColor: 'var(--color-gold-soft)',
          border: '1px solid rgba(197, 167, 125, 0.5)',
          marginBottom: '1.75rem',
          fontSize: '0.84rem',
        }}
      >
        <ShieldAlert size={18} color="#9A641E" />
        <span>
          این صفحه صرفاً شبیه‌ساز تسویه‌حساب است. هیچ درگاه پرداخت، ارسال پیامک یا ثبت سفارش واقعی انجام نمی‌شود.
        </span>
      </div>

      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.75rem' }}>
        تکمیل اطلاعات ارسال و سفارش
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}
      >
        {/* Customer & Shipping Form */}
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem',
          }}
        >
          <h2 style={{ fontSize: '1.15rem' }}>مشخصات گیرنده</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="field">
              <label htmlFor="co-name">نام و نام خانوادگی</label>
              <input
                id="co-name"
                type="text"
                className="input"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="مثلاً: نیلوفر احمدی"
              />
              {errors.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            <div className="field">
              <label htmlFor="co-mobile">شماره موبایل</label>
              <input
                id="co-mobile"
                type="tel"
                dir="ltr"
                className="input"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="09123456789"
              />
              {errors.mobile && <span className="field-error">{errors.mobile}</span>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            <div className="field">
              <label htmlFor="co-province">استان</label>
              <select
                id="co-province"
                className="select"
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
              >
                {iranProvinces.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="co-city">شهر</label>
              <input
                id="co-city"
                type="text"
                className="input"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="نام شهر"
              />
              {errors.city && <span className="field-error">{errors.city}</span>}
            </div>

            <div className="field">
              <label htmlFor="co-postal">کد پستی ۱۰ رقمی</label>
              <input
                id="co-postal"
                type="text"
                dir="ltr"
                inputMode="numeric"
                className="input"
                maxLength={10}
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                placeholder="1234567890"
              />
              {errors.postalCode && <span className="field-error">{errors.postalCode}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="co-address">نشانی دقیق</label>
            <textarea
              id="co-address"
              className="textarea"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="خیابان، کوچه، پلاک، واحد..."
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>

          <h2 style={{ fontSize: '1.15rem', marginTop: '0.5rem' }}>روش ارسال (نمایشی)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {siteConfig.shippingMethods.map((method) => {
              const cost =
                method.freeAbove > 0 && totalAfterDiscount >= method.freeAbove ? 0 : method.cost;
              return (
                <label
                  key={method.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '0.85rem 1rem',
                    border: `1px solid ${shippingId === method.id ? 'var(--color-burgundy)' : 'var(--color-border)'}`,
                    backgroundColor: shippingId === method.id ? 'var(--color-ivory-light)' : 'var(--color-white)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingId === method.id}
                      onChange={() => setShippingId(method.id)}
                      style={{ accentColor: 'var(--color-burgundy)' }}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.9rem' }}>{method.title}</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--color-charcoal-muted)' }}>
                        {method.eta}
                      </span>
                    </div>
                  </div>
                  <strong style={{ fontSize: '0.86rem', color: cost === 0 ? 'var(--color-success)' : undefined }}>
                    {cost === 0 ? 'رایگان' : formatPrice(cost)}
                  </strong>
                </label>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <aside
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            position: 'sticky',
            top: 132,
          }}
        >
          <h2 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--color-ivory-dark)', paddingBottom: '0.7rem' }}>
            خلاصه اقلام سفارش
          </h2>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.86rem' }}>
            {items.map((i) => (
              <li key={i.productId} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                <span style={{ color: 'var(--color-charcoal-soft)' }}>
                  {i.product.name} × {i.quantity}
                </span>
                <span style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>{formatPrice(i.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', borderTop: '1px solid var(--color-ivory-dark)', paddingTop: '0.85rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-charcoal-muted)' }}>جمع کالاها</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {couponDiscount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-burgundy)' }}>
                <span>کد تخفیف ({appliedCouponCode})</span>
                <span>- {formatPrice(couponDiscount)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-charcoal-muted)' }}>هزینه ارسال</span>
              <span>{shippingCost === 0 ? 'رایگان' : formatPrice(shippingCost)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', fontWeight: 800, fontSize: '1.06rem' }}>
              <span>مبلغ نهایی (دمو)</span>
              <span style={{ color: 'var(--color-burgundy)' }}>{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-block">
            <CheckCircle2 size={18} />
            <span>پرداخت آزمایشی و ثبت سفارش</span>
          </button>
        </aside>
      </form>
    </div>
  );
}
