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
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose }) => {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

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
    onClose();
    await signOut();
    navigate('/login');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-40 md:hidden"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-slate-900 border-r border-slate-800 z-50 flex flex-col md:hidden select-none"
          >
            {/* Header */}
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg text-white">Dayflow</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Profile */}
            <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 font-bold flex items-center justify-center text-sm">
                {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-sm font-semibold text-white truncate">{profile?.full_name}</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Badge variant={role === 'admin' ? 'admin' : 'employee'} className="text-[10px] py-0 px-1.5 capitalize">
                    {role}
                  </Badge>
                  <span className="text-[10px] text-slate-400 truncate">{profile?.employee_id}</span>
                </div>
              </div>
            </div>

            {/* Nav Links */}
            <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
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
                        'flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all',
                        isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold shadow-md shadow-indigo-600/25'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      )
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </div>
                    {item.badge && !isActive && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>

            {/* Sign Out Button */}
            <div className="p-3 border-t border-slate-800">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-rose-400 hover:bg-rose-500/10 font-semibold text-sm transition-colors border border-rose-500/20"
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
