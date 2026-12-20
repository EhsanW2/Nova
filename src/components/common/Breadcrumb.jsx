import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="مسیر صفحه" className="breadcrumbs">
      <Link to="/">صفحه اصلی</Link>
      {items.map((item, index) => (
        <span
          key={`${item.label}-${index}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
        >
          <ChevronLeft size={13} className="breadcrumbs-sep" aria-hidden="true" />
          {item.to && index < items.length - 1 ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span style={{ color: 'var(--color-charcoal)', fontWeight: 500 }} aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
