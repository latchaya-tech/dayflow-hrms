import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, User, ShieldCheck, Building2, ArrowLeft, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';

const signupSchema = z
  .object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    email: z.string().email('Please enter a valid work email address'),
    employeeId: z.string().min(3, 'Employee ID must be at least 3 characters'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export const SignupPage: React.FC = () => {
  const { signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const roleParam = 'employee';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      employeeId: 'EMP-' + Math.floor(1000 + Math.random() * 9000),
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    const result = await signUp({
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      employeeId: data.employeeId,
      role: roleParam,
    });

    if (result.error) {
      showToast('Registration Failed', result.error, 'error');
    } else {
      showToast('Account Created!', 'Please sign in with your new credentials.', 'success');
      navigate('/login');
    }
  };

  return (
    <AnimatedBackground variant="marble">
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative select-none">
        <div className="w-full max-w-md flex items-center justify-between mb-6 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Landing Page</span>
          </Link>

          <ThemeSwitcher compact />
        </div>

        <div className="w-full max-w-md bg-white/90 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/20 rounded-3xl p-8 space-y-6 shadow-2xl backdrop-blur-2xl relative z-10 text-slate-900 dark:text-white">
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Create Account</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">Register employee account for Dayflow HRMS</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Eleanor Vance"
              {...register('fullName')}
              error={errors.fullName?.message}
            />

            <Input
              label="Work Email"
              type="email"
              placeholder="eleanor@dayflow.com"
              {...register('email')}
              error={errors.email?.message}
            />

            <Input
              label="Employee ID"
              placeholder="EMP-1001"
              {...register('employeeId')}
              error={errors.employeeId?.message}
            />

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

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-white text-slate-900 dark:text-slate-950 border border-slate-300 dark:border-none rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-cyan-400 transition-all"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword?.message && <p className="text-xs font-semibold text-rose-500">{errors.confirmPassword.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:btn-cyan-glow text-white dark:text-slate-950 py-3.5 rounded-xl text-sm font-extrabold tracking-wide uppercase cursor-pointer shadow-lg shadow-blue-600/20 transition-all"
            >
              {isSubmitting ? 'Registering...' : 'Register Account'}
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-600 dark:text-slate-300 font-medium">
            <span>Already have an account? </span>
            <Link to="/login" className="text-blue-600 dark:text-cyan-300 font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </AnimatedBackground>
  );
};
