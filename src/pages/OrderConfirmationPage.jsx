import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatPersianDate, formatPrice, toPersianDigits } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';

export function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useAuth();
  const order = orders.find((o) => o.id === orderId);

  return (
    <div className="container" style={{ paddingBlock: '3.5rem' }}>
      <SEOHead title="تأیید سفارش نمایشی" />
      <div
        style={{
          maxWidth: 680,
          marginInline: 'auto',
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          padding: 'clamp(2rem, 4vw, 3rem)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: 'var(--color-success-bg)',
            color: 'var(--color-success)',
            display: 'grid',
            placeItems: 'center',
            marginInline: 'auto',
            marginBottom: '1.25rem',
          }}
        >
          <CheckCircle2 size={32} />
        </div>

        <span className="demo-pill" style={{ marginBottom: '0.75rem' }}>
          سفارش آزمایشی — ارسال واقعی انجام نمی‌شود
        </span>
        <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.6rem' }}>
          سفارش نمایشی شما با موفقیت ثبت شد
        </h1>
        <p style={{ color: 'var(--color-charcoal-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
          کد پیگیری آزمایشی:{' '}
          <strong className="ltr-inline" style={{ color: 'var(--color-burgundy)' }}>
            {orderId}
          </strong>
        </p>

        {order && (
          <div
            style={{
              textAlign: 'right',
              backgroundColor: 'var(--color-ivory-light)',
              border: '1px solid var(--color-border)',
              padding: '1.25rem',
              marginBottom: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
              fontSize: '0.88rem',
            }}
          >
            <div>
              <strong>تاریخ:</strong> {formatPersianDate(order.createdAt)}
            </div>
            <div>
              <strong>گیرنده:</strong> {order.customer.fullName} — {order.customer.province}، {order.customer.city}
            </div>
            <div>
              <strong>تعداد اقلام:</strong> {toPersianDigits(order.items.reduce((s, i) => s + i.quantity, 0))} عدد
            </div>
            <div>
              <strong>مبلغ نهایی:</strong> {formatPrice(order.total)}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/account" className="btn btn-primary">
            مشاهده تاریخچه سفارش‌ها
          </Link>
          <Link to="/" className="btn btn-outline">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
