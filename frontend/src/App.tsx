import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/components/ui/Toast';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { RoleProtectedRoute } from '@/components/auth/RoleProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

// Public & Auth Pages
import { LandingPage } from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { MfaPage } from '@/pages/auth/MfaPage';

// Employee Pages
import { EmployeeDashboard } from '@/pages/employee/EmployeeDashboard';
import { ProfilePage } from '@/pages/employee/ProfilePage';
import { AttendancePage } from '@/pages/employee/AttendancePage';
import { LeavePage } from '@/pages/employee/LeavePage';
import { PayrollPage } from '@/pages/employee/PayrollPage';
import { NotificationsPage } from '@/pages/employee/NotificationsPage';
import { SettingsPage } from '@/pages/employee/SettingsPage';

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { EmployeesPage } from '@/pages/admin/EmployeesPage';
import { AdminAttendancePage } from '@/pages/admin/AdminAttendancePage';
import { AdminLeavePage } from '@/pages/admin/AdminLeavePage';
import { AdminPayrollPage } from '@/pages/admin/AdminPayrollPage';
import { AdminAuditReportsPage } from '@/pages/admin/AdminAuditReportsPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Section 4 & 5: Public Landing Page at / */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/mfa" element={<MfaPage />} />

              {/* Section 3: Remove Employee Self-Registration - Redirect signup to login */}
              <Route path="/signup" element={<Navigate to="/login" replace />} />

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
                <Route path="profile" element={<ProfilePage />} />
                <Route path="attendance" element={<AttendancePage />} />
                <Route path="leave" element={<LeavePage />} />
                <Route path="payroll" element={<PayrollPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="settings" element={<SettingsPage />} />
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
                <Route path="employees" element={<EmployeesPage />} />
                <Route path="attendance" element={<AdminAttendancePage />} />
                <Route path="leave" element={<AdminLeavePage />} />
                <Route path="payroll" element={<AdminPayrollPage />} />
                <Route path="reports" element={<AdminAuditReportsPage />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
