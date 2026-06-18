import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/store';
import { Role } from '@/types';

interface ProtectedRouteProps {
  allowedRoles?: Role[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If logged in but not authorized for this route, redirect to their respective dashboard
    switch (user.role) {
      case 'ADMIN': return <Navigate to="/admin" replace />;
      case 'STORE_OWNER': return <Navigate to="/owner" replace />;
      case 'USER': return <Navigate to="/user" replace />;
      default: return <Navigate to="/login" replace />;
    }
  }

  return <Outlet />;
}
