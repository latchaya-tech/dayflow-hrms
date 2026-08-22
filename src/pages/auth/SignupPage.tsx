import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  Building2,
  User,
  BadgeCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { useToast } from '@/components/ui/Toast';
import type { UserRole } from '@/types';

const signupSchema = z
  .object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    employeeId: z.string().min(3, 'Employee ID is required (e.g. EMP-101)'),
    email: z.string().min(1, 'Email is required').email('Invalid work email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    role: z.enum(['employee', 'admin'], {
      required_error: 'Please select a role',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export const SignupPage: React.FC = () => {
  const { signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      employeeId: 'EMP-' + Math.floor(1000 + Math.random() * 9000),
      email: '',
      password: '',
      confirmPassword: '',
      role: 'employee',
    },
  });

  const selectedRole = watch('role');
  const watchedPassword = watch('password') || '';

  const getPasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strengthScore = getPasswordStrength(watchedPassword);

  const onSubmit = async (data: SignupFormValues) => {
    const result = await signUp({
      email: data.email,
      password: data.password,
      fullName: data.fullName,
      employeeId: data.employeeId,
      role: data.role as UserRole,
    });

    if (result.error) {
      showToast('Registration Failed', result.error, 'error');
    } else {
      showToast('Account Created!', 'Welcome to Dayflow HRMS.', 'success');
      const targetPath = data.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard';
      navigate(targetPath, { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden bg-slate-950">
      <AnimatedBackground />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden glass-panel border border-slate-800/80 shadow-2xl">
        <div className="lg:col-span-5 p-8 md:p-12 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-slate-950/90 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800/60">
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-tight text-white">Dayflow</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Account Registration
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white leading-tight">
                Join your organization's <br />
                <span className="text-gradient">smart workforce hub.</span>
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Create a verified employee or HR admin profile with direct Supabase PostgreSQL security and automated role routing.
              </p>
            </div>
          </div>

          <div className="my-6 space-y-3 relative z-10">
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs text-slate-300">Automated Profile Synchronization</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs text-slate-300">Role-Based Route Protection</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs text-slate-300">Encrypted Auth Credentials</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 relative z-10">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
              Sign In
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-slate-900/40 overflow-y-auto max-h-[85vh] lg:max-h-none">
          <div className="max-w-md w-full mx-auto space-y-5">
            <div>
              <h3 className="text-xl font-bold text-white">Create Dayflow Account</h3>
              <p className="text-xs text-slate-400 mt-1">Enter details to generate your employee profile</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Select Role
                </label>
                <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-950 border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setValue('role', 'employee')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'employee'
                        ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Employee</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValue('role', 'admin')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'admin'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin / HR</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  leftIcon={<User className="w-4 h-4" />}
                  error={errors.fullName?.message}
                  {...register('fullName')}
                />

                <Input
                  label="Employee ID"
                  placeholder="EMP-1001"
                  leftIcon={<BadgeCheck className="w-4 h-4" />}
                  error={errors.employeeId?.message}
                  {...register('employeeId')}
                />
              </div>

              <Input
                label="Work Email"
                type="email"
                placeholder="name@company.com"
                leftIcon={<Mail className="w-4 h-4" />}
                error={errors.email?.message}
                {...register('email')}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  leftIcon={<Lock className="w-4 h-4" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                  error={errors.password?.message}
                  {...register('password')}
                />

                <Input
                  label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  leftIcon={<Lock className="w-4 h-4" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="text-slate-400 hover:text-slate-200"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword')}
                />
              </div>

              {watchedPassword && (
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                    <span>Password Strength:</span>
                    <span
                      className={
                        strengthScore === 3
                          ? 'text-emerald-400 font-semibold'
                          : strengthScore === 2
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }
                    >
                      {strengthScore === 3 ? 'Strong' : strengthScore === 2 ? 'Medium' : 'Weak'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden flex gap-1">
                    <div
                      className={`h-full flex-1 transition-colors ${
                        strengthScore >= 1 ? (strengthScore === 1 ? 'bg-rose-500' : strengthScore === 2 ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-transparent'
                      }`}
                    />
                    <div
                      className={`h-full flex-1 transition-colors ${
                        strengthScore >= 2 ? (strengthScore === 2 ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-transparent'
                      }`}
                    />
                    <div
                      className={`h-full flex-1 transition-colors ${
                        strengthScore === 3 ? 'bg-emerald-500' : 'bg-transparent'
                      }`}
                    />
                  </div>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-3"
                isLoading={isSubmitting}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Complete Registration
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
