import { Star } from 'lucide-react';
import { formatNumber, formatRating } from '../../utils/formatters';

export function RatingStars({ rating = 0, reviewCount = 0, size = 14, showCount = true }) {
  const filled = Math.round(Number(rating) || 0);
  return (
    <span
      className="rating-stars"
      aria-label={`امتیاز ${formatRating(rating)} از ۵`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.28rem',
        fontSize: '0.78rem',
        color: 'var(--color-charcoal-muted)',
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '1px' }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            fill={i <= filled ? '#C5A77D' : 'none'}
            stroke={i <= filled ? '#C5A77D' : '#D2C3B5'}
            strokeWidth={1.7}
          />
        ))}
      </span>
      <span style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>
        {formatRating(rating)}
      </span>
      {showCount && reviewCount > 0 && (
        <span style={{ fontSize: '0.72rem' }}>({formatNumber(reviewCount)})</span>
      )}
    </span>
  );
}
