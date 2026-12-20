import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';

export function NotFoundPage() {
  return (
    <div className="container" style={{ paddingBlock: '5rem' }}>
      <SEOHead title="صفحه پیدا نشد" />
      <div className="empty-state">
        <span
          className="latin-accent"
          style={{ fontSize: '3.5rem', color: 'var(--color-burgundy)', display: 'block', marginBottom: '0.5rem' }}
        >
          404
        </span>
        <h1>صفحه‌ای که دنبالش هستید پیدا نشد</h1>
        <p>نشانی واردشده ممکن است تغییر کرده باشد. می‌توانید به صفحه اصلی یا فروشگاه برگردید.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            صفحه اصلی
          </Link>
          <Link to="/shop" className="btn btn-outline">
            مشاهده فروشگاه
          </Link>
        </div>
      </div>
    </div>
  );
}
