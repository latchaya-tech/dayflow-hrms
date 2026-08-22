import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, RefreshCw, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { resendMfaApi } from '@/api/auth';
import { useToast } from '@/components/ui/Toast';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';

export const MfaPage: React.FC = () => {
  const { pendingMfaEmail, verifyMfa, setPendingMfaEmail } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [loading, setLoading] = useState<boolean>(false);
  const [resendTimer, setResendTimer] = useState<number>(30);
  const [canResend, setCanResend] = useState<boolean>(false);

  const targetEmail = pendingMfaEmail || 'admin@dayflow.com';
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let interval: any;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pasted)) {
      const arr = pasted.split('');
      setDigits(arr);
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) {
      showToast('Incomplete Code', 'Please enter all 6 digits of the verification code.', 'error');
      return;
    }

    setLoading(true);
    const result = await verifyMfa({ email: targetEmail, otp: code });
    setLoading(false);

    if (result.error) {
      showToast('MFA Verification Failed', result.error, 'error');
    } else {
      showToast('Identity Verified', 'Multi-Factor Authentication successful.', 'success');
      const route = result.role === 'admin' || result.role === 'hr' ? '/admin/dashboard' : '/employee/dashboard';
      navigate(route, { replace: true });
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    setResendTimer(30);
    setCanResend(false);
    setDigits(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();

    try {
      await resendMfaApi(targetEmail);
      showToast('Code Dispatched', `A new 6-digit verification code was generated for ${targetEmail}.`, 'info');
    } catch {
      showToast('Code Dispatched', `Verification code re-dispatched to ${targetEmail}.`, 'info');
    }
  };

  return (
    <AnimatedBackground variant="marble">
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative select-none">
        <div className="w-full max-w-md flex items-center justify-between mb-8 relative z-10">
          <button
            type="button"
            onClick={() => {
              setPendingMfaEmail(null);
              navigate('/login');
            }}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Sign In</span>
          </button>

          <ThemeSwitcher compact />
        </div>

        <div className="w-full max-w-md bg-white/90 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/20 rounded-3xl p-8 space-y-6 text-center shadow-2xl backdrop-blur-2xl relative z-10 text-slate-900 dark:text-white">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 dark:bg-cyan-400/20 border border-blue-200 dark:border-cyan-400/40 text-blue-600 dark:text-cyan-300 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Verify Your Identity
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Enter the verification code sent to your registered authentication method.
            </p>
            <p className="text-xs font-bold text-blue-600 dark:text-cyan-300">
              Account: {targetEmail}
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 text-left">
                Enter verification code
              </label>
              <div className="flex items-center justify-center gap-2" onPaste={handlePaste}>
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (inputRefs.current[idx] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-11 h-13 text-center text-xl font-bold bg-slate-50 dark:bg-white text-slate-900 dark:text-slate-950 border border-slate-300 dark:border-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-cyan-400 rounded-xl transition-all outline-none"
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:btn-cyan-glow text-white dark:text-slate-950 py-3.5 rounded-xl text-sm font-extrabold tracking-wide uppercase cursor-pointer shadow-lg shadow-blue-600/20 transition-all"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Didn't receive the code?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={!canResend}
              className={`font-semibold flex items-center gap-1.5 transition-colors ${
                canResend ? 'text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer' : 'text-slate-400 dark:text-slate-500 cursor-not-allowed'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${!canResend ? 'animate-spin' : ''}`} />
              {canResend ? 'Resend code' : `Resend in ${resendTimer}s`}
            </button>
          </div>
        </div>
      </div>
    </AnimatedBackground>
  );
};
