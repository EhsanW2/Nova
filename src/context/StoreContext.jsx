import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { products as seedProducts, initialReviews } from '../data/products';
import { STORAGE_KEYS, clearAllDemoStorage, readStorage, writeStorage } from '../utils/storage';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [overrides, setOverrides] = useState(() => readStorage(STORAGE_KEYS.PRODUCTS_OVERRIDE, {}));
  const [reviewsMap, setReviewsMap] = useState(() => readStorage(STORAGE_KEYS.REVIEWS, initialReviews));

  const products = useMemo(() => {
    return seedProducts.map((product) => {
      const patch = overrides[product.id];
      if (!patch) return product;
      return { ...product, ...patch };
    });
  }, [overrides]);

  const productsMap = useMemo(() => {
    return Object.fromEntries(products.map((p) => [p.id, p]));
  }, [products]);

  const getProductBySlug = useCallback(
    (slug) => products.find((p) => p.slug === slug) || null,
    [products]
  );

  const getProductById = useCallback(
    (id) => productsMap[id] || null,
    [productsMap]
  );

  const updateProduct = useCallback((productId, patch) => {
    setOverrides((prev) => {
      const next = {
        ...prev,
        [productId]: { ...(prev[productId] || {}), ...patch },
      };
      writeStorage(STORAGE_KEYS.PRODUCTS_OVERRIDE, next);
      return next;
    });
  }, []);

  const decrementStock = useCallback((items) => {
    setOverrides((prev) => {
      const next = { ...prev };
      for (const item of items) {
        const base = seedProducts.find((p) => p.id === item.productId);
        if (!base) continue;
        const currentStock =
          next[item.productId]?.stock !== undefined ? next[item.productId].stock : base.stock;
        next[item.productId] = {
          ...(next[item.productId] || {}),
          stock: Math.max(0, currentStock - item.quantity),
        };
      }
      writeStorage(STORAGE_KEYS.PRODUCTS_OVERRIDE, next);
      return next;
    });
  }, []);

  const addReview = useCallback((productId, review) => {
    const newReview = {
      id: `rv-${Date.now()}`,
      author: review.author || 'کاربر نمایشی',
      rating: Number(review.rating) || 5,
      date: new Date().toISOString().slice(0, 10),
      comment: review.comment,
      verified: false,
    };
    setReviewsMap((prev) => {
      const list = prev[productId] || [];
      const next = { ...prev, [productId]: [newReview, ...list] };
      writeStorage(STORAGE_KEYS.REVIEWS, next);
      return next;
    });
    return newReview;
  }, []);

  const getProductReviews = useCallback(
    (productId) => reviewsMap[productId] || [],
    [reviewsMap]
  );

  const resetAllDemoData = useCallback(() => {
    clearAllDemoStorage();
    setOverrides({});
    setReviewsMap(initialReviews);
  }, []);

  const value = useMemo(
    () => ({
      products,
      productsMap,
      getProductBySlug,
      getProductById,
      updateProduct,
      decrementStock,
      addReview,
      getProductReviews,
      resetAllDemoData,
    }),
    [
      products,
      productsMap,
      getProductBySlug,
      getProductById,
      updateProduct,
      decrementStock,
      addReview,
      getProductReviews,
      resetAllDemoData,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
