import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useCampaign } from '../../context/CampaignContext';

export function AnnouncementBar() {
  const { campaign, openPopupManually } = useCampaign();

  if (!siteConfig.announcement.enabled) return null;

  return (
    <div
      style={{
        backgroundColor: 'var(--color-charcoal)',
        color: 'var(--color-ivory)',
        minHeight: 'var(--announcement-height)',
        fontSize: '0.78rem',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid rgba(197, 167, 125, 0.25)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          paddingBlock: '0.4rem',
          textAlign: 'center',
          flexWrap: 'wrap',
        }}
      >
        <Sparkles size={13} color="#C5A77D" aria-hidden="true" />
        <span>
          {siteConfig.announcement.text}
        </span>
        {campaign.enabled ? (
          <button
            type="button"
            onClick={openPopupManually}
            style={{
              color: '#C5A77D',
              fontWeight: 600,
              borderBottom: '1px solid rgba(197, 167, 125, 0.6)',
              fontSize: '0.76rem',
              lineHeight: 1.2,
            }}
          >
            دریافت هدیه اولین خرید
          </button>
        ) : (
          <Link
            to={siteConfig.announcement.ctaLink}
            style={{
              color: '#C5A77D',
              fontWeight: 600,
              borderBottom: '1px solid rgba(197, 167, 125, 0.6)',
              fontSize: '0.76rem',
              lineHeight: 1.2,
            }}
          >
            {siteConfig.announcement.ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
