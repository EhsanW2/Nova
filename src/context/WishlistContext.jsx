import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []));

  const toggleWishlist = useCallback((productId) => {
    let added = false;
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      added = !exists;
      writeStorage(STORAGE_KEYS.WISHLIST, next);
      return next;
    });
    return added;
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistIds((prev) => {
      const next = prev.filter((id) => id !== productId);
      writeStorage(STORAGE_KEYS.WISHLIST, next);
      return next;
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const refreshFromStorage = useCallback(() => {
    setWishlistIds(readStorage(STORAGE_KEYS.WISHLIST, []));
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      wishlistCount: wishlistIds.length,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist,
      refreshFromStorage,
    }),
    [wishlistIds, toggleWishlist, removeFromWishlist, isInWishlist, refreshFromStorage]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
