import React from 'react';
import { CreditCard, DollarSign, ShieldCheck, Download, Award, FileText } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export const PayrollPage: React.FC = () => {
  const { profile } = useAuth();
  const { showToast } = useToast();

  const basic = profile?.basicSalary ? Number(profile.basicSalary) : 85000;
  const allowances = profile?.allowances ? Number(profile.allowances) : 15000;
  const deductions = profile?.deductions ? Number(profile.deductions) : 6000;
  const net = profile?.netSalary ? Number(profile.netSalary) : basic + allowances - deductions;

  const handleDownloadPayslip = () => {
    showToast('Payslip Downloaded', 'August 2026 Salary Slip PDF generated.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Payroll & Salary Breakdown</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">Read-only view of your monthly salary structure and tax deductions</p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleDownloadPayslip}
          leftIcon={<Download className="w-4 h-4" />}
        >
          Download Payslip PDF
        </Button>
      </div>

      {/* Salary Overview Banner */}
      <Card className="p-6 md:p-8 space-y-6 border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/20">
          <div className="space-y-1">
            <span className="text-xs text-blue-200 font-semibold uppercase tracking-wider">
              Net Take-Home Salary
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              ${net.toLocaleString()}{' '}
              <span className="text-xs font-normal text-slate-300">/ per annum</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="admin" className="px-3 py-1 text-xs text-white border-white/30">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 inline" />
              Verified HR Payroll
            </Badge>
          </div>
        </div>

        {/* Breakdown Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-950/60 border border-white/20 space-y-1">
            <span className="text-xs text-slate-300 font-medium">Base Salary</span>
            <span className="text-xl font-bold text-white block">${basic.toLocaleString()}</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-950/60 border border-white/20 space-y-1">
            <span className="text-xs text-slate-300 font-medium">Total Allowances</span>
            <span className="text-xl font-bold text-emerald-300 block">+${allowances.toLocaleString()}</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-950/60 border border-white/20 space-y-1">
            <span className="text-xs text-slate-300 font-medium">Tax & Deductions</span>
            <span className="text-xl font-bold text-rose-300 block">-${deductions.toLocaleString()}</span>
          </div>
        </div>
      </Card>

      {/* Salary Slip Documents Vault */}
      <Card className="border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <FileText className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
          <span>Issued Salary Slips Vault</span>
        </h3>

        <div className="space-y-2">
          {[
            { month: 'August 2026', amount: `$${(net / 12).toFixed(2)}`, date: 'Aug 01, 2026' },
            { month: 'July 2026', amount: `$${(net / 12).toFixed(2)}`, date: 'Jul 01, 2026' },
            { month: 'June 2026', amount: `$${(net / 12).toFixed(2)}`, date: 'Jun 01, 2026' },
          ].map((slip, i) => (
            <div
              key={i}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-indigo-500/10 text-blue-600 dark:text-indigo-400">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">{slip.month} Payslip</span>
                  <span className="text-slate-500 dark:text-slate-400">{slip.date} • Electronic Statement</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-extrabold text-slate-900 dark:text-white">{slip.amount}</span>
                <Button variant="outline" size="sm" onClick={handleDownloadPayslip}>
                  PDF
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
