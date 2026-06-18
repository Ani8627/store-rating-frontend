import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, ThemeProvider, ToastProvider } from '@/store';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

// Public Pages
import { Login } from '@/pages/public/Login';
import { Register } from '@/pages/public/Register';
import { NotFound } from '@/pages/NotFound';

// Admin Pages
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminUsers from '@/pages/admin/Users';
import AdminStores from '@/pages/admin/Stores';

// User Pages
import { UserDashboard } from '@/pages/user/Dashboard';
import { StoreListing } from '@/pages/user/StoreListing';

// Owner Pages
import { OwnerDashboard } from '@/pages/owner/Dashboard';

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>

              {/* Default root redirect based on Auth happens in AuthLayout or ProtectedRoute, 
                  but for raw '/' we just send them to login. AuthLayout handles redirects if logged in. */}
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* Admin Routes */}
              <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                  <Route path="/admin/stores" element={<AdminStores />} />
                </Route>
              </Route>

              {/* User Routes */}
              <Route element={<ProtectedRoute allowedRoles={['USER']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/user" element={<UserDashboard />} />
                  <Route path="/user/stores" element={<StoreListing />} />
                </Route>
              </Route>

              {/* Store Owner Routes */}
              <Route element={<ProtectedRoute allowedRoles={['STORE_OWNER']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/owner" element={<OwnerDashboard />} />
                </Route>
              </Route>

              {/* Catch all 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
