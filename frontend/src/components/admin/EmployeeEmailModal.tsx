import React from 'react';
import { Mail, CheckCircle2, Building2, ExternalLink, X, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface EmployeeEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  employeeData: {
    fullName: string;
    email: string;
    employeeId: string;
    department: string;
    designation: string;
  } | null;
}

export const EmployeeEmailModal: React.FC<EmployeeEmailModalProps> = ({
  isOpen,
  onClose,
  employeeData,
}) => {
  if (!isOpen || !employeeData) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in-95 space-y-0">
        {/* Email Header Bar */}
        <div className="p-4 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Mail className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
            <span>Simulated Automated Email Delivery System</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Email Preview Card Body */}
        <div className="p-6 md:p-8 bg-white dark:bg-slate-900 space-y-6 text-slate-800 dark:text-slate-200 text-xs">
          <div className="pb-4 border-b border-slate-200 dark:border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">To:</span>
              <span className="font-bold text-slate-900 dark:text-white">{employeeData.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">Subject:</span>
              <span className="font-bold text-blue-600 dark:text-indigo-300">
                Welcome to Dayflow — Your Employee Account is Ready
              </span>
            </div>
          </div>

          <div className="space-y-4 leading-relaxed">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-indigo-600 flex items-center justify-center text-white font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">Dayflow HR</span>
            </div>

            <p className="text-sm font-semibold text-slate-900 dark:text-white">Hello {employeeData.fullName},</p>

            <p className="text-slate-600 dark:text-slate-300">
              Welcome to Dayflow! Your employee workspace account has been successfully created by your HR Administrator.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Employee ID:</span>
                <span className="text-blue-600 dark:text-indigo-400 font-bold">{employeeData.employeeId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Department:</span>
                <span className="text-slate-900 dark:text-white font-semibold">{employeeData.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Designation:</span>
                <span className="text-slate-900 dark:text-white font-semibold">{employeeData.designation}</span>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300">
              You can securely access your Dayflow portal to log daily attendance, manage leave requests, and view payslips using the button below:
            </p>

            <div className="py-2 text-center">
              <a
                href="/login"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-opacity"
              >
                <span>Login to Dayflow</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 dark:bg-indigo-500/10 border border-blue-200 dark:border-indigo-500/20 text-[11px] text-blue-700 dark:text-indigo-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Multi-Factor Authentication (MFA) is enabled for your security.</span>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-[11px]">
              Regards,<br />
              <strong className="text-slate-900 dark:text-white">Dayflow HR Operations Team</strong>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <Button variant="primary" size="sm" onClick={onClose}>
            Close Email Preview
          </Button>
        </div>
      </div>
    </div>
  );
};
