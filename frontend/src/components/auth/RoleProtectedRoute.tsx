import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Skeleton } from '@/components/ui/Skeleton';

interface RoleProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ('admin' | 'hr' | 'employee')[];
  allowedRole?: 'admin' | 'hr' | 'employee';
}

export const RoleProtectedRoute: React.FC<RoleProtectedRouteProps> = ({
  children,
  allowedRoles,
  allowedRole,
}) => {
  const { role, loading, token, profile } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center animate-pulse">
          <div className="w-6 h-6 rounded-lg bg-blue-600 animate-spin" />
        </div>
        <Skeleton className="w-48 h-4 mx-auto" />
      </div>
    );
  }

  if (!token && !profile) {
    return <Navigate to="/login" replace />;
  }

  const validRoles = allowedRoles || (allowedRole ? [allowedRole] : ['admin', 'hr', 'employee']);

  // Admin and HR have access to administrative management routes
  const hasAccess = validRoles.includes(role) || (role === 'hr' && validRoles.includes('admin'));

  if (!hasAccess) {
    const fallbackPath = role === 'admin' || role === 'hr' ? '/admin/dashboard' : '/employee/dashboard';
    return <Navigate to={fallbackPath} replace />;
  }

  return <>{children}</>;
};
