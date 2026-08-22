import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Clock,
  CalendarDays,
  CreditCard,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Award,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import type { ActivityItem } from '@/types';

export const EmployeeDashboard: React.FC = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const userFirstName = profile?.full_name ? profile.full_name.split(' ')[0] : 'Employee';

  const quickAccessCards = [
    {
      title: 'My Profile',
      description: 'Personal details, emergency contacts, and job documents',
      icon: User,
      href: '/employee/profile',
      color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30',
      badge: 'View Profile',
    },
    {
      title: 'Attendance',
      description: 'Clock in/out history, shift timings, and monthly logs',
      icon: Clock,
      href: '/employee/attendance',
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
      badge: 'Log Hours',
    },
    {
      title: 'Leave Requests',
      description: 'Apply for time off, view approval status and leave balance',
      icon: CalendarDays,
      href: '/employee/leave',
      color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30',
      badge: '18 Days Left',
    },
    {
      title: 'Payroll',
      description: 'Monthly salary slips, tax deductions, and payment details',
      icon: CreditCard,
      href: '/employee/payroll',
      color: 'from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/30',
      badge: 'Payslip Ready',
    },
  ];

  const recentActivities: ActivityItem[] = [
    {
      id: 'act-1',
      user_name: profile?.full_name || 'You',
      action: 'Clocked in successfully at 09:00 AM',
      timestamp: 'Today, 09:00 AM',
      type: 'check_in',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    {
      id: 'act-2',
      user_name: 'HR Department',
      action: 'Approved your 2-day Sick Leave request for next week',
      timestamp: 'Yesterday, 04:30 PM',
      type: 'leave',
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    },
    {
      id: 'act-3',
      user_name: 'Finance Team',
      action: 'August 2026 Salary Slip published to document vault',
      timestamp: 'Aug 20, 2026',
      type: 'payroll',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    },
    {
      id: 'act-4',
      user_name: 'System Security',
      action: 'Password updated and verified via Supabase Auth',
      timestamp: 'Aug 15, 2026',
      type: 'profile',
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 max-w-7xl mx-auto"
    >
      <motion.div variants={itemVariants}>
        <div className="relative rounded-3xl p-6 md:p-8 overflow-hidden bg-gradient-to-r from-indigo-900/80 via-slate-900 to-indigo-950/80 border border-indigo-500/30 shadow-2xl">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
          <div className="absolute top-0 right-1/3 w-48 h-48 rounded-full bg-blue-500/15 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Employee Portal • {formatDate()}</span>
              </div>
              <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                Good day, <span className="text-gradient">{userFirstName}</span> 👋
              </h1>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                "Productivity is never an accident. It is always the result of a commitment to excellence."
              </p>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 backdrop-blur-xl shrink-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium block">Shift Status</span>
                <span className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Checked In (09:00 AM)
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span>Quick Access Modules</span>
          </h2>
          <span className="text-xs text-slate-400 font-normal">Phase 1 Foundation</span>
        </div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickAccessCards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                hoverEffect
                onClick={() => navigate(card.href)}
                className="relative overflow-hidden group border-slate-800/80 bg-slate-900/60"
              >
                <div className="flex flex-col justify-between h-full space-y-4">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${card.color} border shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {card.badge}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                    <span>Access Module</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Card>
            );
          })}
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
          <Card className="border-slate-800 bg-slate-900/60 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Today's Attendance Status</span>
              </h3>
              <Badge variant="success">Active Session</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 font-medium">Punch In</span>
                <span className="text-lg font-bold text-white block">09:00 AM</span>
                <span className="text-[10px] text-emerald-400 font-medium">On Time</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 font-medium">Punch Out</span>
                <span className="text-lg font-bold text-slate-400 block">-- : --</span>
                <span className="text-[10px] text-slate-400 font-medium">Pending Shift End</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 font-medium">Total Duration</span>
                <span className="text-lg font-bold text-indigo-400 block">4h 32m</span>
                <span className="text-[10px] text-indigo-300 font-medium">Standard Shift</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/employee/attendance')}
                leftIcon={<Clock className="w-4 h-4" />}
              >
                Go to Attendance Tracker
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/employee/leave')}
                leftIcon={<CalendarDays className="w-4 h-4" />}
              >
                Apply for Time Off
              </Button>
            </div>
          </Card>

          <Card className="border-slate-800 bg-slate-900/60 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-amber-400" />
              <span>Leave Balance Quota</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center">
                <span className="text-2xl font-extrabold text-indigo-300">12</span>
                <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Annual Leave</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                <span className="text-2xl font-extrabold text-emerald-300">6</span>
                <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Casual Leave</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center col-span-2 sm:col-span-1">
                <span className="text-2xl font-extrabold text-amber-300">5</span>
                <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Sick Leave</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-5">
          <Card className="border-slate-800 bg-slate-900/60 h-full flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-400" />
                  <span>Recent Activity Feed</span>
                </h3>
                <span className="text-[11px] text-slate-400">Database Feed</span>
              </div>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {recentActivities.map((act) => (
                  <div key={act.id} className="relative flex flex-col space-y-1">
                    <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-slate-900" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">{act.user_name}</span>
                      <span className="text-[10px] text-slate-400">{act.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-normal">{act.action}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-center">
              <span className="text-xs text-slate-400">
                Part 1 Foundation Verified • Supabase Auth Active
              </span>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};
