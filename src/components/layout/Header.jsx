import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Menu,
  ShoppingBag,
  User,
  X,
  ChevronDown,
  ChevronLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { categories } from '../../data/categories';
import { brands } from '../../data/brands';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { toPersianDigits } from '../../utils/formatters';
import { BrandLogo } from '../common/BrandLogo';
import { SearchAutocomplete } from '../navigation/SearchAutocomplete';
import { assetUrl } from '../../utils/assetUrl';
import './Header.css';

export function Header() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`site-header ${isScrolled ? 'scrolled' : ''}`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="container">
          <div className="header-main">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                className="header-icon-btn header-menu-toggle"
                onClick={() => setMobileOpen(true)}
                aria-label="باز کردن منو"
              >
                <Menu size={22} />
              </button>
              <BrandLogo />
            </div>

            <div className="header-search-desktop">
              <SearchAutocomplete />
            </div>

            <div className="header-actions">
              <Link
                to="/account"
                className="header-icon-btn"
                aria-label={isAuthenticated ? 'حساب کاربری' : 'ورود یا ثبت‌نام'}
                title={isAuthenticated ? 'حساب کاربری' : 'ورود / ثبت‌نام'}
              >
                <User size={20} />
              </Link>

              <Link
                to="/wishlist"
                className="header-icon-btn"
                aria-label="لیست علاقه‌مندی‌ها"
                title="علاقه‌مندی‌ها"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="header-badge">{toPersianDigits(wishlistCount)}</span>
                )}
              </Link>

              <Link
                to="/cart"
                className="header-icon-btn"
                aria-label={`سبد خرید (${toPersianDigits(itemCount)} کالا)`}
                title="سبد خرید"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span key={itemCount} className="header-badge animate-badge-pop">
                    {toPersianDigits(itemCount)}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div className="header-search-mobile">
            <SearchAutocomplete placeholder="جستجوی محصول یا برند..." />
          </div>
        </div>

        {/* Desktop Primary Navigation */}
        <nav className="header-nav-bar" aria-label="منوی اصلی">
          <div className="container">
            <ul className="header-nav-list">
              <li
                onMouseEnter={() => setMegaOpen(true)}
              >
                <button
                  type="button"
                  className={`header-nav-link ${megaOpen ? 'active' : ''}`}
                  onClick={() => setMegaOpen((prev) => !prev)}
                  aria-expanded={megaOpen}
                >
                  <span>دسته‌بندی محصولات</span>
                  <ChevronDown
                    size={15}
                    style={{
                      transition: 'transform 0.2s',
                      transform: megaOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  />
                </button>
              </li>

              {categories.map((cat) => (
                <li key={cat.slug} onMouseEnter={() => setMegaOpen(false)}>
                  <NavLink to={`/category/${cat.slug}`} className="header-nav-link">
                    {cat.name}
                  </NavLink>
                </li>
              ))}

              <li onMouseEnter={() => setMegaOpen(false)}>
                <NavLink to="/brands" className="header-nav-link">
                  برندها
                </NavLink>
              </li>

              <li onMouseEnter={() => setMegaOpen(false)}>
                <NavLink to="/magazine" className="header-nav-link">
                  مجله زیبایی
                </NavLink>
              </li>

              <li className="header-nav-accent" onMouseEnter={() => setMegaOpen(false)}>
                <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <SlidersHorizontal size={13} />
                  <span>مدیریت دمو</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="container">
                <div className="mega-menu-grid">
                  <div>
                    <p className="mega-menu-title">برندهای منتخب</p>
                    <ul className="mega-menu-links">
                      {brands.slice(0, 7).map((brand) => (
                        <li key={brand.slug}>
                          <Link to={`/brand/${brand.slug}`}>
                            <span>{brand.name}</span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--color-charcoal-faint)' }}>
                              ({brand.englishName})
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link to="/brands" style={{ color: 'var(--color-burgundy)', fontWeight: 600 }}>
                          مشاهده همه برندها
                          <ChevronLeft size={14} />
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="mega-menu-title">خرید بر اساس دسته‌بندی</p>
                    <div className="mega-menu-cats">
                      {categories.map((cat) => (
                        <Link key={cat.slug} to={`/category/${cat.slug}`} className="mega-cat-card">
                          <img src={cat.image} alt={cat.name} loading="lazy" />
                          <div>
                            <strong>{cat.name}</strong>
                            <span>{cat.englishName}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link to="/shop?sort=bestselling" className="mega-feature">
                    <img src={assetUrl('images/campaigns/seasonal-banner.jpg')} alt="منتخب فصل" loading="lazy" />
                    <div className="mega-feature-overlay">
                      <p>منتخب‌های پرفروش نوا بیوتی</p>
                      <span>مشاهده تخفیف‌ها و پیشنهادهای ویژه ←</span>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="منوی موبایل"
            >
              <div className="mobile-drawer-header">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  className="header-icon-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="بستن منو"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mobile-drawer-body">
                <Link to="/" className="mobile-drawer-link">
                  <span>صفحه اصلی</span>
                  <ChevronLeft size={16} />
                </Link>
                <Link to="/shop" className="mobile-drawer-link">
                  <span>همه محصولات</span>
                  <ChevronLeft size={16} />
                </Link>

                <p className="mobile-drawer-section-label">دسته‌بندی‌ها</p>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="mobile-drawer-link"
                  >
                    <span>{cat.name}</span>
                    <ChevronLeft size={16} />
                  </Link>
                ))}

                <p className="mobile-drawer-section-label">کشف و محتوا</p>
                <Link to="/brands" className="mobile-drawer-link">
                  <span>برندها</span>
                  <ChevronLeft size={16} />
                </Link>
                <Link to="/magazine" className="mobile-drawer-link">
                  <span>مجله زیبایی</span>
                  <ChevronLeft size={16} />
                </Link>
                <Link to="/account" className="mobile-drawer-link">
                  <span>حساب کاربری</span>
                  <ChevronLeft size={16} />
                </Link>
                <Link to="/wishlist" className="mobile-drawer-link">
                  <span>علاقه‌مندی‌ها ({toPersianDigits(wishlistCount)})</span>
                  <ChevronLeft size={16} />
                </Link>
                <Link to="/admin" className="mobile-drawer-link" style={{ color: 'var(--color-gold-dark)' }}>
                  <span>پنل مدیریت دمو</span>
                  <ChevronLeft size={16} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
