import React from 'react';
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
  X,
  Building2,
  Bell,
  Settings,
  BarChart3,
  Layers,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose }) => {
  const { profile, role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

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
    { title: 'Settings', href: '/employee/settings', icon: Settings },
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
    onClose();
    await signOut();
    navigate('/login');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 md:hidden"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 flex flex-col md:hidden select-none"
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-lg text-slate-900 dark:text-white">Dayflow</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                {profile?.fullName?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-sm font-bold text-slate-900 dark:text-white truncate">{profile?.fullName}</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Badge variant={isAdmin ? 'admin' : isHr ? 'primary' : 'employee'} className="text-[10px] py-0 px-1.5 capitalize">
                    {role}
                  </Badge>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{profile?.employeeId}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all',
                        isActive
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                      )
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </div>
                  </NavLink>
                );
              })}
            </div>

            <div className="p-3 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 font-semibold text-xs transition-colors border border-rose-200 dark:border-rose-900/40 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
