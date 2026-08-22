import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Calendar, Sparkles, Database, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { profile, isConfigured } = useAuth();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  // Derive title from pathname
  const getPageTitle = (path: string) => {
    if (path.includes('/dashboard')) return 'Dashboard Overview';
    if (path.includes('/profile')) return 'Employee Profile';
    if (path.includes('/attendance')) return 'Attendance Management';
    if (path.includes('/leave')) return 'Leave Management';
    if (path.includes('/payroll')) return 'Payroll Overview';
    if (path.includes('/employees')) return 'Employee Directory';
    return 'Dayflow HRMS';
  };

  const sampleNotifications = [
    { id: '1', text: 'Welcome to Dayflow HRMS Foundation!', time: 'Just now' },
    { id: '2', text: 'Real Supabase auth session connected.', time: '5m ago' },
  ];

  return (
    <header className="h-16 px-4 md:px-8 bg-slate-900/40 backdrop-blur-xl border-b border-slate-800/60 sticky top-0 z-20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/60"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col">
          <h1 className="text-base md:text-lg font-bold text-white tracking-tight flex items-center gap-2">
            {getPageTitle(location.pathname)}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        {/* Date Display */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/50 border border-slate-700/40 text-xs text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
          <span>{formatDate()}</span>
        </div>

        {/* Database Connection Pill */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Database className="w-3 h-3" />
          <span>{isConfigured ? 'Supabase Live' : 'Demo Mode'}</span>
        </div>

        {/* Notifications Icon & Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-700/50 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Notifications</span>
                <span className="text-[10px] text-indigo-400 font-semibold">2 New</span>
              </div>
              <div className="space-y-2">
                {sampleNotifications.map((n) => (
                  <div key={n.id} className="p-2 rounded-xl bg-slate-800/40 border border-slate-800 text-xs space-y-1">
                    <p className="text-slate-200 font-medium">{n.text}</p>
                    <span className="text-[10px] text-slate-400">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Chip */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white font-bold flex items-center justify-center text-xs shadow-md shadow-indigo-600/20">
            {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="hidden xl:flex flex-col">
            <span className="text-xs font-bold text-white leading-tight">{profile?.full_name}</span>
            <span className="text-[10px] text-indigo-400 font-semibold capitalize">{profile?.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
