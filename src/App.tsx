import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ToastProvider } from '@/components/ui/Toast';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { RoleProtectedRoute } from '@/components/auth/RoleProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { SignupPage } from '@/pages/auth/SignupPage';
import { EmployeeDashboard } from '@/pages/employee/EmployeeDashboard';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { ComingSoonPage } from '@/pages/common/ComingSoonPage';

// Root Index Redirect Handler based on auth status
const RootRedirect: React.FC = () => {
  const { user, profile, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = profile?.role || 'employee';
  return <Navigate to={role === 'admin' ? '/admin/dashboard' : '/employee/dashboard'} replace />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/" element={<RootRedirect />} />

            {/* Employee Protected Routes */}
            <Route
              path="/employee"
              element={
                <ProtectedRoute>
                  <RoleProtectedRoute allowedRole="employee">
                    <DashboardLayout />
                  </RoleProtectedRoute>
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<EmployeeDashboard />} />
              <Route path="profile" element={<ComingSoonPage />} />
              <Route path="attendance" element={<ComingSoonPage />} />
              <Route path="leave" element={<ComingSoonPage />} />
              <Route path="payroll" element={<ComingSoonPage />} />
            </Route>

            {/* Admin / HR Protected Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <RoleProtectedRoute allowedRole="admin">
                    <DashboardLayout />
                  </RoleProtectedRoute>
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="employees" element={<ComingSoonPage />} />
              <Route path="attendance" element={<ComingSoonPage />} />
              <Route path="leave" element={<ComingSoonPage />} />
              <Route path="payroll" element={<ComingSoonPage />} />
            </Route>

            {/* Catch-all Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
};

export default App;
