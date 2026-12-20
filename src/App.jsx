import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ToastProvider } from './context/ToastContext';
import { StoreProvider } from './context/StoreContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { CampaignProvider } from './context/CampaignContext';
import { CartProvider } from './context/CartContext';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Layout } from './components/layout/Layout';

import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductPage } from './pages/ProductPage';
import { BrandsPage } from './pages/BrandsPage';
import { BrandPage } from './pages/BrandPage';
import { MagazinePage } from './pages/MagazinePage';
import { ArticlePage } from './pages/ArticlePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage } from './pages/AccountPage';
import { WishlistPage } from './pages/WishlistPage';
import { DemoAdminPage } from './pages/DemoAdminPage';
import { InfoPage } from './pages/InfoPage';
import { NotFoundPage } from './pages/NotFoundPage';

const IS_OFFLINE = import.meta.env.VITE_OFFLINE_BUILD === 'true';
const Router = IS_OFFLINE ? HashRouter : BrowserRouter;
const routerProps = IS_OFFLINE ? {} : { basename: import.meta.env.BASE_URL };

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router {...routerProps}>
        <ScrollToTop />
        <ToastProvider>
          <StoreProvider>
            <AuthProvider>
              <WishlistProvider>
                <CampaignProvider>
                  <CartProvider>
                    <Layout>
                      <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/shop" element={<CategoryPage />} />
                        <Route path="/category/:slug" element={<CategoryPage />} />
                        <Route path="/product/:slug" element={<ProductPage />} />
                        <Route path="/brands" element={<BrandsPage />} />
                        <Route path="/brand/:slug" element={<BrandPage />} />
                        <Route path="/magazine" element={<MagazinePage />} />
                        <Route path="/magazine/:slug" element={<ArticlePage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/checkout" element={<CheckoutPage />} />
                        <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                        <Route path="/account" element={<AccountPage />} />
                        <Route path="/wishlist" element={<WishlistPage />} />
                        <Route path="/admin" element={<DemoAdminPage />} />
                        <Route path="/page/:slug" element={<InfoPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                      </Routes>
                    </Layout>
                  </CartProvider>
                </CampaignProvider>
              </WishlistProvider>
            </AuthProvider>
          </StoreProvider>
        </ToastProvider>
      </Router>
    </MotionConfig>
  );
}

export default App;
