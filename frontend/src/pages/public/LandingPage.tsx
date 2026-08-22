import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Users,
  Clock,
  CalendarDays,
  CreditCard,
  FileText,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { Footer } from '@/components/layout/Footer';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'employees' | 'attendance' | 'payroll' | 'documents'>('overview');

  const capabilities = [
    {
      icon: Users,
      title: 'Employee Directory & Roster',
      desc: 'Centralized profiles, organizational structure, manager hierarchies, and verified employment records.',
    },
    {
      icon: Clock,
      title: 'Attendance & Shift Logger',
      desc: 'Real-time shift check-in/out, break logging, monthly presence summaries, and regularization workflows.',
    },
    {
      icon: CalendarDays,
      title: 'Leave & Time-Off Suite',
      desc: 'Automated leave balances, time-off application forms, manager approval queues, and team calendars.',
    },
    {
      icon: CreditCard,
      title: 'Payroll & Compensation',
      desc: 'Structured salary breakdowns, tax deductions calculation, annual take-home, and payslip vault access.',
    },
    {
      icon: FileText,
      title: 'Document Vault',
      desc: 'Categorized document management with dependent subcategory filtering and verification status tags.',
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security & MFA',
      desc: 'Strict role-based access control, Multi-Factor Authentication (MFA), and automated audit log tracking.',
    },
  ];

  return (
    <AnimatedBackground variant="violet">
      <div className="min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-purple-600 selection:text-white flex flex-col">
        {/* Floating Rounded Pill Header */}
        <div className="pt-6 px-4 md:px-8 max-w-7xl mx-auto w-full sticky top-0 z-50">
          <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/60 dark:border-slate-800/80 rounded-full px-6 h-16 flex items-center justify-between shadow-lg shadow-purple-500/5 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center text-white font-bold shadow-sm shadow-violet-500/30">
                <LayoutGrid className="w-4 h-4" />
              </div>
              <span className="font-black text-xl tracking-tight text-slate-900 dark:text-white">Dayflow</span>
            </div>

            <div className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <a href="#preview" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Products</a>
              <a href="#capabilities" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Features</a>
              <a href="#workflow" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Workflow</a>
              <a href="#security" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Security</a>
            </div>

            <div className="flex items-center gap-3">
              <ThemeSwitcher compact />
              <button
                onClick={() => navigate('/login')}
                className="text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 px-3 py-1.5 transition-colors cursor-pointer"
              >
                Log In
              </button>
              <button
                onClick={() => navigate('/login')}
                className="btn-violet-glow px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </header>
        </div>

        <div className="flex-1">
          {/* Hero Section */}
          <section className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100/70 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>All-in-one HRMS Solution • Every workday, perfectly aligned.</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Simplify HR & Empower <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600">
                Your Team
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              Effortlessly handle employee directory, attendance tracking, leave workflows, and payroll visibility with our unified HR solution.
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate('/login')}
                className="btn-violet-glow px-8 py-3.5 rounded-full text-sm font-extrabold shadow-xl shadow-purple-500/25 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Get Started Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Horizontal Scrollable Preview Tabs */}
          <section id="preview" className="max-w-6xl mx-auto px-6 pb-20 space-y-6">
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
              {[
                { id: 'overview', label: 'Overview', icon: LayoutGrid },
                { id: 'employees', label: 'Employee List', icon: Users },
                { id: 'attendance', label: 'Attendance', icon: Clock },
                { id: 'payroll', label: 'Payroll', icon: CreditCard },
                { id: 'documents', label: 'Documents', icon: FileText },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                        : 'bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Embedded Interactive Dashboard Mockup */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-600 text-white font-bold flex items-center justify-center text-xs">
                    DF
                  </div>
                  <span className="font-extrabold text-base text-slate-900 dark:text-white">Dashboard Overview</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Search workspace...
                  </div>
                  <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 font-bold flex items-center justify-center text-xs border border-purple-200 dark:border-purple-800">
                    EV
                  </div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white hidden md:inline">Eleanor Vance (Admin)</span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Good Morning, Eleanor</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Here is what's happening across your HR workforce today.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Employees</span>
                  <div className="flex items-baseline justify-between">
                    <h4 className="text-2xl font-black text-slate-900 dark:text-white">148</h4>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">↑ 12% last month</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Applicants</span>
                  <div className="flex items-baseline justify-between">
                    <h4 className="text-2xl font-black text-purple-600 dark:text-purple-400">32</h4>
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400">↑ 20% last month</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Expense</span>
                  <div className="flex items-baseline justify-between">
                    <h4 className="text-2xl font-black text-slate-900 dark:text-white">$12,500</h4>
                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400">↓ 5% last month</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Payrolls</span>
                  <div className="flex items-baseline justify-between">
                    <h4 className="text-2xl font-black text-slate-900 dark:text-white">$42,500</h4>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">↑ 15% last month</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Capabilities Grid */}
          <section id="capabilities" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800 space-y-12">
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Comprehensive HR Capabilities
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Everything your HR administrators and employees need for smooth daily operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-3 shadow-xs hover:border-purple-500/50 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{c.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <Footer />
      </div>
    </AnimatedBackground>
  );
};
