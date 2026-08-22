import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { useToast } from '@/components/ui/Toast';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { signIn, isConfigured } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    const result = await signIn({
      email: data.email,
      password: data.password,
    });

    if (result.error) {
      showToast('Authentication Failed', result.error, 'error');
    } else {
      showToast('Welcome back!', 'Successfully signed in to Dayflow.', 'success');
      const targetRole = result.role || 'employee';
      const redirectPath = targetRole === 'admin' ? '/admin/dashboard' : '/employee/dashboard';
      const from = (location.state as any)?.from?.pathname || redirectPath;
      navigate(from, { replace: true });
    }
  };

  // Quick Demo Autofill Helper
  const fillDemoAccount = (role: 'employee' | 'admin') => {
    if (role === 'admin') {
      setValue('email', 'admin@dayflow.com');
      setValue('password', 'AdminPass123!');
    } else {
      setValue('email', 'alex.dev@dayflow.com');
      setValue('password', 'UserPass123!');
    }
    showToast('Demo Credentials Filled', `Selected ${role.toUpperCase()} role credentials`, 'info');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden bg-slate-950">
      <AnimatedBackground />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden glass-panel border border-slate-800/80 shadow-2xl">
        {/* Left Side — Branding & SaaS Highlights */}
        <div className="lg:col-span-6 p-8 md:p-12 bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-slate-950/90 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800/60">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Logo & Tagline */}
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-tight text-white">Dayflow</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Enterprise HRMS
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                Every workday, <br />
                <span className="text-gradient">perfectly aligned.</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Next-generation Human Resource Management Platform. Seamless workforce tracking, real-time analytics, and automated workflows.
              </p>
            </div>
          </div>

          {/* Value Props & Feature Bullets */}
          <div className="my-8 space-y-4 relative z-10">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">Supabase Auth & RLS</h4>
                <p className="text-[11px] text-slate-400">Strict PostgreSQL role security and session encryption.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">Role-Based Portals</h4>
                <p className="text-[11px] text-slate-400">Tailored Employee and Admin dashboards with micro-interactions.</p>
              </div>
            </div>
          </div>

          {/* Quick Demo Switcher Footer */}
          <div className="pt-4 border-t border-slate-800/60 relative z-10 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Quick Login Autofill:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('employee')}
                  className="px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/20 text-[11px] transition-colors"
                >
                  Employee
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('admin')}
                  className="px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/20 text-[11px] transition-colors"
                >
                  Admin / HR
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side — Sign In Form */}
        <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center bg-slate-900/40">
          <div className="max-w-md w-full mx-auto space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">Welcome Back</h3>
              <p className="text-xs text-slate-400 mt-1">Sign in to your Dayflow workspace account</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Work Email"
                type="email"
                placeholder="name@company.com"
                leftIcon={<Mail className="w-4 h-4" />}
                error={errors.email?.message}
                {...register('email')}
              />

              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4" />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                error={errors.password?.message}
                {...register('password')}
              />

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500/40"
                    {...register('rememberMe')}
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(true)}
                  className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                isLoading={isSubmitting}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Sign In to Dayflow
              </Button>
            </form>

            <div className="pt-4 border-t border-slate-800/80 text-center">
              <p className="text-xs text-slate-400">
                Don't have an account?{' '}
                <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Dialog Placeholder */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-sm w-full p-6 glass-panel rounded-2xl border border-slate-800 space-y-4 animate-in zoom-in-95">
            <h3 className="text-base font-bold text-white">Reset Password</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enter your email address to receive password reset instructions via Supabase Auth service.
            </p>
            <Input label="Email" type="email" placeholder="name@company.com" />
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" size="sm" onClick={() => setForgotPasswordOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  showToast('Reset Email Sent', 'Check your inbox for password reset instructions.', 'info');
                  setForgotPasswordOpen(false);
                }}
              >
                Send Request
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
