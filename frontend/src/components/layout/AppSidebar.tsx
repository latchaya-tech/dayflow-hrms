import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Clock,
  CalendarDays,
  CreditCard,
  Users,
  CheckSquare,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2,
  Bell,
  Settings,
  BarChart3,
  Briefcase,
  Layers,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export const AppSidebar: React.FC = () => {
  const { profile, role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const isAdmin = role === 'admin';
  const isHr = role === 'hr';

  const employeeNav = [
    { title: 'Dashboard', href: '/employee/dashboard', icon: LayoutDashboard },
    { title: 'My Profile', href: '/employee/profile', icon: User },
    { title: 'My Attendance', href: '/employee/attendance', icon: Clock },
    { title: 'My Leave', href: '/employee/leave', icon: CalendarDays },
    { title: 'My Payroll', href: '/employee/payroll', icon: CreditCard },
    { title: 'Notifications', href: '/employee/notifications', icon: Bell },
    { title: 'Settings', href: '/employee/settings', icon: Settings },
  ];

  const hrNav = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Employees', href: '/admin/employees', icon: Users },
    { title: 'Departments', href: '/admin/employees', icon: Layers },
    { title: 'Attendance', href: '/admin/attendance', icon: Clock },
    { title: 'Leave Management', href: '/admin/leave', icon: CheckSquare },
    { title: 'Payroll', href: '/admin/payroll', icon: CreditCard },
    { title: 'Reports / Analytics', href: '/admin/reports', icon: BarChart3 },
    { title: 'Notifications', href: '/employee/notifications', icon: Bell },
    { title: 'Profile & Settings', href: '/employee/profile', icon: Settings },
  ];

  const adminNav = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Employees', href: '/admin/employees', icon: Users },
    { title: 'Departments', href: '/admin/employees', icon: Layers },
    { title: 'Attendance', href: '/admin/attendance', icon: Clock },
    { title: 'Leave Management', href: '/admin/leave', icon: CheckSquare },
    { title: 'Payroll', href: '/admin/payroll', icon: CreditCard },
    { title: 'Reports & Audit', href: '/admin/reports', icon: BarChart3 },
    { title: 'Notifications', href: '/employee/notifications', icon: Bell },
    { title: 'Settings', href: '/employee/settings', icon: Settings },
  ];

  const navItems = isAdmin ? adminNav : isHr ? hrNav : employeeNav;

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col h-screen sticky top-0 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800/80 z-30 transition-all duration-300 select-none',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80">
        <NavLink to={isAdmin || isHr ? '/admin/dashboard' : '/employee/dashboard'} className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                Dayflow
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 dark:text-blue-400">
                Enterprise HRMS
              </span>
            </div>
          )}
        </NavLink>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Badge */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Role Access</span>
          <Badge variant={isAdmin ? 'admin' : isHr ? 'primary' : 'employee'} className="capitalize flex items-center gap-1">
            {isAdmin && <ShieldCheck className="w-3 h-3" />}
            {isHr && <Briefcase className="w-3 h-3" />}
            {role}
          </Badge>
        </div>
      )}

      {/* Navigation Items */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              title={collapsed ? item.title : undefined}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all group',
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/60 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                )
              }
            >
              <Icon
                className={cn(
                  'w-4 h-4 relative z-10 shrink-0 transition-transform group-hover:scale-110',
                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                )}
              />
              {!collapsed && (
                <span className="relative z-10 truncate flex-1">{item.title}</span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* User Profile & Sign Out Footer */}
      <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/50">
        {!collapsed ? (
          <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                {profile?.fullName?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{profile?.fullName}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{profile?.employeeId}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="w-full flex items-center justify-center p-2.5 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
