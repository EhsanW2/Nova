import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { articlesMap } from '../data/articles';
import { categoriesMap } from '../data/categories';
import { useStore } from '../context/StoreContext';
import { formatPersianDate } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductCard } from '../components/product/ProductCard';

export function ArticlePage() {
  const { slug } = useParams();
  const { productsMap } = useStore();
  const article = articlesMap[slug];

  if (!article) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <div className="empty-state">
          <h2>مقاله مورد نظر پیدا نشد</h2>
          <Link to="/magazine" className="btn btn-primary">
            بازگشت به مجله زیبایی
          </Link>
        </div>
      </div>
    );
  }

  const relatedCategory = categoriesMap[article.relatedCategorySlug];
  const relatedProducts = (article.relatedProductIds || [])
    .map((id) => productsMap[id])
    .filter(Boolean);

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead
        title={article.title}
        description={article.excerpt}
        canonicalPath={`/magazine/${article.slug}`}
      />
      <Breadcrumb items={[{ label: 'مجله زیبایی', to: '/magazine' }, { label: article.title }]} />

      <article style={{ maxWidth: 820, marginInline: 'auto' }}>
        <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <span className="badge badge-rose" style={{ marginBottom: '0.8rem' }}>
            {article.category}
          </span>
          <h1 style={{ fontSize: 'var(--text-3xl)', lineHeight: 1.35, marginBottom: '0.85rem' }}>
            {article.title}
          </h1>
          <p style={{ color: 'var(--color-charcoal-muted)', fontSize: '0.85rem' }}>
            {formatPersianDate(article.publishedAt)} • {article.readTime}
          </p>
        </header>

        <div
          style={{
            aspectRatio: '16 / 10',
            overflow: 'hidden',
            marginBottom: '2rem',
            border: '1px solid var(--color-border)',
          }}
        >
          <img
            src={article.coverImage}
            alt={article.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            fontSize: '1.02rem',
            lineHeight: 2.05,
            color: 'var(--color-charcoal-soft)',
          }}
        >
          <p style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>{article.excerpt}</p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          {relatedCategory && (
            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--color-ivory-dark)' }}>
              <Link to={`/category/${relatedCategory.slug}`} className="section-link">
                <span>مشاهده محصولات دسته‌بندی {relatedCategory.name}</span>
                <ArrowLeft size={16} />
              </Link>
            </div>
          )}
        </div>
      </article>

      {relatedProducts.length > 0 && (
        <section style={{ marginTop: '3.5rem' }}>
          <div className="section-header">
            <div>
              <span className="section-eyebrow">پیشنهاد مرتبط</span>
              <h2 className="section-title">محصولات اشاره‌شده در این مقاله</h2>
            </div>
          </div>
          <div className="product-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
