# NOVA BEAUTY (نوا بیوتی) — Premium Persian Beauty E-Commerce Prototype

A visually distinctive, fully interactive **Persian (RTL) cosmetics and beauty e-commerce prototype** built with **React**, **Vite**, **React Router**, **Lucide React**, and **Framer Motion**.

> **Prototype Disclaimer:** This is a **local development demonstration only**.
> - All prices, stock levels, SKUs, ratings, reviews, and orders are fictional demonstration data.
> - Phone OTP authentication is simulated with the development test code **`123456`** (no SMS is sent).
> - Checkout uses a simulated payment step (no real payment gateway or shipping integration).
> - `/admin` is a **local-only** demo management panel backed by `localStorage` and has no server-side security.

---

## Features

- **Luxury Editorial Design System**: Warm Ivory (`#F6F0EA`), Deep Burgundy (`#752B49`), Muted Rose (`#D8A5AA`), Charcoal (`#332B2D`), and Soft Gold (`#C5A77D`) managed via CSS variables in `src/styles/variables.css`.
- **Full Persian RTL Experience**: `lang="fa"`, `dir="rtl"`, Vazirmatn typography (with Cormorant Garamond accents), Persian digits, Iranian Toman currency formatting, and Solar Hijri dates.
- **Centralized Branding Config**: Edit `src/config/siteConfig.js` to swap the brand name, announcement bar, contact placeholders, shipping methods, trust benefits, and welcome campaign rules.
- **30 Real-World Product Catalog**: Distributed across 5 categories (Skincare, Makeup, Haircare, Personal Care, Fragrance) and 10 Iranian & international brands (Cinere, Lafarrerr, My, Prime, Ardene, CeraVe, L'Oréal Paris, Maybelline, Garnier, Nivea).
- **Discovery & Search**:
  - Autocomplete search with Persian/Arabic character normalization (`ی`/`ي`, `ک`/`ك`), keyboard navigation, and lightweight typo tolerance.
  - Multi-facet filtering (category, brand, price ceiling, availability, discounted, product type, skin/hair/scent profile) and sorting.
  - Desktop sticky sidebar and mobile bottom-sheet filter drawer.
- **Complete Shopping Flow**:
  - Product Detail Page (gallery, quantity selector, wishlist, specs, tabs, local review submission, related products).
  - Persistent Cart & Wishlist (`localStorage`).
  - Welcome Offer Popup (`WELCOME20` — 20% off first order) with 10s delay or 30% scroll trigger, dismissal persistence, excluded from checkout/admin, and simulated OTP flow.
  - Checkout with Iranian mobile & 10-digit postal code validation, province selector, shipping options, and order confirmation page.
- **Demo Admin Panel (`/admin`)**: Edit prices, stock, featured flags, welcome campaign settings, inspect demo orders, and reset all local demonstration data.
- **Motion & Accessibility**: Respects `prefers-reduced-motion`, semantic HTML, ARIA attributes, visible focus rings, and responsive layout from 360px mobile to desktop.

---

## راهنمای سریع اجرا و توقف در ویندوز (فارسی)

> **چرا باز کردن مستقیم فایل `index.html` صفحه سفید نشان می‌دهد؟**
> این پروژه با **React + Vite** ساخته شده است. مرورگر نمی‌تواند فایل‌های `JSX` و ماژول‌های دارای مسیر ریشه (مثل `/src/main.jsx`) را مستقیماً با پروتکل `file://` اجرا کند و برای مسیریابی (`React Router`) به یک سرور محلی نیاز دارد.

### روش ساده (توصیه‌شده)
1. روی فایل **`START_NOVA_BEAUTY.bat`** در پوشه اصلی پروژه دوبار کلیک کنید.
2. اسکریپت به‌صورت خودکار Node.js (نسخه سیستمی یا نسخه Portable موجود) را بررسی می‌کند و در صورت نبود `node_modules`، وابستگی‌ها را نصب می‌کند.
3. سرور محلی Vite فقط روی کامپیوتر خودتان (`http://127.0.0.1:5173/`) اجرا می‌شود و مرورگر پیش‌فرض به‌طور خودکار فروشگاه را باز می‌کند.
4. پنجره ترمینال (سیاه) باز می‌ماند تا وضعیت سرور و خطاهای احتمالی قابل مشاهده باشد.

### نحوه توقف وب‌سایت
- پنجره ترمینال بازشده توسط `START_NOVA_BEAUTY.bat` را ببندید، **یا** داخل همان پنجره کلیدهای **`Ctrl + C`** را فشار دهید و سپس **`Y`** و **`Enter`** بزنید.

### اجرا پس از ریستارت ویندوز
- بعد از هر بار روشن یا ریستارت کردن ویندوز، کافی است دوباره روی **`START_NOVA_BEAUTY.bat`** دوبار کلیک کنید. تمام تنظیمات، سبد خرید و داده‌های نمایشی در `localStorage` مرورگر باقی می‌مانند.

---

## Running Locally (Manual Commands)

Requires **Node.js 18+** (or use `START_NOVA_BEAUTY.bat` to reuse the existing portable Node.js `v22.14.0`).

```bash
npm install
npm run dev
```

To create and preview a production build locally (binds to `127.0.0.1:4173`):

```bash
npm run build
npm run preview
```

---

## Key Paths

- **Storefront**: `/`
- **Shop / Search**: `/shop` and `/shop?q=...`
- **Categories**: `/category/skincare`, `/category/makeup`, `/category/haircare`, `/category/personal-care`, `/category/fragrance`
- **Brands**: `/brands` and `/brand/:slug`
- **Beauty Magazine**: `/magazine` and `/magazine/:slug`
- **Cart / Checkout**: `/cart`, `/checkout`
- **Account (Demo OTP `123456`)**: `/account`
- **Wishlist**: `/wishlist`
- **Demo Admin Panel**: `/admin`
- **Info Pages**: `/page/about`, `/page/contact`, `/page/faq`, `/page/shipping`, `/page/returns`, `/page/guide`

---

## Production SEO & Backend Migration Notes

Because this prototype is a client-side React/Vite SPA:
- For optimal production SEO and social previews, add **SSR or static prerendering** (e.g., Next.js, Astro, or Vite SSG) and generate `sitemap.xml` dynamically from real database URLs.
- Replace `src/data/*.js` and `localStorage` calls in `src/context/*` with real REST/GraphQL API endpoints.
- Replace placeholder `siteConfig.domain` and `public/robots.txt` / `public/sitemap.xml` domains prior to launch.
- Do not publish fictional demo prices, stock, or ratings as production `Product`/`Offer` JSON-LD structured data.
