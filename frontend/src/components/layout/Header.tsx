import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Calendar, Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { formatDate } from '@/lib/utils';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { profile } = useAuth();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const getPageTitle = (path: string) => {
    if (path.includes('/dashboard')) return 'Dashboard Overview';
    if (path.includes('/profile')) return 'Employee Profile';
    if (path.includes('/attendance')) return 'Attendance Management';
    if (path.includes('/leave')) return 'Leave & Time-Off Management';
    if (path.includes('/payroll')) return 'Payroll & Salary Structure';
    if (path.includes('/employees')) return 'Employee Directory';
    if (path.includes('/notifications')) return 'Notifications & Announcements';
    if (path.includes('/settings')) return 'Account & Security Settings';
    if (path.includes('/reports')) return 'Audit Log & Analytics Reports';
    return 'Dayflow HRMS';
  };

  const sampleNotifications = [
    { id: '1', text: 'August 2026 payroll generated successfully', time: 'Just now' },
    { id: '2', text: 'Leave application #LV-204 approved by HR', time: '5m ago' },
  ];

  const roleLabel = profile?.role?.toString().toLowerCase().includes('admin') ? 'Admin' : 'Employee';

  return (
    <header className="h-16 px-4 md:px-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 sticky top-0 z-20 flex items-center justify-between transition-colors">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-white text-base md:text-lg tracking-tight">
            {getPageTitle(location.pathname)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        {/* Date Display */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>{formatDate()}</span>
        </div>

        {/* Global Theme Switcher */}
        <ThemeSwitcher compact />

        {/* Notifications Icon */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-600" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Notifications</span>
                <Badge variant="primary">2 New</Badge>
              </div>
              <div className="space-y-2">
                {sampleNotifications.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    <p className="text-slate-900 dark:text-slate-200 font-medium">{n.text}</p>
                    <span className="text-[10px] text-slate-400">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Chip */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
            {profile?.fullName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="hidden xl:flex flex-col">
            <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{profile?.fullName}</span>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold capitalize">{roleLabel}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
