import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

export function BrandLogo({ variant = 'dark', size = 'md' }) {
  const color = variant === 'light' ? '#F6F0EA' : '#332B2D';
  const accent = variant === 'light' ? '#C5A77D' : '#752B49';
  const subColor = variant === 'light' ? 'rgba(246, 240, 234, 0.72)' : '#716669';

  return (
    <Link
      to="/"
      className={`brand-logo brand-logo-${size}`}
      aria-label={`${siteConfig.brand.name} - صفحه اصلی`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        lineHeight: 1.05,
        gap: '2px',
        flexShrink: 0,
      }}
    >
      <span
        className="latin-accent"
        style={{
          fontSize: size === 'lg' ? '1.6rem' : size === 'sm' ? '1.05rem' : '1.3rem',
          fontWeight: 600,
          color,
          letterSpacing: '0.16em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
        }}
      >
        <span>{siteConfig.brand.englishName}</span>
        <span
          aria-hidden="true"
          style={{
            width: 5,
            height: 5,
            borderRadius: '50%',
            backgroundColor: accent,
            display: 'inline-block',
          }}
        />
      </span>
      <span
        style={{
          fontSize: size === 'sm' ? '0.62rem' : '0.68rem',
          color: subColor,
          fontWeight: 500,
          letterSpacing: '0.02em',
        }}
      >
        {siteConfig.brand.name}
      </span>
    </Link>
  );
}
