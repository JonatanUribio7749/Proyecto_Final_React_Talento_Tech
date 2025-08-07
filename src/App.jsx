// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import PublicLayout from './components/PublicLayout';
import ClientLayout from './components/ClientLayout';
import AdminLayout  from './components/AdminLayout';

import Home         from './pages/Home';
import LoginPage    from './pages/Login';
import CartPage     from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import ProductDetail from './pages/ProductDetail';  // Vista de cliente

import List         from './pages/List';
import Detail       from './pages/Detail';          // Vista de admin
import Form         from './pages/Form';
import AdminOrders  from './pages/AdminOrders';

import ProtectedRoute from './components/ProtectedRoute';
import NotFound       from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      {/** Rutas públicas (sin navbar) **/}
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/** Rutas de cliente **/}
      <Route element={<ClientLayout />}>
        <Route path="/"        element={<Home />} />
        <Route
          path="cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="orders"
          element={
            <ProtectedRoute>
              <OrderHistory />
            </ProtectedRoute>
          }
        />
        {/* Ruta de detalle de producto para usuarios */}
        <Route path="product/:id" element={<ProductDetail />} />
      </Route>

      {/** Rutas de administrador **/}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requireAdmin>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index                  element={<List />} />
        <Route path="items"           element={<List />} />
        <Route path="items/new"       element={<Form />} />
        <Route path="items/:id"       element={<Detail />} />
        <Route path="items/:id/edit"  element={<Form />} />
        <Route path="orders"          element={<AdminOrders />} />
      </Route>

      {/** Ruta catch-all para 404 **/}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
