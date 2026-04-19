import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'sonner';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider } from './contexts/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './website/pages/Home.jsx';
import ShopPage from './website/pages/ShopPage.jsx';
import ProductDetailPage from './website/pages/ProductDetailPage.jsx';
import AboutPage from './website/pages/AboutPage.jsx';
import ContactPage from './website/pages/ContactPage.jsx';
import LoginPage from './website/pages/LoginPage.jsx';
import SignupPage from './website/pages/SignupPage.jsx';
import CartPage from './website/pages/CartPage.jsx';
import CheckoutPage from './website/pages/CheckoutPage.jsx';
import CustomerDashboard from './website/pages/CustomerDashboard.jsx';
import OrderDetailPage from './website/pages/OrderDetailPage.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Toaster position="top-right" richColors />

        <Routes>
          {/* ================= WEBSITE ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/cart" element={<CartPage />} />

          <Route path="/checkout" element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <CustomerDashboard />
            </ProtectedRoute>
          } />

          <Route path="/order/:id" element={
            <ProtectedRoute>
              <OrderDetailPage />
            </ProtectedRoute>
          } />

        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;