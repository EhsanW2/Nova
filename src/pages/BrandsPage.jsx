import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brands } from '../data/brands';
import { useStore } from '../context/StoreContext';
import { toPersianDigits } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';

export function BrandsPage() {
  const { products } = useStore();
  const [filter, setFilter] = useState('all'); // 'all' | 'iranian' | 'international'

  const filtered = brands.filter((b) => {
    if (filter === 'iranian') return b.isIranian;
    if (filter === 'international') return !b.isIranian;
    return true;
  });

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead
        title="فهرست برندها"
        description="آشنایی با برندهای ایرانی و بین‌المللی موجود در نسخه نمایشی نوا بیوتی."
        canonicalPath="/brands"
      />
      <Breadcrumb items={[{ label: 'برندها' }]} />

      <header
        style={{
          paddingBlock: '1rem 1.75rem',
          borderBottom: '1px solid var(--color-border)',
          marginBottom: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '0.4rem' }}>برندهای منتخب</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-charcoal-muted)' }}>
            ده برند شناخته‌شده ایرانی و بین‌المللی در نسخه نمایشی فروشگاه.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'همه برندها' },
            { id: 'iranian', label: 'برندهای ایرانی' },
            { id: 'international', label: 'برندهای بین‌المللی' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`btn btn-sm ${filter === tab.id ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {filtered.map((brand) => {
          const count = products.filter((p) => p.brandSlug === brand.slug).length;
          return (
            <Link
              key={brand.slug}
              to={`/brand/${brand.slug}`}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xs)',
                padding: '1.6rem 1.4rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-muted">{brand.country}</span>
                <span style={{ fontSize: '0.74rem', color: 'var(--color-charcoal-faint)' }}>
                  {toPersianDigits(count)} محصول
                </span>
              </div>
              <strong
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.45rem',
                  letterSpacing: '0.06em',
                  marginTop: '0.35rem',
                }}
              >
                {brand.englishName}
              </strong>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                {brand.name}
              </span>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-charcoal-muted)', lineHeight: 1.7 }}>
                {brand.tagline}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
