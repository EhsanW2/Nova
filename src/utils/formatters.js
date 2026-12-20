const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Convert Latin digits to Persian digits
 */
export function toPersianDigits(input) {
  if (input === null || input === undefined) return '';
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/**
 * Convert Persian/Arabic digits to Latin digits (for validation & numeric input)
 */
export function toLatinDigits(input) {
  if (input === null || input === undefined) return '';
  return String(input)
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
}

/**
 * Format integer Iranian Toman price with Persian digits and thousand separators
 */
export function formatPrice(amount) {
  const safe = Math.max(0, Math.round(Number(amount) || 0));
  const formatted = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '،');
  return `${toPersianDigits(formatted)} تومان`;
}

/**
 * Format integer number with Persian digits and separators (no currency)
 */
export function formatNumber(num) {
  const safe = Math.round(Number(num) || 0);
  return toPersianDigits(safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '،'));
}

/**
 * Format rating (e.g., 4.7 -> ۴.۷)
 */
export function formatRating(rating) {
  const safe = Number(rating) || 0;
  return toPersianDigits(safe.toFixed(1));
}

/**
 * Calculate discount percentage safely
 */
export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Format ISO date string into Persian (Solar Hijri) locale date
 */
export function formatPersianDate(isoDate) {
  try {
    const date = isoDate ? new Date(isoDate) : new Date();
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return toPersianDigits(String(isoDate || ''));
  }
}

/**
 * Validate Iranian mobile number (09xxxxxxxxx)
 */
export function normalizeIranMobile(raw) {
  const cleaned = toLatinDigits(raw).replace(/[\s\-()]/g, '');
  if (cleaned.startsWith('+98')) return `0${cleaned.slice(3)}`;
  if (cleaned.startsWith('0098')) return `0${cleaned.slice(4)}`;
  return cleaned;
}

export function isValidIranMobile(raw) {
  const normalized = normalizeIranMobile(raw);
  return /^09\d{9}$/.test(normalized);
}

/**
 * Validate Iranian 10-digit postal code
 */
export function isValidPostalCode(raw) {
  const cleaned = toLatinDigits(raw).replace(/[\s\-]/g, '');
  return /^\d{10}$/.test(cleaned);
}

/**
 * Mask mobile number for privacy display (e.g. ۰۹۱۲***۴۵۶۷)
 */
export function maskMobile(mobile) {
  const n = normalizeIranMobile(mobile);
  if (n.length !== 11) return toPersianDigits(mobile);
  return toPersianDigits(`${n.slice(0, 4)}***${n.slice(7)}`);
}

/**
 * Generate a demo order code
 */
export function generateDemoOrderId() {
  const rand = Math.floor(100000 + Math.random() * 899999);
  return `NB-DEMO-${rand}`;
}
