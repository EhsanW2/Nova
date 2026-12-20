import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, LogOut, Package, User } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  formatPersianDate,
  formatPrice,
  isValidIranMobile,
  maskMobile,
  toLatinDigits,
  toPersianDigits,
} from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';

export function AccountPage() {
  const { user, isAuthenticated, orders, loginDemoUser, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const { showToast } = useToast();

  const [step, setStep] = useState('mobile');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    if (!isValidIranMobile(mobile)) {
      setError('لطفاً شماره موبایل معتبر ایرانی وارد کنید (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (toLatinDigits(otp).trim() !== siteConfig.demoOtpCode) {
      setError(`کد آزمایشی توسعه «${toPersianDigits(siteConfig.demoOtpCode)}» است.`);
      return;
    }
    setError('');
    loginDemoUser(mobile, name);
    showToast('ورود نمایشی با موفقیت انجام شد.', 'success');
  };

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ paddingBlockEnd: '4.5rem' }}>
        <SEOHead title="ورود و ثبت‌نام" />
        <Breadcrumb items={[{ label: 'حساب کاربری' }]} />

        <div
          style={{
            maxWidth: 460,
            marginInline: 'auto',
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: 'clamp(1.75rem, 4vw, 2.5rem)',
          }}
        >
          <span className="demo-pill" style={{ marginBottom: '1rem' }}>
            احراز هویت نمایشی (بدون پیامک واقعی)
          </span>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.5rem' }}>
            ورود یا عضویت در نوا بیوتی
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-charcoal-muted)', marginBottom: '1.5rem' }}>
            {step === 'mobile'
              ? 'شماره موبایل خود را وارد کنید تا کد تأیید آزمایشی فعال شود.'
              : `کد تأیید نمایشی برای ${maskMobile(mobile)} را وارد نمایید.`}
          </p>

          {step === 'mobile' ? (
            <form onSubmit={handleMobileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="auth-name">نام و نام خانوادگی (اختیاری)</label>
                <input
                  id="auth-name"
                  type="text"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً: سارا محمدی"
                />
              </div>
              <div className="field">
                <label htmlFor="auth-mobile">شماره موبایل</label>
                <input
                  id="auth-mobile"
                  type="tel"
                  dir="ltr"
                  className="input"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="09123456789"
                />
                {error && <span className="field-error">{error}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-lg btn-block">
                ادامه
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                style={{
                  fontSize: '0.8rem',
                  padding: '0.7rem 0.9rem',
                  backgroundColor: 'var(--color-gold-soft)',
                  border: '1px solid rgba(197, 167, 125, 0.5)',
                }}
              >
                کد آزمایشی مخصوص محیط توسعه:{' '}
                <strong>{toPersianDigits(siteConfig.demoOtpCode)}</strong>
              </div>
              <div className="field">
                <label htmlFor="auth-otp">کد تأیید ۶ رقمی</label>
                <input
                  id="auth-otp"
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  maxLength={6}
                  className="input"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                />
                {error && <span className="field-error">{error}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-lg btn-block">
                تأیید و ورود
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setStep('mobile');
                  setError('');
                }}
              >
                تغییر شماره موبایل
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlockEnd: '4.5rem' }}>
      <SEOHead title="حساب کاربری" />
      <Breadcrumb items={[{ label: 'حساب کاربری' }]} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.75rem',
          alignItems: 'start',
        }}
      >
        {/* Profile Card */}
        <aside
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: 'var(--color-rose-soft)',
                color: 'var(--color-burgundy)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <User size={22} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.15rem' }}>{user.name}</h1>
              <span className="ltr-inline" style={{ fontSize: '0.84rem', color: 'var(--color-charcoal-muted)' }}>
                {toPersianDigits(user.mobile)}
              </span>
            </div>
          </div>

          <span className="demo-pill" style={{ alignSelf: 'flex-start' }}>
            حساب نمایشی محلی
          </span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--color-ivory-dark)', paddingTop: '1rem' }}>
            <Link to="/wishlist" className="btn btn-outline btn-block" style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Heart size={16} />
                علاقه‌مندی‌ها
              </span>
              <span>{toPersianDigits(wishlistCount)}</span>
            </Link>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              style={{ color: 'var(--color-danger)', justifyContent: 'flex-start' }}
              onClick={() => {
                logout();
                showToast('از حساب نمایشی خارج شدید.', 'info');
              }}
            >
              <LogOut size={16} />
              <span>خروج از حساب</span>
            </button>
          </div>
        </aside>

        {/* Order History */}
        <section
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: '1.75rem',
          }}
        >
          <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Package size={19} color="#752B49" />
            <span>تاریخچه سفارش‌های نمایشی ({toPersianDigits(orders.length)})</span>
          </h2>

          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--color-charcoal-muted)' }}>
              <p style={{ marginBottom: '1rem' }}>هنوز سفارش آزمایشی ثبت نکرده‌اید.</p>
              <Link to="/shop" className="btn btn-primary btn-sm">
                شروع خرید
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  style={{
                    border: '1px solid var(--color-border)',
                    padding: '1rem',
                    backgroundColor: 'var(--color-ivory-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                    fontSize: '0.86rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <strong className="ltr-inline" style={{ color: 'var(--color-burgundy)' }}>
                      {order.id}
                    </strong>
                    <span className="badge badge-gold">{order.status}</span>
                  </div>
                  <div style={{ color: 'var(--color-charcoal-muted)' }}>
                    {formatPersianDate(order.createdAt)} • {order.customer.province}، {order.customer.city}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                    <span>{toPersianDigits(order.items.reduce((s, i) => s + i.quantity, 0))} کالا</span>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
