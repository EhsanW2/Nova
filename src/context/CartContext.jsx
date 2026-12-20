import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';
import { useStore } from './StoreContext';
import { useCampaign } from './CampaignContext';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { productsMap } = useStore();
  const { validateCoupon } = useCampaign();
  const { orders } = useAuth();

  const [items, setItems] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [appliedCouponCode, setAppliedCouponCode] = useState('');

  const persistItems = useCallback((nextItems) => {
    setItems(nextItems);
    writeStorage(STORAGE_KEYS.CART, nextItems);
  }, []);

  const addToCart = useCallback(
    (productId, quantity = 1) => {
      const product = productsMap[productId];
      if (!product || product.stock <= 0) return { ok: false, reason: 'out_of_stock' };

      const qtyToAdd = Math.max(1, Math.round(quantity));
      let nextQty = qtyToAdd;
      setItems((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        let next;
        if (existing) {
          nextQty = Math.min(product.stock, existing.quantity + qtyToAdd);
          next = prev.map((item) =>
            item.productId === productId ? { ...item, quantity: nextQty } : item
          );
        } else {
          nextQty = Math.min(product.stock, qtyToAdd);
          next = [...prev, { productId, quantity: nextQty }];
        }
        writeStorage(STORAGE_KEYS.CART, next);
        return next;
      });
      return { ok: true, quantity: nextQty };
    },
    [productsMap]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      const product = productsMap[productId];
      const maxStock = product ? product.stock : 99;
      if (quantity <= 0) {
        persistItems(items.filter((item) => item.productId !== productId));
        return;
      }
      const safeQty = Math.min(Math.max(1, Math.round(quantity)), maxStock);
      persistItems(
        items.map((item) =>
          item.productId === productId ? { ...item, quantity: safeQty } : item
        )
      );
    },
    [items, persistItems, productsMap]
  );

  const removeFromCart = useCallback(
    (productId) => {
      persistItems(items.filter((item) => item.productId !== productId));
    },
    [items, persistItems]
  );

  const clearCart = useCallback(() => {
    persistItems([]);
    setAppliedCouponCode('');
  }, [persistItems]);

  const enrichedItems = useMemo(() => {
    return items
      .map((item) => {
        const product = productsMap[item.productId];
        if (!product) return null;
        const unitPrice = Math.round(Number(product.price) || 0);
        const lineTotal = unitPrice * item.quantity;
        return {
          ...item,
          product,
          unitPrice,
          lineTotal,
        };
      })
      .filter(Boolean);
  }, [items, productsMap]);

  const itemCount = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.quantity, 0),
    [enrichedItems]
  );

  const subtotal = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [enrichedItems]
  );

  const originalSubtotal = useMemo(
    () =>
      enrichedItems.reduce((sum, item) => {
        const orig = item.product.originalPrice || item.unitPrice;
        return sum + orig * item.quantity;
      }, 0),
    [enrichedItems]
  );

  const productDiscountTotal = Math.max(0, originalSubtotal - subtotal);

  const couponStatus = useMemo(() => {
    if (!appliedCouponCode) return { valid: false, discountAmount: 0, code: '', message: '' };
    return validateCoupon(appliedCouponCode, subtotal, orders.length);
  }, [appliedCouponCode, subtotal, orders.length, validateCoupon]);

  const couponDiscount = couponStatus.valid ? couponStatus.discountAmount : 0;
  const totalAfterDiscount = Math.max(0, subtotal - couponDiscount);

  const applyCoupon = useCallback(
    (code) => {
      const result = validateCoupon(code, subtotal, orders.length);
      if (result.valid) {
        setAppliedCouponCode(result.code);
      }
      return result;
    },
    [subtotal, orders.length, validateCoupon]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode('');
  }, []);

  const refreshFromStorage = useCallback(() => {
    setItems(readStorage(STORAGE_KEYS.CART, []));
  }, []);

  const value = useMemo(
    () => ({
      items: enrichedItems,
      itemCount,
      subtotal,
      originalSubtotal,
      productDiscountTotal,
      appliedCouponCode,
      couponStatus,
      couponDiscount,
      totalAfterDiscount,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyCoupon,
      removeCoupon,
      refreshFromStorage,
    }),
    [
      enrichedItems,
      itemCount,
      subtotal,
      originalSubtotal,
      productDiscountTotal,
      appliedCouponCode,
      couponStatus,
      couponDiscount,
      totalAfterDiscount,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyCoupon,
      removeCoupon,
      refreshFromStorage,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
