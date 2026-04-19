import React from 'react';
import { Route, Routes, BrowserRouter as Router, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider } from './contexts/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// ADMIN PAGES
import LoginPage from './admin/pages/LoginPage.jsx';
import AdminPanel from './admin/pages/AdminPanel.jsx';
import AdminProductsPage from './admin/pages/AdminProductsPage.jsx';
import AdminOrdersPage from './admin/pages/AdminOrdersPage.jsx';
import AdminCustomersPage from './admin/pages/AdminCustomersPage.jsx';
import AdminOrderDetail from './admin/pages/AdminOrderDetail.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Toaster position="top-right" richColors />

        <Routes>

          {/* ?? LOGIN */}
          <Route path="/login" element={<LoginPage />} />

          {/* ?? REDIRECT ROOT */}
          <Route path="/" element={<Navigate to="/admin" replace />} />

          {/* ?? ADMIN DASHBOARD */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly>
              <AdminPanel />
            </ProtectedRoute>
          } />

          {/* ?? ADMIN ROUTES */}
          <Route path="/admin/products" element={
            <ProtectedRoute adminOnly>
              <AdminProductsPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/orders" element={
            <ProtectedRoute adminOnly>
              <AdminOrdersPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/customers" element={
            <ProtectedRoute adminOnly>
              <AdminCustomersPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/order/:id" element={
            <ProtectedRoute adminOnly>
              <AdminOrderDetail />
            </ProtectedRoute>
          } />

          {/* ? ANTI ERROR ROUTE */}
          <Route path="*" element={<Navigate to="/admin" replace />} />

        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;