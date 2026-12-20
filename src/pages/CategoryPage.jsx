import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { categories, categoriesMap } from '../data/categories';
import { brands, brandsMap } from '../data/brands';
import { useStore } from '../context/StoreContext';
import { searchProducts } from '../utils/search';
import { formatNumber, formatPrice } from '../utils/formatters';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductCard } from '../components/product/ProductCard';
import './CategoryPage.css';

const MAX_PRICE_CEILING = 1600000;

export function CategoryPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();

  const currentCategory = slug ? categoriesMap[slug] : null;
  const urlQuery = searchParams.get('q') || '';
  const urlSort = searchParams.get('sort') || 'bestselling';
  const urlDiscounted = searchParams.get('discounted') === '1';

  const [selectedCategories, setSelectedCategories] = useState(slug ? [slug] : []);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [discountedOnly, setDiscountedOnly] = useState(urlDiscounted);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_CEILING);
  const [sortBy, setSortBy] = useState(urlSort);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setSelectedCategories(slug ? [slug] : []);
    setSelectedTypes([]);
    setSelectedSkinTypes([]);
  }, [slug]);

  useEffect(() => {
    setSortBy(urlSort);
  }, [urlSort]);

  useEffect(() => {
    setDiscountedOnly(urlDiscounted);
  }, [urlDiscounted]);

  const availableTypes = useMemo(() => {
    const scope = currentCategory
      ? products.filter((p) => p.categorySlug === currentCategory.slug)
      : products;
    return Array.from(new Set(scope.map((p) => p.productType).filter(Boolean)));
  }, [products, currentCategory]);

  const availableSkinTypes = useMemo(() => {
    const scope = currentCategory
      ? products.filter((p) => p.categorySlug === currentCategory.slug)
      : products;
    return Array.from(new Set(scope.flatMap((p) => p.skinType || [])));
  }, [products, currentCategory]);

  const toggleItem = (list, setter, value) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const resetFilters = () => {
    setSelectedCategories(slug ? [slug] : []);
    setSelectedBrands([]);
    setSelectedTypes([]);
    setSelectedSkinTypes([]);
    setInStockOnly(false);
    setDiscountedOnly(false);
    setMaxPrice(MAX_PRICE_CEILING);
    if (urlQuery) {
      searchParams.delete('q');
      setSearchParams(searchParams);
    }
  };

  const filteredProducts = useMemo(() => {
    let list = urlQuery
      ? searchProducts(products, urlQuery, categoriesMap, brandsMap)
      : [...products];

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.categorySlug));
    }
    if (selectedBrands.length > 0) {
      list = list.filter((p) => selectedBrands.includes(p.brandSlug));
    }
    if (selectedTypes.length > 0) {
      list = list.filter((p) => selectedTypes.includes(p.productType));
    }
    if (selectedSkinTypes.length > 0) {
      list = list.filter((p) => (p.skinType || []).some((t) => selectedSkinTypes.includes(t)));
    }
    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }
    if (discountedOnly) {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }
    list = list.filter((p) => p.price <= maxPrice);

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'bestselling':
      default:
        list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || b.reviewCount - a.reviewCount);
        break;
    }

    return list;
  }, [
    products,
    urlQuery,
    selectedCategories,
    selectedBrands,
    selectedTypes,
    selectedSkinTypes,
    inStockOnly,
    discountedOnly,
    maxPrice,
    sortBy,
  ]);

  const pageTitle = urlQuery
    ? `نتایج جستجو برای «${urlQuery}»`
    : currentCategory
    ? currentCategory.name
    : 'همه محصولات فروشگاه';

  const pageDesc = currentCategory
    ? currentCategory.description
    : 'مجموعه کامل محصولات مراقبت از پوست، آرایشی، مراقبت مو، بهداشت شخصی و عطر در نوا بیوتی.';

  const renderFilterControls = () => (
    <>
      <div className="filter-header">
        <h2>فیلترها</h2>
        <button type="button" className="filter-reset" onClick={resetFilters}>
          پاک کردن همه
        </button>
      </div>

      {/* Availability & Discount */}
      <div className="filter-group">
        <h3>وضعیت کالا</h3>
        <div className="filter-list">
          <label className="filter-check">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            <span>فقط کالاهای موجود</span>
          </label>
          <label className="filter-check">
            <input
              type="checkbox"
              checked={discountedOnly}
              onChange={(e) => setDiscountedOnly(e.target.checked)}
            />
            <span>فقط کالاهای تخفیف‌دار</span>
          </label>
        </div>
      </div>

      {/* Price Ceiling */}
      <div className="filter-group">
        <h3>حداکثر قیمت</h3>
        <div className="price-range-inputs">
          <input
            type="range"
            min={150000}
            max={MAX_PRICE_CEILING}
            step={50000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="حداکثر قیمت"
            style={{ accentColor: 'var(--color-burgundy)', width: '100%' }}
          />
          <div className="price-range-labels">
            <span>{formatPrice(150000)}</span>
            <strong style={{ color: 'var(--color-burgundy)' }}>{formatPrice(maxPrice)}</strong>
          </div>
        </div>
      </div>

      {/* Categories (only when browsing /shop) */}
      {!currentCategory && (
        <div className="filter-group">
          <h3>دسته‌بندی</h3>
          <div className="filter-list">
            {categories.map((cat) => (
              <label key={cat.slug} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat.slug)}
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Brands */}
      <div className="filter-group">
        <h3>برند</h3>
        <div className="filter-list">
          {brands.map((brand) => (
            <label key={brand.slug} className="filter-check">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand.slug)}
                onChange={() => toggleItem(selectedBrands, setSelectedBrands, brand.slug)}
              />
              <span>{brand.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Product Type */}
      {availableTypes.length > 0 && (
        <div className="filter-group">
          <h3>نوع محصول</h3>
          <div className="filter-list">
            {availableTypes.map((type) => (
              <label key={type} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => toggleItem(selectedTypes, setSelectedTypes, type)}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Skin / Hair / Fragrance Profile */}
      {availableSkinTypes.length > 0 && (
        <div className="filter-group">
          <h3>{slug === 'haircare' ? 'نوع مو' : slug === 'fragrance' ? 'خانواده رایحه' : 'نوع پوست'}</h3>
          <div className="filter-list">
            {availableSkinTypes.map((st) => (
              <label key={st} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedSkinTypes.includes(st)}
                  onChange={() => toggleItem(selectedSkinTypes, setSelectedSkinTypes, st)}
                />
                <span>{st}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="container" style={{ paddingBlockEnd: '3.5rem' }}>
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonicalPath={slug ? `/category/${slug}` : '/shop'}
      />

      <Breadcrumb
        items={
          currentCategory
            ? [{ label: 'فروشگاه', to: '/shop' }, { label: currentCategory.name }]
            : [{ label: pageTitle }]
        }
      />

      <header className="catalog-header">
        <h1>{pageTitle}</h1>
        <p>{pageDesc}</p>
      </header>

      <div className="catalog-layout">
        <aside className="catalog-sidebar" aria-label="فیلترهای محصولات">
          {renderFilterControls()}
        </aside>

        <div>
          <div className="catalog-toolbar">
            <span className="catalog-count">
              {formatNumber(filteredProducts.length)} محصول نمایش داده می‌شود
            </span>
            <div className="catalog-controls">
              <button
                type="button"
                className="btn btn-outline btn-sm mobile-filter-btn"
                onClick={() => setDrawerOpen(true)}
              >
                <SlidersHorizontal size={14} />
                <span>فیلترها</span>
              </button>

              <label htmlFor="sort-select" className="sr-only">
                مرتب‌سازی بر اساس
              </label>
              <select
                id="sort-select"
                className="select catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="bestselling">پرفروش‌ترین</option>
                <option value="price-asc">ارزان‌ترین</option>
                <option value="price-desc">گران‌ترین</option>
                <option value="newest">جدیدترین</option>
                <option value="rating">بیشترین امتیاز</option>
              </select>
            </div>
          </div>

          {/* Active filter chips */}
          {(urlQuery || selectedBrands.length > 0 || selectedTypes.length > 0 || discountedOnly || inStockOnly || maxPrice < MAX_PRICE_CEILING) && (
            <div className="active-chips">
              {urlQuery && (
                <button
                  type="button"
                  className="filter-chip"
                  onClick={() => {
                    searchParams.delete('q');
                    setSearchParams(searchParams);
                  }}
                >
                  <span>جستجو: {urlQuery}</span>
                  <X size={12} />
                </button>
              )}
              {selectedBrands.map((b) => (
                <button
                  key={b}
                  type="button"
                  className="filter-chip"
                  onClick={() => toggleItem(selectedBrands, setSelectedBrands, b)}
                >
                  <span>{brandsMap[b]?.name}</span>
                  <X size={12} />
                </button>
              ))}
              {selectedTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="filter-chip"
                  onClick={() => toggleItem(selectedTypes, setSelectedTypes, t)}
                >
                  <span>{t}</span>
                  <X size={12} />
                </button>
              ))}
              {inStockOnly && (
                <button type="button" className="filter-chip" onClick={() => setInStockOnly(false)}>
                  <span>موجود</span>
                  <X size={12} />
                </button>
              )}
              {discountedOnly && (
                <button type="button" className="filter-chip" onClick={() => setDiscountedOnly(false)}>
                  <span>تخفیف‌دار</span>
                  <X size={12} />
                </button>
              )}
              {maxPrice < MAX_PRICE_CEILING && (
                <button type="button" className="filter-chip" onClick={() => setMaxPrice(MAX_PRICE_CEILING)}>
                  <span>تا {formatPrice(maxPrice)}</span>
                  <X size={12} />
                </button>
              )}
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <div className="catalog-grid-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={24} />
              </div>
              <h2>محصولی با این مشخصات یافت نشد</h2>
              <p>فیلترها را ساده‌تر کنید یا به فهرست کامل محصولات فروشگاه برگردید.</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>
                  حذف فیلترها
                </button>
                <Link to="/shop" className="btn btn-outline">
                  همه محصولات
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="filter-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              className="filter-drawer-panel"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="فیلترهای محصولات"
            >
              <div className="filter-drawer-head">
                <strong>فیلتر محصولات</strong>
                <button type="button" onClick={() => setDrawerOpen(false)} aria-label="بستن">
                  <X size={20} />
                </button>
              </div>
              <div className="filter-drawer-body">{renderFilterControls()}</div>
              <div className="filter-drawer-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => setDrawerOpen(false)}
                >
                  نمایش {formatNumber(filteredProducts.length)} محصول
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
