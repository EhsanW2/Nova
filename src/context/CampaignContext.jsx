import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { STORAGE_KEYS, readStorage, removeStorage, writeStorage } from '../utils/storage';
import { toPersianDigits } from '../utils/formatters';

const CampaignContext = createContext(null);

export function CampaignProvider({ children }) {
  const [campaign, setCampaign] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.CAMPAIGN, null);
    return saved ? { ...siteConfig.defaultCampaign, ...saved } : siteConfig.defaultCampaign;
  });

  const [dismissed, setDismissed] = useState(() =>
    Boolean(readStorage(STORAGE_KEYS.CAMPAIGN_DISMISSED, false))
  );

  const [usedCoupons, setUsedCoupons] = useState(() =>
    readStorage(STORAGE_KEYS.USED_COUPONS, [])
  );

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const updateCampaign = useCallback((patch) => {
    setCampaign((prev) => {
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.CAMPAIGN, next);
      return next;
    });
  }, []);

  const dismissPopup = useCallback(() => {
    setIsPopupOpen(false);
    setDismissed(true);
    writeStorage(STORAGE_KEYS.CAMPAIGN_DISMISSED, true);
  }, []);

  const resetPopupDismissal = useCallback(() => {
    setDismissed(false);
    removeStorage(STORAGE_KEYS.CAMPAIGN_DISMISSED);
  }, []);

  const openPopupManually = useCallback(() => {
    setIsPopupOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    setIsPopupOpen(false);
  }, []);

  const markCouponUsed = useCallback((code) => {
    const normalized = String(code || '').trim().toUpperCase();
    if (!normalized) return;
    setUsedCoupons((prev) => {
      if (prev.includes(normalized)) return prev;
      const next = [...prev, normalized];
      writeStorage(STORAGE_KEYS.USED_COUPONS, next);
      return next;
    });
  }, []);

  const validateCoupon = useCallback(
    (rawCode, subtotal, userOrdersCount = 0) => {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) return { valid: false, message: 'لطفاً کد تخفیف را وارد کنید.' };

      const campaignCode = String(campaign.code || '').trim().toUpperCase();
      if (!campaign.enabled || code !== campaignCode) {
        return { valid: false, message: 'کد تخفیف واردشده معتبر نیست.' };
      }

      if (campaign.oneTimeUse && usedCoupons.includes(code)) {
        return { valid: false, message: 'این کد تخفیف قبلاً در این مرورگر استفاده شده است.' };
      }

      if (campaign.firstOrderOnly && userOrdersCount > 0) {
        return { valid: false, message: 'این کد صرفاً برای اولین سفارش معتبر است.' };
      }

      if (campaign.minOrderAmount && subtotal < campaign.minOrderAmount) {
        return {
          valid: false,
          message: `حداقل مبلغ سبد خرید برای این کد ${campaign.minOrderAmount.toLocaleString('fa-IR')} تومان است.`,
        };
      }

      const rawDiscount = Math.round((subtotal * (Number(campaign.discountPercent) || 0)) / 100);
      const discountAmount = campaign.maxDiscountAmount
        ? Math.min(rawDiscount, Number(campaign.maxDiscountAmount))
        : rawDiscount;

      return {
        valid: true,
        code,
        discountPercent: campaign.discountPercent,
        discountAmount,
        message: `کد ${code} (${toPersianDigits(campaign.discountPercent)}٪ تخفیف نمایشی) اعمال شد.`,
      };
    },
    [campaign, usedCoupons]
  );

  const refreshFromStorage = useCallback(() => {
    const saved = readStorage(STORAGE_KEYS.CAMPAIGN, null);
    setCampaign(saved ? { ...siteConfig.defaultCampaign, ...saved } : siteConfig.defaultCampaign);
    setDismissed(Boolean(readStorage(STORAGE_KEYS.CAMPAIGN_DISMISSED, false)));
    setUsedCoupons(readStorage(STORAGE_KEYS.USED_COUPONS, []));
  }, []);

  const value = useMemo(
    () => ({
      campaign,
      dismissed,
      usedCoupons,
      isPopupOpen,
      setIsPopupOpen,
      updateCampaign,
      dismissPopup,
      resetPopupDismissal,
      openPopupManually,
      closePopup,
      markCouponUsed,
      validateCoupon,
      refreshFromStorage,
    }),
    [
      campaign,
      dismissed,
      usedCoupons,
      isPopupOpen,
      updateCampaign,
      dismissPopup,
      resetPopupDismissal,
      openPopupManually,
      closePopup,
      markCouponUsed,
      validateCoupon,
      refreshFromStorage,
    ]
  );

  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>;
}

export function useCampaign() {
  const ctx = useContext(CampaignContext);
  if (!ctx) throw new Error('useCampaign must be used within CampaignProvider');
  return ctx;
}
