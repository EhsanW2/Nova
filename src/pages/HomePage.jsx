import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MessageCircleHeart,
  PackageCheck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { categories } from '../data/categories';
import { brands } from '../data/brands';
import { articles } from '../data/articles';
import { useStore } from '../context/StoreContext';
import { useCampaign } from '../context/CampaignContext';
import { toPersianDigits } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { ProductCard } from '../components/product/ProductCard';
import { assetUrl } from '../utils/assetUrl';
import './HomePage.css';

const BENEFIT_ICONS = {
  Sparkles,
  MessageCircleHeart,
  PackageCheck,
  ShieldCheck,
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HomePage() {
  const { products } = useStore();
  const { campaign, openPopupManually } = useCampaign();

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const specialOffers = products
    .filter((p) => p.originalPrice && p.originalPrice > p.price)
    .slice(0, 4);
  const recommended = products.filter((p) => p.isFeatured).slice(0, 4);
  const featuredArticles = articles.slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brand.englishName,
    url: siteConfig.brand.domain,
    description: siteConfig.brand.description,
  };

  return (
    <>
      <SEOHead
        title="آیین روزانه زیبایی و مراقبت"
        description={siteConfig.brand.description}
        canonicalPath="/"
        structuredData={structuredData}
      />

      {/* C. Editorial Hero Section */}
      <section className="hero-section">
        <div className="hero-frame">
          <img
            src={assetUrl('images/campaigns/hero-main.jpg')}
            alt="مجموعه منتخب مراقبت پوست و زیبایی نوا بیوتی"
            className="hero-bg-img"
            loading="eager"
          />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="container">
            <motion.div
              className="hero-content"
              initial="hidden"
              animate="visible"
            >
              <motion.p variants={fadeUp} custom={0} className="hero-eyebrow">
                {siteConfig.brand.tagline}
              </motion.p>
              <motion.h1 variants={fadeUp} custom={0.1} className="hero-title">
                زیبایی، در آرامشِ <em>انتخاب‌های دقیق</em>
              </motion.h1>
              <motion.p variants={fadeUp} custom={0.2} className="hero-description">
                مجموعه‌ای دست‌چین از محصولات مراقبت از پوست، آرایش مینیمال، مراقبت مو و رایحه‌های روزانه از برندهای شناخته‌شده ایرانی و بین‌المللی.
              </motion.p>
              <motion.div variants={fadeUp} custom={0.3} className="hero-actions">
                <Link to="/shop" className="btn btn-primary btn-lg">
                  <span>کاوش در فروشگاه</span>
                  <ArrowLeft size={18} />
                </Link>
              </motion.div>
              <motion.p variants={fadeUp} custom={0.38} className="hero-meta-note">
                <span className="demo-pill">نسخه نمایشی</span>
                <span>قیمت‌ها و موجودی‌ها صرفاً آزمایشی هستند.</span>
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. Trust & Shopping Benefits */}
      <section className="section-tight section-surface" aria-label="ویژگی‌های فروشگاه">
        <div className="container">
          <div className="benefits-grid">
            {siteConfig.benefits.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.icon] || Sparkles;
              return (
                <div key={benefit.id} className="benefit-item">
                  <div className="benefit-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Shop by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">دسته‌بندی‌ها</span>
              <h2 className="section-title">خرید بر اساس نیاز شما</h2>
              <p className="section-subtitle">
                پنج مجموعه اصلی برای ساخت یک روتین کامل، ساده و هماهنگ.
              </p>
            </div>
            <Link to="/shop" className="section-link">
              <span>مشاهده همه محصولات</span>
              <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
              >
                <Link to={`/category/${cat.slug}`} className="category-tile">
                  <div className="category-tile-media">
                    <img src={cat.image} alt={cat.name} loading="lazy" />
                  </div>
                  <div className="category-tile-info">
                    <strong>{cat.name}</strong>
                    <span>{cat.englishName}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* F1. Best Sellers */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">محبوب‌ترین انتخاب‌ها</span>
              <h2 className="section-title">پرفروش‌های نوا بیوتی</h2>
            </div>
            <Link to="/shop?sort=bestselling" className="section-link">
              <span>مشاهده همه</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* F2. New Arrivals (Horizontal Editorial Layout) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">تازه‌ترین‌ها</span>
              <h2 className="section-title">جدیدترین محصولات اضافه شده</h2>
            </div>
            <Link to="/shop?sort=newest" className="section-link">
              <span>مشاهده تازه‌ها</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="arrivals-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* G. Seasonal Campaign Banner */}
      {campaign.enabled && (
        <section className="section-tight">
          <div className="container">
            <div className="campaign-banner">
              <img
                src={assetUrl('images/campaigns/seasonal-banner.jpg')}
                alt="پیشنهاد ویژه اولین خرید نوا بیوتی"
                loading="lazy"
              />
              <div className="campaign-banner-scrim" aria-hidden="true" />
              <div className="campaign-banner-content">
                <span className="badge badge-gold">
                  کمپین خوشامدگویی (نمایشی)
                </span>
                <h2>{campaign.headline}</h2>
                <p>
                  با عضویت نمایشی و استفاده از کد تخفیف اولین سفارش،{' '}
                  {toPersianDigits(campaign.discountPercent)}٪ از مبلغ سبد خرید خود را کسر کنید.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={openPopupManually}
                  >
                    <span>دریافت هدیه</span>
                    <ArrowLeft size={16} />
                  </button>
                  <span className="campaign-code-pill">{campaign.code}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* F3. Special Offers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">پیشنهادهای فصلی</span>
              <h2 className="section-title">تخفیف‌های منتخب</h2>
            </div>
            <Link to="/shop?discounted=1" className="section-link">
              <span>همه تخفیف‌ها</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="product-grid">
            {specialOffers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* H. Featured Brands */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">برندهای منتخب</span>
              <h2 className="section-title">همراه با نام‌های شناخته‌شده</h2>
              <p className="section-subtitle">
                ترکیبی از برندهای محبوب ایرانی و بین‌المللی (لوگوهای متنی نمایشی).
              </p>
            </div>
            <Link to="/brands" className="section-link">
              <span>فهرست کامل برندها</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="brands-grid">
            {brands.map((brand) => (
              <Link key={brand.slug} to={`/brand/${brand.slug}`} className="brand-card">
                <span className="brand-card-en">{brand.englishName}</span>
                <span className="brand-card-fa">{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F4. Recommended Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">پیشنهاد ادیتوریال</span>
              <h2 className="section-title">منتخب‌های پیشنهادی برای شما</h2>
            </div>
            <Link to="/shop?sort=rating" className="section-link">
              <span>محبوب‌ترین امتیازها</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="product-grid">
            {recommended.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* I. Beauty Journal */}
      <section className="section section-ivory-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">مجله نوا بیوتی</span>
              <h2 className="section-title">یادداشت‌ها و راهنماهای زیبایی</h2>
            </div>
            <Link to="/magazine" className="section-link">
              <span>همه مقالات</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="magazine-grid">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/magazine/${article.slug}`}
                className="article-card"
              >
                <div className="article-card-media">
                  <img src={article.coverImage} alt={article.title} loading="lazy" />
                </div>
                <div className="article-card-body">
                  <div className="article-card-meta">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="article-card-title">{article.title}</h3>
                  <p className="article-card-excerpt">{article.excerpt}</p>
                  <span className="article-card-link">
                    <span>ادامه مطلب</span>
                    <ArrowLeft size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
