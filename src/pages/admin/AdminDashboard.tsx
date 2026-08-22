import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Clock,
  CheckSquare,
  CreditCard,
  UserCheck,
  CalendarDays,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  AlertTriangle,
  Building2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

export const AdminDashboard: React.FC = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const adminName = profile?.full_name || 'HR Administrator';

  const stats = [
    {
      title: 'Total Employees',
      value: '148',
      change: '+6 this month',
      icon: Users,
      color: 'from-indigo-500/20 to-blue-500/20 text-indigo-400 border-indigo-500/30',
      badge: 'Active Roster',
    },
    {
      title: 'Present Today',
      value: '136',
      change: '92% attendance rate',
      icon: UserCheck,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
      badge: 'On Shift',
    },
    {
      title: 'Pending Leave Requests',
      value: '8',
      change: 'Requires review',
      icon: CheckSquare,
      color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30',
      badge: 'Action Required',
    },
    {
      title: 'Employees On Leave',
      value: '4',
      change: 'Scheduled absence',
      icon: CalendarDays,
      color: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
      badge: 'Approved',
    },
  ];

  const shortcuts = [
    {
      title: 'Employee Directory',
      description: 'Manage staff profiles, roles, departments, and onboarding',
      icon: Users,
      href: '/admin/employees',
      badge: 'Part 3',
    },
    {
      title: 'Attendance Monitoring',
      description: 'Track daily check-ins, overtime hours, and shift anomalies',
      icon: Clock,
      href: '/admin/attendance',
      badge: 'Part 3',
    },
    {
      title: 'Leave Approvals',
      description: 'Review pending leave applications and approve time-off requests',
      icon: CheckSquare,
      href: '/admin/leave',
      badge: 'Part 3',
    },
    {
      title: 'Payroll Control',
      description: 'Process monthly salaries, allowances, tax slips, and payouts',
      icon: CreditCard,
      href: '/admin/payroll',
      badge: 'Part 3',
    },
  ];

  const adminActivities = [
    {
      id: 'adm-1',
      action: 'New Employee Profile created for Sarah Jenkins (EMP-1049)',
      time: '15m ago',
      actor: 'Admin System',
    },
    {
      id: 'adm-2',
      action: 'Leave Request #LR-882 approved for David Vance (Design Team)',
      time: '1h ago',
      actor: adminName,
    },
    {
      id: 'adm-3',
      action: 'Monthly payroll batch generated for August 2026',
      time: '3h ago',
      actor: 'Finance Bot',
    },
    {
      id: 'adm-4',
      action: 'Supabase PostgreSQL RLS policy updated for profiles table',
      time: 'Yesterday',
      actor: 'System Admin',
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
      {/* Admin Hero Banner */}
      <motion.div variants={itemVariants}>
        <div className="relative rounded-3xl p-6 md:p-8 overflow-hidden bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-500/30 shadow-2xl">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
          <div className="absolute top-0 right-1/3 w-48 h-48 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-semibold backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin & HR Control Hub • {formatDate()}</span>
              </div>
              <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                Welcome, <span className="text-gradient-cyan">{adminName}</span>
              </h1>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                Organization overview, attendance management, leave authorization, and full payroll operations.
              </p>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 backdrop-blur-xl shrink-0">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium block">Organization</span>
                <span className="text-sm font-bold text-white flex items-center gap-1.5">
                  Dayflow Global Enterprise
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Animated Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.title} className="border-slate-800 bg-slate-900/60 space-y-4">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.color} border shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                <Badge variant="secondary" className="text-[10px]">
                  {s.badge}
                </Badge>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-medium block">{s.title}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">{s.value}</span>
                  <span className="text-[11px] font-semibold text-emerald-400">{s.change}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </motion.div>

      {/* Management Shortcuts */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Management Shortcuts</span>
          </h2>
          <span className="text-xs text-slate-400 font-normal">Admin Modules</span>
        </div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {shortcuts.map((sc) => {
            const Icon = sc.icon;
            return (
              <Card
                key={sc.title}
                hoverEffect
                onClick={() => navigate(sc.href)}
                className="relative overflow-hidden group border-slate-800 bg-slate-900/60"
              >
                <div className="flex flex-col justify-between h-full space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-2xl bg-slate-800/80 text-purple-400 border border-purple-500/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="admin" className="text-[10px]">
                      {sc.badge}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors">
                      {sc.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {sc.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover:text-purple-300">
                    <span>Manage Module</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Card>
            );
          })}
        </motion.div>
      </div>

      {/* Activity Feed & Quick Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-8">
          <Card className="border-slate-800 bg-slate-900/60 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>Management Activity Feed</span>
              </h3>
              <Badge variant="secondary">Live Feed</Badge>
            </div>

            <div className="space-y-3">
              {adminActivities.map((act) => (
                <div
                  key={act.id}
                  className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-xs text-slate-200 font-medium">{act.action}</p>
                      <span className="text-[10px] text-slate-400 block">By {act.actor}</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0 font-medium">{act.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* System Health / Supabase Security Summary */}
        <motion.div variants={itemVariants} className="lg:col-span-4">
          <Card className="border-slate-800 bg-slate-900/60 space-y-4 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Security & Role Access</span>
              </h3>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-bold text-emerald-300">RLS Enforcement Active</span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  PostgreSQL Row Level Security ensures non-admin users cannot read or update unauthorized profiles.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
                <span className="text-xs font-bold text-indigo-300">Auth Triggers Operational</span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Every signup automatically creates an associated record in the profiles database table.
                </p>
              </div>
            </div>

            <div className="pt-2 text-center">
              <span className="text-[11px] text-slate-400">Dayflow HRMS • Part 1 Foundation</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};
