import { memo } from 'react';
import { brandsMap } from '../../data/brands';

/**
 * Transparent-background studio packshot illustration for the local prototype.
 * Renders distinct packaging silhouettes (pump, dropper, tube, jar, lipstick,
 * mascara, concealer, foundation, lipgloss, shampoo, oil, mist, perfume, spray,
 * rollon, lipbalm) with zero background fill so it sits seamlessly on any card surface.
 */
function ProductPackshotComponent({ product, className = '', size = 'md' }) {
  const brand = brandsMap[product.brandSlug];
  const brandLabel = (brand?.englishName || product.brandSlug || 'NOVA')
    .replace(' New York', '')
    .replace(' Paris', '')
    .toUpperCase();
  const pack = product.packshot || {};
  const primary = pack.primary || '#FBF8F4';
  const accent = pack.accent || '#752B49';
  const cap = pack.cap || '#332B2D';
  const label = pack.label || 'BEAUTY';
  const shape = pack.shape || 'bottle';

  const isDarkBody =
    primary.toLowerCase().startsWith('#2') ||
    primary.toLowerCase().startsWith('#3') ||
    primary.toLowerCase().startsWith('#6') ||
    primary.toLowerCase().startsWith('#8') ||
    primary.toLowerCase() === '#1e468a';
  const textColor = isDarkBody ? '#F6F0EA' : '#332B2D';
  const subTextColor = isDarkBody ? 'rgba(246,240,234,0.78)' : 'rgba(51,43,45,0.68)';

  const renderShape = () => {
    switch (shape) {
      case 'pump':
        return (
          <g>
            {/* Pump neck & spout */}
            <path d="M90 36h20v14H90z" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.18" />
            <path d="M84 30h38c4 0 6 2 6 5s-2 4-6 4h-22v-3H84z" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.18" />
            <rect x="86" y="48" width="28" height="14" rx="2" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.16" />
            {/* Bottle shoulder & body */}
            <path
              d="M62 84c0-14 14-24 24-24h28c10 0 24 10 24 24v124c0 9-7 16-16 16H78c-9 0-16-7-16-16V84z"
              fill={primary}
              stroke="#332B2D"
              strokeWidth="1.2"
              strokeOpacity="0.18"
            />
            {/* Gloss reflection */}
            <rect x="70" y="76" width="8" height="136" rx="4" fill="#FFFFFF" opacity="0.45" />
            {/* Editorial label band */}
            <rect x="64" y="102" width="72" height="82" fill="#FFFFFF" opacity="0.92" />
            <rect x="64" y="102" width="72" height="14" fill={accent} />
            <text x="100" y="136" textAnchor="middle" fill="#332B2D" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 12)}
            </text>
            <line x1="80" y1="145" x2="120" y2="145" stroke={accent} strokeWidth="1.2" opacity="0.7" />
            <text x="100" y="160" textAnchor="middle" fill="#332B2D" fontSize="7.5" fontWeight="600" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
            <text x="100" y="173" textAnchor="middle" fill="#716669" fontSize="6.5" fontFamily="sans-serif">
              DAILY CARE
            </text>
          </g>
        );

      case 'dropper':
        return (
          <g>
            {/* Rubber dropper bulb */}
            <path d="M90 42c0-10 4-18 10-18s10 8 10 18v16H90V42z" fill={cap} />
            {/* Collar */}
            <rect x="82" y="56" width="36" height="18" rx="2" fill="#EFECE8" stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <line x1="82" y1="62" x2="118" y2="62" stroke="#332B2D" strokeWidth="0.6" strokeOpacity="0.2" />
            <line x1="82" y1="68" x2="118" y2="68" stroke="#332B2D" strokeWidth="0.6" strokeOpacity="0.2" />
            {/* Glass shoulder & body */}
            <path
              d="M68 96c0-14 10-22 18-22h28c8 0 18 8 18 22v116c0 8-6 12-14 12H82c-8 0-14-4-14-12V96z"
              fill={primary}
              stroke="#332B2D"
              strokeWidth="1.2"
              strokeOpacity="0.2"
            />
            {/* Glass bottom thickness */}
            <rect x="70" y="210" width="60" height="12" rx="4" fill={accent} opacity="0.16" />
            {/* Inner glass pipette */}
            <rect x="97" y="76" width="6" height="122" rx="3" fill="#FFFFFF" opacity="0.55" />
            {/* Label */}
            <rect x="70" y="112" width="60" height="76" fill="#FFFFFF" opacity="0.94" />
            <rect x="70" y="112" width="60" height="4" fill={accent} />
            <text x="100" y="138" textAnchor="middle" fill="#332B2D" fontSize="8" fontWeight="700" letterSpacing="1" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <text x="100" y="156" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
            <text x="100" y="172" textAnchor="middle" fill="#716669" fontSize="6" fontFamily="sans-serif">
              SERUM
            </text>
            <rect x="76" y="88" width="6" height="118" rx="3" fill="#FFFFFF" opacity="0.5" />
          </g>
        );

      case 'tube':
        return (
          <g>
            {/* Crimped top */}
            <path d="M62 40h76l-10 144H72L62 40z" fill={primary} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.18" />
            <rect x="60" y="34" width="80" height="9" rx="1" fill={primary} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.18" />
            <line x1="65" y1="38.5" x2="135" y2="38.5" stroke="#332B2D" strokeWidth="0.8" strokeOpacity="0.15" />
            {/* Accent band */}
            <path d="M66 98h68l-3 42H69l-3-42z" fill={accent} opacity="0.92" />
            {/* Cap */}
            <rect x="78" y="184" width="44" height="38" rx="3" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.18" />
            <line x1="78" y1="205" x2="122" y2="205" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.25" />
            <text x="100" y="76" textAnchor="middle" fill={textColor} fontSize="9.5" fontWeight="700" letterSpacing="1.2" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 12)}
            </text>
            <text x="100" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
            <text x="100" y="160" textAnchor="middle" fill={subTextColor} fontSize="6" fontFamily="sans-serif">
              PROTECT &amp; CARE
            </text>
            <path d="M69 44h10l7 134h-8L69 44z" fill="#FFFFFF" opacity="0.28" />
          </g>
        );

      case 'jar':
        return (
          <g>
            {/* Lid */}
            <rect x="48" y="96" width="104" height="28" rx="6" fill={cap} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.18" />
            <rect x="54" y="102" width="92" height="6" rx="3" fill="#FFFFFF" opacity="0.35" />
            {/* Jar body */}
            <path
              d="M44 128c0-4 3-6 7-6h98c4 0 7 2 7 6v72c0 13-11 22-24 22H68c-13 0-24-9-24-22v-72z"
              fill={primary}
              stroke="#332B2D"
              strokeWidth="1.2"
              strokeOpacity="0.2"
            />
            <rect x="44" y="140" width="112" height="58" fill="#FFFFFF" opacity="0.82" />
            <rect x="44" y="140" width="112" height="6" fill={accent} />
            <text x="100" y="164" textAnchor="middle" fill="#332B2D" fontSize="10" fontWeight="700" letterSpacing="1.3" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 12)}
            </text>
            <text x="100" y="182" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
            <rect x="54" y="128" width="12" height="82" rx="6" fill="#FFFFFF" opacity="0.38" />
          </g>
        );

      case 'lipstick':
        return (
          <g>
            {/* Slanted lipstick bullet */}
            <path d="M84 82V46c0-6 22-24 32-16v52H84z" fill={accent} />
            <path d="M86 50c8-8 21-17 28-14v4c-10 2-21 10-28 16v-6z" fill="#FFFFFF" opacity="0.2" />
            {/* Gold collar */}
            <rect x="78" y="82" width="44" height="36" fill={cap} stroke="#332B2D" strokeWidth="0.8" strokeOpacity="0.2" />
            <rect x="82" y="82" width="9" height="36" fill="#FFFFFF" opacity="0.35" />
            {/* Base case */}
            <rect x="74" y="118" width="52" height="104" rx="2" fill={primary} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.22" />
            <rect x="80" y="124" width="7" height="92" fill="#FFFFFF" opacity="0.16" />
            <text x="100" y="168" textAnchor="middle" fill="#C5A77D" fontSize="9.5" fontWeight="700" letterSpacing="2" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 8)}
            </text>
            <text x="100" y="184" textAnchor="middle" fill="#F6F0EA" fontSize="6.5" letterSpacing="1.2" fontFamily="sans-serif" opacity="0.8">
              {label}
            </text>
          </g>
        );

      case 'mascara':
        return (
          <g>
            <rect x="84" y="34" width="32" height="82" rx="4" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <rect x="80" y="112" width="40" height="110" rx="8" fill={primary} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.2" />
            <rect x="87" y="42" width="5" height="66" rx="2.5" fill="#FFFFFF" opacity="0.38" />
            <rect x="86" y="122" width="6" height="90" rx="3" fill="#FFFFFF" opacity="0.32" />
            <text x="100" y="158" textAnchor="middle" fill={isDarkBody ? '#C5A77D' : accent} fontSize="8" fontWeight="700" letterSpacing="1.4" fontFamily="Georgia, serif" transform="rotate(-90 100 167)">
              {label}
            </text>
            <text x="100" y="210" textAnchor="middle" fill={subTextColor} fontSize="5.8" letterSpacing="1" fontFamily="sans-serif">
              {brandLabel.slice(0, 10)}
            </text>
          </g>
        );

      case 'concealer':
      case 'lipgloss':
        return (
          <g>
            <rect x="82" y="38" width="36" height="64" rx="3" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.18" />
            <rect x="80" y="102" width="40" height="120" rx="6" fill={primary} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.18" />
            <rect x="80" y="102" width="40" height="10" fill={accent} opacity="0.85" />
            <rect x="86" y="116" width="6" height="96" rx="3" fill="#FFFFFF" opacity="0.36" />
            <text x="100" y="156" textAnchor="middle" fill={textColor} fontSize="7.5" fontWeight="700" letterSpacing="1" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <text x="100" y="176" textAnchor="middle" fill={isDarkBody ? '#F6F0EA' : accent} fontSize="6.5" fontWeight="600" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
          </g>
        );

      case 'foundation':
        return (
          <g>
            <rect x="82" y="36" width="36" height="44" rx="2" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <rect x="70" y="80" width="60" height="142" rx="4" fill={primary} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.2" />
            <rect x="72" y="206" width="56" height="14" rx="2" fill="#FFFFFF" opacity="0.4" />
            <rect x="76" y="90" width="8" height="114" rx="4" fill="#FFFFFF" opacity="0.4" />
            <rect x="72" y="118" width="56" height="62" fill="#FFFFFF" opacity="0.86" />
            <rect x="72" y="118" width="56" height="4" fill={accent} />
            <text x="100" y="142" textAnchor="middle" fill="#332B2D" fontSize="8.5" fontWeight="700" letterSpacing="1.2" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <text x="100" y="160" textAnchor="middle" fill={accent} fontSize="6.8" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
          </g>
        );

      case 'oil':
        return (
          <g>
            <path d="M90 36h20v16H90z" fill={cap} />
            <path d="M84 30h38c4 0 5 2 5 4s-1 4-5 4H90v-2h-6z" fill={cap} />
            <rect x="86" y="52" width="28" height="14" fill="#C5A77D" />
            <path
              d="M66 94c0-18 14-28 24-28h20c10 0 24 10 24 28v116c0 8-6 14-14 14H80c-8 0-14-6-14-14V94z"
              fill={primary}
              stroke="#7B5422"
              strokeWidth="1.1"
              strokeOpacity="0.28"
            />
            <rect x="72" y="88" width="9" height="122" rx="4.5" fill="#FFFFFF" opacity="0.42" />
            <rect x="74" y="122" width="52" height="60" fill="#FFFFFF" opacity="0.9" />
            <text x="100" y="146" textAnchor="middle" fill="#332B2D" fontSize="8.5" fontWeight="700" letterSpacing="1.1" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <line x1="82" y1="154" x2="118" y2="154" stroke="#C5A77D" strokeWidth="1" />
            <text x="100" y="169" textAnchor="middle" fill={accent} fontSize="7" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
          </g>
        );

      case 'perfume':
        return (
          <g>
            {/* Sculpted heavy cap */}
            <rect x="78" y="42" width="44" height="38" rx="2" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <rect x="85" y="46" width="8" height="30" fill="#FFFFFF" opacity="0.32" />
            {/* Neck */}
            <rect x="89" y="80" width="22" height="16" fill="#C5A77D" />
            {/* Crystal flacon */}
            <rect x="52" y="96" width="96" height="126" rx="8" fill={primary} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.22" />
            <rect x="60" y="104" width="80" height="102" rx="4" fill="#FFFFFF" opacity="0.1" />
            <rect x="58" y="104" width="10" height="104" rx="5" fill="#FFFFFF" opacity="0.32" />
            {/* Minimal plaque label */}
            <rect x="66" y="128" width="68" height="58" fill="#FBF8F4" stroke="#C5A77D" strokeWidth="1.2" />
            <text x="100" y="151" textAnchor="middle" fill="#332B2D" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <text x="100" y="167" textAnchor="middle" fill="#752B49" fontSize="7" fontWeight="600" letterSpacing="1.2" fontFamily="sans-serif">
              {label}
            </text>
            <text x="100" y="179" textAnchor="middle" fill="#716669" fontSize="5.5" letterSpacing="0.9" fontFamily="sans-serif">
              EAU DE PARFUM
            </text>
          </g>
        );

      case 'mist':
      case 'spray':
        return (
          <g>
            {/* Tall cap */}
            <rect x="74" y="34" width="52" height="36" rx="4" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.18" />
            <rect x="80" y="40" width="7" height="24" rx="3" fill="#FFFFFF" opacity="0.35" />
            {/* Cylinder body */}
            <rect x="68" y="70" width="64" height="152" rx="10" fill={primary} stroke="#332B2D" strokeWidth="1.2" strokeOpacity="0.18" />
            <rect x="76" y="78" width="9" height="134" rx="4.5" fill="#FFFFFF" opacity="0.48" />
            <rect x="68" y="110" width="64" height="72" fill="#FFFFFF" opacity="0.88" />
            <rect x="68" y="110" width="64" height="4" fill={accent} />
            <text x="100" y="138" textAnchor="middle" fill="#332B2D" fontSize="9.5" fontWeight="700" letterSpacing="1.4" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <text x="100" y="156" textAnchor="middle" fill={accent} fontSize="7.2" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
            <text x="100" y="170" textAnchor="middle" fill="#716669" fontSize="5.8" fontFamily="sans-serif">
              {shape === 'mist' ? 'BODY MIST' : 'BODY SPRAY'}
            </text>
          </g>
        );

      case 'rollon':
        return (
          <g>
            <rect x="76" y="52" width="48" height="48" rx="18" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <path
              d="M72 104c0-10 8-14 14-14h28c6 0 14 4 14 14v96c0 12-9 22-21 22H93c-12 0-21-10-21-22v-96z"
              fill={primary}
              stroke="#332B2D"
              strokeWidth="1.2"
              strokeOpacity="0.18"
            />
            <rect x="76" y="128" width="48" height="58" fill="#FFFFFF" opacity="0.9" />
            <text x="100" y="151" textAnchor="middle" fill="#332B2D" fontSize="9" fontWeight="700" letterSpacing="1.2" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 10)}
            </text>
            <text x="100" y="168" textAnchor="middle" fill={accent} fontSize="7.5" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
          </g>
        );

      case 'lipbalm':
        return (
          <g>
            <rect x="82" y="64" width="36" height="62" rx="16" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <rect x="82" y="106" width="36" height="114" rx="4" fill={primary} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <rect x="87" y="114" width="6" height="96" rx="3" fill="#FFFFFF" opacity="0.22" />
            <text x="100" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" letterSpacing="1.2" fontFamily="Georgia, serif" transform="rotate(-90 100 162)">
              {label}
            </text>
          </g>
        );

      case 'shampoo':
      case 'bottle':
      default:
        return (
          <g>
            <rect x="80" y="34" width="40" height="24" rx="3" fill={cap} stroke="#332B2D" strokeWidth="1" strokeOpacity="0.2" />
            <path
              d="M64 80c0-14 12-22 22-22h28c10 0 22 8 22 22v128c0 8-6 14-14 14H78c-8 0-14-6-14-14V80z"
              fill={primary}
              stroke="#332B2D"
              strokeWidth="1.2"
              strokeOpacity="0.18"
            />
            <rect x="72" y="76" width="9" height="132" rx="4.5" fill="#FFFFFF" opacity="0.45" />
            <rect x="66" y="108" width="68" height="78" fill="#FFFFFF" opacity="0.92" />
            <rect x="66" y="108" width="68" height="10" fill={accent} />
            <text x="100" y="140" textAnchor="middle" fill="#332B2D" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fontFamily="Georgia, serif">
              {brandLabel.slice(0, 12)}
            </text>
            <line x1="80" y1="149" x2="120" y2="149" stroke={accent} strokeWidth="1.1" />
            <text x="100" y="166" textAnchor="middle" fill="#332B2D" fontSize="7.4" fontWeight="600" letterSpacing="0.8" fontFamily="sans-serif">
              {label}
            </text>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 200 245"
      role="img"
      aria-label={`تصویر نمایشی ${product.name}`}
      className={`packshot-svg packshot-${size} ${className}`}
      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Subtle contact shadow under bottle (transparent everywhere else) */}
      <ellipse cx="100" cy="227" rx="44" ry="7" fill="#332B2D" opacity="0.1" />
      {renderShape()}
    </svg>
  );
}

export const ProductPackshot = memo(ProductPackshotComponent);
