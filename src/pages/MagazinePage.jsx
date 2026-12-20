import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { articles } from '../data/articles';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';

export function MagazinePage() {
  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead
        title="مجله زیبایی"
        description="مقالات، راهنمای انتخاب محصولات و یادداشت‌های مراقبت از پوست، مو و آرایش."
        canonicalPath="/magazine"
      />
      <Breadcrumb items={[{ label: 'مجله زیبایی' }]} />

      <header style={{ paddingBlock: '1rem 2rem', borderBottom: '1px solid var(--color-border)', marginBottom: '2rem' }}>
        <span className="section-eyebrow">NOVA JOURNAL</span>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '0.45rem' }}>مجله زیبایی نوا بیوتی</h1>
        <p style={{ maxWidth: '64ch', color: 'var(--color-charcoal-muted)', fontSize: 'var(--text-sm)' }}>
          راهنماهای کاربردی برای انتخاب آگاهانه‌تر محصولات مراقبت پوست، آرایش روزانه، مو و رایحه‌ها.
        </p>
      </header>

      <div className="magazine-grid">
        {articles.map((article) => (
          <Link key={article.id} to={`/magazine/${article.slug}`} className="article-card">
            <div className="article-card-media">
              <img src={article.coverImage} alt={article.title} loading="lazy" />
            </div>
            <div className="article-card-body">
              <div className="article-card-meta">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="article-card-title">{article.title}</h2>
              <p className="article-card-excerpt">{article.excerpt}</p>
              <span className="article-card-link">
                <span>مطالعه مقاله</span>
                <ArrowLeft size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
