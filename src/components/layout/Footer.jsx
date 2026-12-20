import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { categories } from '../../data/categories';
import { BrandLogo } from '../common/BrandLogo';
import { useToast } from '../../context/ToastContext';
import './Footer.css';

export function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('لطفاً یک نشانی ایمیل معتبر وارد کنید.', 'error');
      return;
    }
    showToast('عضویت شما در خبرنامه نمایشی ثبت شد.', 'success');
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo variant="light" size="md" />
            <p className="footer-brand-desc">{siteConfig.brand.description}</p>
            <div className="footer-socials">
              {siteConfig.contact.social.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="footer-social-link"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`نشانی نمایشی ${item.label}: ${item.handle}`, 'info');
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="footer-col-title">دسته‌بندی‌ها</h3>
            <ul className="footer-links">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/brands">فهرست برندها</Link>
              </li>
              <li>
                <Link to="/magazine">مجله زیبایی</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">راهنمای مشتریان</h3>
            <ul className="footer-links">
              <li>
                <Link to="/page/about">درباره نوا بیوتی</Link>
              </li>
              <li>
                <Link to="/page/guide">راهنمای خرید</Link>
              </li>
              <li>
                <Link to="/page/shipping">اطلاعات ارسال</Link>
              </li>
              <li>
                <Link to="/page/returns">شرایط بازگشت کالا</Link>
              </li>
              <li>
                <Link to="/page/faq">پرسش‌های متداول</Link>
              </li>
              <li>
                <Link to="/page/contact">تماس با ما</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">خبرنامه زیبایی</h3>
            <p className="footer-newsletter-desc">
              برای اطلاع از تازه‌ترین مقالات و کمپین‌های فصلی (نمایشی)، ایمیل خود را وارد کنید.
            </p>
            <form onSubmit={handleNewsletter} className="footer-newsletter-form">
              <label htmlFor="footer-email" className="sr-only">
                ایمیل
              </label>
              <input
                id="footer-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                عضویت
              </button>
            </form>
            <div className="footer-contact-lines">
              <span>تلفن پشتیبانی (نمایشی): {siteConfig.contact.phone}</span>
              <span>ایمیل: {siteConfig.contact.email}</span>
              <span>{siteConfig.contact.hours}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © ۱۴۰۵ {siteConfig.brand.name} ({siteConfig.brand.englishName}) — نمونه اولیه توسعه محلی.
          </p>
          <p>
            قیمت‌ها، موجودی‌ها و سفارش‌ها در این نسخه صرفاً آزمایشی هستند.
          </p>
        </div>
      </div>
    </footer>
  );
}
