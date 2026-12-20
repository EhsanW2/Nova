import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { STORAGE_KEYS, readStorage, removeStorage, writeStorage } from '../utils/storage';
import { normalizeIranMobile } from '../utils/formatters';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, []));
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const loginDemoUser = useCallback((mobile, fullName = '') => {
    const normalized = normalizeIranMobile(mobile);
    const nextUser = {
      id: `demo-user-${normalized.slice(-4)}`,
      mobile: normalized,
      name: fullName.trim() || 'عضو نوا بیوتی',
      registeredAt: new Date().toISOString(),
      isDemo: true,
    };
    setUser(nextUser);
    writeStorage(STORAGE_KEYS.USER, nextUser);
    return nextUser;
  }, []);

  const updateUserProfile = useCallback((patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.USER, next);
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    removeStorage(STORAGE_KEYS.USER);
  }, []);

  const saveDemoOrder = useCallback((order) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      writeStorage(STORAGE_KEYS.ORDERS, next);
      return next;
    });
  }, []);

  const refreshFromStorage = useCallback(() => {
    setUser(readStorage(STORAGE_KEYS.USER, null));
    setOrders(readStorage(STORAGE_KEYS.ORDERS, []));
  }, []);

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      orders,
      loginDemoUser,
      updateUserProfile,
      logout,
      saveDemoOrder,
      refreshFromStorage,
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
    }),
    [
      user,
      orders,
      loginDemoUser,
      updateUserProfile,
      logout,
      saveDemoOrder,
      refreshFromStorage,
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
