import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export const AppSidebar: React.FC = () => {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const role = profile?.role || 'employee';

  const employeeNav = [
    { title: 'Dashboard', href: '/employee/dashboard', icon: LayoutDashboard },
    { title: 'Profile', href: '/employee/profile', icon: User, badge: 'Part 2' },
    { title: 'Attendance', href: '/employee/attendance', icon: Clock, badge: 'Part 2' },
    { title: 'Leave Requests', href: '/employee/leave', icon: CalendarDays, badge: 'Part 2' },
    { title: 'Payroll', href: '/employee/payroll', icon: CreditCard, badge: 'Part 2' },
  ];

  const adminNav = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Employees', href: '/admin/employees', icon: Users, badge: 'Part 3' },
    { title: 'Attendance', href: '/admin/attendance', icon: Clock, badge: 'Part 3' },
    { title: 'Leave Approvals', href: '/admin/leave', icon: CheckSquare, badge: 'Part 3' },
    { title: 'Payroll', href: '/admin/payroll', icon: CreditCard, badge: 'Part 3' },
  ];

  const navItems = role === 'admin' ? adminNav : employeeNav;

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col h-screen sticky top-0 bg-slate-900/80 backdrop-blur-2xl border-r border-slate-800/80 z-30 transition-all duration-300 select-none',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/60">
        <NavLink to={role === 'admin' ? '/admin/dashboard' : '/employee/dashboard'} className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col"
            >
              <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1">
                Dayflow
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping inline-block" />
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-indigo-400">
                HRMS Platform
              </span>
            </motion.div>
          )}
        </NavLink>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors border border-slate-700/50"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Badge */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-slate-800/40 bg-slate-900/40 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium">Workspace Role</span>
          <Badge variant={role === 'admin' ? 'admin' : 'employee'} className="capitalize flex items-center gap-1">
            {role === 'admin' && <ShieldCheck className="w-3 h-3" />}
            {role}
          </Badge>
        </div>
      )}

      {/* Navigation Items */}
      <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                )
              }
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600/90 to-blue-600/90 rounded-xl shadow-md shadow-indigo-600/20 border border-indigo-400/30"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  'w-5 h-5 relative z-10 shrink-0 transition-transform group-hover:scale-110',
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'
                )}
              />
              {!collapsed && (
                <span className="relative z-10 truncate flex-1">{item.title}</span>
              )}
              {!collapsed && item.badge && !isActive && (
                <span className="relative z-10 px-1.5 py-0.5 text-[10px] font-semibold rounded-md bg-slate-800 text-slate-400 border border-slate-700/60">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* User Profile & Sign Out Footer */}
      <div className="p-3 border-t border-slate-800/60 bg-slate-950/40">
        {!collapsed ? (
          <div className="flex items-center justify-between gap-3 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-bold flex items-center justify-center shrink-0">
                {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-white truncate">{profile?.full_name}</span>
                <span className="text-[10px] text-slate-400 truncate">{profile?.employee_id}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="w-full flex items-center justify-center p-2.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        )}
      </div>
    </aside>
  );
};
