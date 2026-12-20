import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { brandsMap } from '../data/brands';
import { categoriesMap } from '../data/categories';
import { useStore } from '../context/StoreContext';
import { formatNumber } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductCard } from '../components/product/ProductCard';

export function BrandPage() {
  const { slug } = useParams();
  const { products } = useStore();
  const brand = brandsMap[slug];

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('bestselling');

  const brandProducts = useMemo(
    () => products.filter((p) => p.brandSlug === slug),
    [products, slug]
  );

  const brandCategories = useMemo(
    () => Array.from(new Set(brandProducts.map((p) => p.categorySlug))),
    [brandProducts]
  );

  const displayed = useMemo(() => {
    let list = [...brandProducts];
    if (categoryFilter !== 'all') {
      list = list.filter((p) => p.categorySlug === categoryFilter);
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [brandProducts, categoryFilter, sortBy]);

  if (!brand) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <div className="empty-state">
          <h2>برند مورد نظر یافت نشد</h2>
          <Link to="/brands" className="btn btn-primary">
            بازگشت به فهرست برندها
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead
        title={`محصولات ${brand.name}`}
        description={brand.description}
        canonicalPath={`/brand/${brand.slug}`}
      />
      <Breadcrumb items={[{ label: 'برندها', to: '/brands' }, { label: brand.name }]} />

      <header
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          padding: 'clamp(1.75rem, 4vw, 2.75rem)',
          marginBottom: '2rem',
          display: 'grid',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span className="badge badge-gold">{brand.country}</span>
          <span className="badge badge-muted">تأسیس: {brand.founded}</span>
        </div>
        <h1 style={{ fontSize: 'var(--text-3xl)' }}>
          {brand.name}{' '}
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 500,
              color: 'var(--color-charcoal-muted)',
              fontSize: '0.75em',
            }}
          >
            ({brand.englishName})
          </span>
        </h1>
        <p style={{ maxWidth: '72ch', color: 'var(--color-charcoal-soft)', lineHeight: 1.9 }}>
          {brand.description}
        </p>
      </header>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            type="button"
            className={`btn btn-sm ${categoryFilter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setCategoryFilter('all')}
          >
            همه ({formatNumber(brandProducts.length)})
          </button>
          {brandCategories.map((catSlug) => (
            <button
              key={catSlug}
              type="button"
              className={`btn btn-sm ${categoryFilter === catSlug ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCategoryFilter(catSlug)}
            >
              {categoriesMap[catSlug]?.name}
            </button>
          ))}
        </div>

        <select
          className="select"
          style={{ width: 180, minHeight: 38, fontSize: '0.82rem' }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="مرتب‌سازی"
        >
          <option value="bestselling">منتخب</option>
          <option value="price-asc">ارزان‌ترین</option>
          <option value="price-desc">گران‌ترین</option>
          <option value="rating">بیشترین امتیاز</option>
        </select>
      </div>

      <div className="product-grid">
        {displayed.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
