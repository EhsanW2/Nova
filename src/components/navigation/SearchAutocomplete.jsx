import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowLeft } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { categoriesMap } from '../../data/categories';
import { brandsMap } from '../../data/brands';
import { searchProducts } from '../../utils/search';
import { formatPrice } from '../../utils/formatters';
import { ProductPackshot } from '../product/ProductPackshot';

export function SearchAutocomplete({ onNavigate, placeholder = 'جستجوی محصول، برند یا دسته‌بندی...' }) {
  const { products } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef(null);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return searchProducts(products, query, categoriesMap, brandsMap).slice(0, 6);
  }, [products, query]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      navigate(`/product/${suggestions[activeIndex].slug}`);
    } else {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    }
    setIsOpen(false);
    onNavigate?.();
  };

  const handleKeyDown = (e) => {
    if (!isOpen || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div ref={wrapperRef} className="search-wrap">
      <form onSubmit={handleSubmit} className="search-form" role="search">
        <Search size={17} className="search-icon" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="جستجو در محصولات"
          aria-expanded={isOpen && query.trim().length >= 2}
          aria-controls="search-suggestions-listbox"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
            }}
            aria-label="پاک کردن جستجو"
          >
            <X size={15} />
          </button>
        )}
      </form>

      {isOpen && query.trim().length >= 2 && (
        <div
          id="search-suggestions-listbox"
          className="search-dropdown"
          role="listbox"
          aria-label="پیشنهادهای جستجو"
        >
          {suggestions.length > 0 ? (
            <>
              <ul>
                {suggestions.map((product, index) => (
                  <li key={product.id} role="option" aria-selected={index === activeIndex}>
                    <Link
                      to={`/product/${product.slug}`}
                      className={`search-item ${index === activeIndex ? 'active' : ''}`}
                      onClick={() => {
                        setIsOpen(false);
                        onNavigate?.();
                      }}
                    >
                      <div className="search-item-thumb">
                        <ProductPackshot product={product} size="sm" />
                      </div>
                      <div className="search-item-info">
                        <span className="search-item-brand">
                          {brandsMap[product.brandSlug]?.name}
                        </span>
                        <span className="search-item-name">{product.name}</span>
                      </div>
                      <span className="search-item-price">{formatPrice(product.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={`/shop?q=${encodeURIComponent(query.trim())}`}
                className="search-view-all"
                onClick={() => {
                  setIsOpen(false);
                  onNavigate?.();
                }}
              >
                <span>مشاهده همه نتایج برای «{query.trim()}»</span>
                <ArrowLeft size={14} />
              </Link>
            </>
          ) : (
            <div className="search-empty">
              <p>محصولی با عبارت «{query.trim()}» پیدا نشد.</p>
              <span>نام برند (مثل سراوی، لافارر، میبلین) یا دسته‌بندی را امتحان کنید.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
