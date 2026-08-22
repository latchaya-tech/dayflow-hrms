import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, User, ShieldCheck, Briefcase } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';

const loginSchema = z.object({
  email: z.string().min(1, 'Email or Employee ID is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { signIn } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'employee' | 'hr' | 'admin'>('employee');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'alex.dev@dayflow.com',
      password: 'UserPass123!',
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
      showToast('Credentials Verified', 'Password verified. Redirecting to MFA verification...', 'info');
      navigate('/mfa');
    }
  };

  const fillDemoAccount = (role: 'employee' | 'hr' | 'admin') => {
    setSelectedRole(role);
    if (role === 'admin') {
      setValue('email', 'admin@dayflow.com');
      setValue('password', 'AdminPass123!');
    } else if (role === 'hr') {
      setValue('email', 'hr@dayflow.com');
      setValue('password', 'HRPass123!');
    } else {
      setValue('email', 'alex.dev@dayflow.com');
      setValue('password', 'UserPass123!');
    }
    showToast('Demo Account Selected', `Loaded ${role.toUpperCase()} test credentials`, 'info');
  };

  return (
    <AnimatedBackground variant="marble">
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative select-none">
        {/* Top Header Navigation */}
        <div className="w-full max-w-md flex items-center justify-between mb-6 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Landing Page</span>
          </Link>

          <ThemeSwitcher compact />
        </div>

        {/* Theme-Adaptive Frosted Glass Card */}
        <div className="w-full max-w-md bg-white/90 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/20 rounded-3xl p-8 space-y-6 shadow-2xl backdrop-blur-2xl relative z-10 text-slate-900 dark:text-white">
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Login</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">Enter your credentials to access your Dayflow account</p>
          </div>

          {/* Quick Demo Role Autofill Tabs */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => fillDemoAccount('employee')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                selectedRole === 'employee'
                  ? 'bg-blue-600 dark:bg-cyan-400 text-white dark:text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <User className="w-3 h-3" />
              <span>Employee</span>
            </button>

            <button
              type="button"
              onClick={() => fillDemoAccount('hr')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                selectedRole === 'hr'
                  ? 'bg-blue-600 dark:bg-cyan-400 text-white dark:text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-3 h-3" />
              <span>HR Lead</span>
            </button>

            <button
              type="button"
              onClick={() => fillDemoAccount('admin')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                selectedRole === 'admin'
                  ? 'bg-blue-600 dark:bg-cyan-400 text-white dark:text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Email / Employee ID</label>
              <input
                type="text"
                placeholder="username@gmail.com or EMP-1001"
                className="w-full bg-slate-50 dark:bg-white text-slate-900 dark:text-slate-950 border border-slate-300 dark:border-none rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-cyan-400 transition-all"
                {...register('email')}
              />
              {errors.email?.message && <p className="text-xs font-semibold text-rose-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Password</label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-white text-slate-900 dark:text-slate-950 border border-slate-300 dark:border-none rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-cyan-400 transition-all pr-10"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-700 dark:hover:text-slate-900"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password?.message && <p className="text-xs font-semibold text-rose-500">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => setForgotPasswordOpen(true)}
                className="text-blue-600 dark:text-cyan-300 hover:underline font-semibold"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:btn-cyan-glow text-white dark:text-slate-950 py-3.5 rounded-xl text-sm font-extrabold tracking-wide uppercase cursor-pointer shadow-lg shadow-blue-600/20 transition-all"
            >
              {isSubmitting ? 'Verifying...' : 'Sign In'}
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-500 dark:text-slate-300 font-medium">
            <span>Mandatory Multi-Factor Authentication applies to all accounts.</span>
          </div>
        </div>

        {/* Forgot Password Modal */}
        {forgotPasswordOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="max-w-sm w-full p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-2xl">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Reset Password</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Enter your registered work email address to receive password reset instructions.
              </p>
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none"
              />
              <div className="flex gap-2 justify-end pt-2">
                <Button variant="ghost" size="sm" onClick={() => setForgotPasswordOpen(false)} className="text-slate-600 dark:text-slate-300">
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    showToast('Reset Request Sent', 'Check your inbox for password reset instructions.', 'info');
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
    </AnimatedBackground>
  );
};
