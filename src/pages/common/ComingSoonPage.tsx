import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Clock,
  CalendarDays,
  CreditCard,
  Users,
  CheckSquare,
  Sparkles,
  ArrowLeft,
  Construction,
  Layers,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';

export const ComingSoonPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useAuth();

  const role = profile?.role || 'employee';

  const moduleConfig: Record<string, { title: string; description: string; phase: string; icon: any }> = {
    '/employee/profile': {
      title: 'Employee Profile Management',
      description: 'Personal details, emergency contacts, job documents, skill profiles, and work history.',
      phase: 'Part 2 Development Phase',
      icon: User,
    },
    '/employee/attendance': {
      title: 'Check-in / Check-out & Shift Logs',
      description: 'Real-time daily check-in, geofenced timestamps, break tracking, and monthly attendance calendar.',
      phase: 'Part 2 Development Phase',
      icon: Clock,
    },
    '/employee/leave': {
      title: 'Leave Application & Quota Tracker',
      description: 'Apply for annual, sick, or casual leave, track approval progress, and view remaining quotas.',
      phase: 'Part 2 Development Phase',
      icon: CalendarDays,
    },
    '/employee/payroll': {
      title: 'Salary Slips & Payout Vault',
      description: 'Download monthly salary slips, review tax deductions, allowances, and direct bank details.',
      phase: 'Part 2 Development Phase',
      icon: CreditCard,
    },
    '/admin/employees': {
      title: 'Employee Directory & Onboarding Control',
      description: 'Full workforce roster management, role assignment, department mapping, and account invitations.',
      phase: 'Part 3 Development Phase',
      icon: Users,
    },
    '/admin/attendance': {
      title: 'Admin Attendance & Timesheet Approvals',
      description: 'Organization-wide attendance logs, overtime authorization, shift scheduling, and anomaly reports.',
      phase: 'Part 3 Development Phase',
      icon: Clock,
    },
    '/admin/leave': {
      title: 'Leave Approval Workflow & Policies',
      description: 'Review pending employee leave applications, enforce team leave quotas, and approve requests.',
      phase: 'Part 3 Development Phase',
      icon: CheckSquare,
    },
    '/admin/payroll': {
      title: 'Payroll Control & Salary Processing',
      description: 'Monthly payroll generation, bonus configuration, tax calculations, and automated payouts.',
      phase: 'Part 3 Development Phase',
      icon: CreditCard,
    },
  };

  const currentModule = moduleConfig[location.pathname] || {
    title: 'Module Under Active Development',
    description: 'This feature is part of the upcoming Dayflow HRMS development roadmap.',
    phase: 'Next Development Phase',
    icon: Construction,
  };

  const Icon = currentModule.icon;
  const backPath = role === 'admin' ? '/admin/dashboard' : '/employee/dashboard';

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-6">
      <Card className="border-slate-800 bg-slate-900/60 p-8 md:p-12 text-center space-y-8 relative overflow-hidden">
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Module Icon Circle */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-indigo-500/20 via-indigo-600/20 to-blue-600/20 border border-indigo-500/30 text-indigo-300 flex items-center justify-center shadow-xl shadow-indigo-600/10"
          >
            <Icon className="w-10 h-10" />
          </motion.div>

          <div className="space-y-2 max-w-lg mx-auto">
            <Badge variant="primary" className="px-3 py-1 text-xs">
              <Sparkles className="w-3.5 h-3.5 mr-1 inline" />
              {currentModule.phase}
            </Badge>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {currentModule.title}
            </h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              {currentModule.description}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 max-w-md mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-indigo-400">
              <Layers className="w-4 h-4" />
              <span>Odoo Hackathon Part 1 Architecture Complete</span>
            </div>
            <p className="text-[11px] text-slate-400">
              This module page is cleanly routed with role authorization and ready for full data integration in subsequent hackathon phases.
            </p>
          </div>

          <div className="pt-4">
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate(backPath)}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
