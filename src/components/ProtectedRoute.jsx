// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { isLogged, isAdmin } = useAuth();

  if (!isLogged) {
    // No autenticado → a login
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    // No es admin → a home de cliente
    return <Navigate to="/" replace />;
  }

  // OK → renderiza el hijo
  return children;
}
