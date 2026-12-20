import { Minus, Plus } from 'lucide-react';
import { toPersianDigits } from '../../utils/formatters';

export function QuantitySelector({ value, max = 99, onChange, size = 'md' }) {
  const height = size === 'sm' ? 32 : 42;
  const width = size === 'sm' ? 32 : 40;

  return (
    <div
      role="group"
      aria-label="تعداد محصول"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid var(--color-border-strong)',
        borderRadius: 'var(--radius-xs)',
        backgroundColor: 'var(--color-white)',
        height,
      }}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="کاهش تعداد"
        style={{
          width,
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          color: value <= 1 ? 'var(--color-charcoal-faint)' : 'var(--color-charcoal)',
          cursor: value <= 1 ? 'not-allowed' : 'pointer',
        }}
      >
        <Minus size={14} />
      </button>
      <span
        style={{
          minWidth: size === 'sm' ? 28 : 36,
          textAlign: 'center',
          fontSize: 'var(--text-sm)',
          fontWeight: 600,
        }}
      >
        {toPersianDigits(value)}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="افزایش تعداد"
        style={{
          width,
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          color: value >= max ? 'var(--color-charcoal-faint)' : 'var(--color-charcoal)',
          cursor: value >= max ? 'not-allowed' : 'pointer',
        }}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
