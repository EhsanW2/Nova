import { Link, useParams } from 'react-router-dom';
import { infoPages } from '../data/infoPages';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';

export function InfoPage() {
  const { slug } = useParams();
  const page = infoPages[slug];

  if (!page) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <div className="empty-state">
          <h2>صفحه مورد نظر پیدا نشد</h2>
          <Link to="/" className="btn btn-primary">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlockEnd: '4rem' }}>
      <SEOHead title={page.title} description={page.intro} canonicalPath={`/page/${slug}`} />
      <Breadcrumb items={[{ label: page.title }]} />

      <div
        style={{
          maxWidth: 820,
          marginInline: 'auto',
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          padding: 'clamp(1.75rem, 4vw, 3rem)',
        }}
      >
        <span className="section-eyebrow">{page.eyebrow}</span>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>{page.title}</h1>
        <p style={{ fontSize: '1.02rem', color: 'var(--color-charcoal-soft)', lineHeight: 1.9, marginBottom: '2rem' }}>
          {page.intro}
        </p>

        {page.sections && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {page.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: 'var(--color-burgundy)' }}>
                  {sec.heading}
                </h2>
                <p style={{ color: 'var(--color-charcoal-soft)', lineHeight: 1.95 }}>{sec.body}</p>
              </section>
            ))}
          </div>
        )}

        {page.faqs && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {page.faqs.map((item) => (
              <details
                key={item.q}
                style={{
                  border: '1px solid var(--color-border)',
                  padding: '1rem 1.25rem',
                  backgroundColor: 'var(--color-ivory-light)',
                }}
              >
                <summary style={{ fontWeight: 700, cursor: 'pointer', color: 'var(--color-charcoal)' }}>
                  {item.q}
                </summary>
                <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--color-charcoal-soft)', lineHeight: 1.85 }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
