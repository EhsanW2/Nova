import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Copy, Check, Sparkles } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { siteConfig } from '../../config/siteConfig';
import {
  isValidIranMobile,
  maskMobile,
  toLatinDigits,
  toPersianDigits,
} from '../../utils/formatters';
import { assetUrl } from '../../utils/assetUrl';
import './WelcomePopup.css';

export function WelcomePopup() {
  const { campaign, dismissed, isPopupOpen, setIsPopupOpen, dismissPopup } = useCampaign();
  const { isAuthenticated, loginDemoUser } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();

  const triggeredThisVisitRef = useRef(false);
  const [step, setStep] = useState('mobile'); // 'mobile' | 'otp' | 'success'
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const isExcludedRoute =
    location.pathname.startsWith('/checkout') || location.pathname.startsWith('/admin');

  useEffect(() => {
    if (
      !campaign.enabled ||
      dismissed ||
      isAuthenticated ||
      isExcludedRoute ||
      triggeredThisVisitRef.current
    ) {
      return undefined;
    }

    const triggerOnce = () => {
      if (triggeredThisVisitRef.current) return;
      triggeredThisVisitRef.current = true;
      setIsPopupOpen(true);
    };

    const delayMs = Number(campaign.triggerDelayMs) || 10000;
    const scrollThreshold = Number(campaign.triggerScrollPercent) || 30;

    const timer = window.setTimeout(triggerOnce, delayMs);

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = (window.scrollY / scrollable) * 100;
      if (percent >= scrollThreshold) {
        triggerOnce();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [campaign, dismissed, isAuthenticated, isExcludedRoute, setIsPopupOpen]);

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    if (!isValidIranMobile(mobile)) {
      setError('لطفاً شماره موبایل معتبر ایرانی وارد کنید (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const cleanedOtp = toLatinDigits(otp).trim();
    if (cleanedOtp !== siteConfig.demoOtpCode) {
      setError(`کد واردشده نادرست است. کد آزمایشی توسعه: ${toPersianDigits(siteConfig.demoOtpCode)}`);
      return;
    }
    setError('');
    loginDemoUser(mobile);
    setStep('success');
    showToast('عضویت نمایشی با موفقیت انجام شد.', 'success');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(campaign.code);
      setCopied(true);
      showToast(`کد ${campaign.code} کپی شد.`, 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(`کد تخفیف شما: ${campaign.code}`, 'info');
    }
  };

  return (
    <AnimatePresence>
      {isPopupOpen && !isExcludedRoute && (
        <motion.div
          className="popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismissPopup}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-title"
        >
          <motion.div
            className="popup-dialog"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="popup-close"
              onClick={dismissPopup}
              aria-label="بستن پیشنهاد خوشامدگویی"
            >
              <X size={17} />
            </button>

            <div className="popup-visual">
              <img
                src={assetUrl('images/campaigns/seasonal-banner.jpg')}
                alt="پیشنهاد ویژه اولین خرید نوا بیوتی"
              />
              <div className="popup-visual-badge">
                <strong>{toPersianDigits(campaign.discountPercent)}٪ تخفیف اولین خرید</strong>
                <span>اعتبار نمایشی: {toPersianDigits(campaign.validityDays)} روز پس از عضویت</span>
              </div>
            </div>

            <div className="popup-content">
              <span className="badge badge-rose" style={{ alignSelf: 'flex-start' }}>
                <Sparkles size={12} />
                هدیه خوشامدگویی (نمایشی)
              </span>

              {step === 'mobile' && (
                <>
                  <h2 id="welcome-popup-title" className="popup-title">
                    {campaign.headline}
                  </h2>
                  <p className="popup-subtitle">{campaign.subheadline}</p>
                  <form className="popup-form" onSubmit={handleMobileSubmit}>
                    <div className="field">
                      <label htmlFor="welcome-mobile">شماره موبایل</label>
                      <input
                        id="welcome-mobile"
                        type="tel"
                        dir="ltr"
                        className="input"
                        placeholder="09123456789"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                      />
                      {error && <span className="field-error">{error}</span>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">
                      دریافت کد تخفیف
                    </button>
                  </form>
                  <p className="popup-privacy">{campaign.privacyNote}</p>
                </>
              )}

              {step === 'otp' && (
                <>
                  <h2 id="welcome-popup-title" className="popup-title">
                    تأیید شماره موبایل
                  </h2>
                  <p className="popup-subtitle">
                    کد تأیید نمایشی برای شماره <span className="ltr-inline">{maskMobile(mobile)}</span> آماده است.
                  </p>
                  <div className="popup-demo-hint">
                    توجه (محیط توسعه): هیچ پیامکی ارسال نشده است. از کد آزمایشی{' '}
                    <strong>{toPersianDigits(siteConfig.demoOtpCode)}</strong> استفاده کنید.
                  </div>
                  <form className="popup-form" onSubmit={handleOtpSubmit}>
                    <div className="field">
                      <label htmlFor="welcome-otp">کد تأیید ۶ رقمی</label>
                      <input
                        id="welcome-otp"
                        type="text"
                        inputMode="numeric"
                        dir="ltr"
                        className="input"
                        placeholder="123456"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
                      {error && <span className="field-error">{error}</span>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">
                      تأیید و دریافت کد
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setStep('mobile');
                        setError('');
                      }}
                    >
                      ویرایش شماره موبایل
                    </button>
                  </form>
                </>
              )}

              {step === 'success' && (
                <>
                  <h2 id="welcome-popup-title" className="popup-title">
                    خوش آمدید به نوا بیوتی!
                  </h2>
                  <p className="popup-subtitle">
                    کد تخفیف {toPersianDigits(campaign.discountPercent)}٪ اولین خرید شما آماده استفاده در سبد خرید است:
                  </p>
                  <div className="popup-code-box">
                    <span className="popup-code-value">{campaign.code}</span>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleCopyCode}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'کپی شد' : 'کپی کد'}</span>
                    </button>
                  </div>
                  <button type="button" className="btn btn-dark btn-block" onClick={dismissPopup}>
                    ادامه خرید
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
