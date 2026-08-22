import React, { useState } from 'react';
import { Settings, ShieldCheck, Bell, User, Monitor, KeyRound, Smartphone, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BackButton } from '@/components/ui/BackButton';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { useToast } from '@/components/ui/Toast';

export const SettingsPage: React.FC = () => {
  const { profile } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'security' | 'notifications' | 'preferences'>('security');
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(true);

  // Password Change state
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [updatingPass, setUpdatingPass] = useState(false);

  const handleToggleMfa = () => {
    const nextState = !mfaEnabled;
    setMfaEnabled(nextState);
    showToast(
      'MFA Status Updated',
      nextState ? 'Multi-Factor Authentication enabled.' : 'Multi-Factor Authentication disabled.',
      nextState ? 'success' : 'warning'
    );
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      showToast('Validation Error', 'New passwords do not match.', 'error');
      return;
    }
    setUpdatingPass(true);
    setTimeout(() => {
      setUpdatingPass(false);
      showToast('Password Updated', 'Your security password has been changed.', 'success');
      setCurrentPass('');
      setNewPass('');
      setConfirmPass('');
    }, 600);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackButton fallbackPath="/employee/dashboard" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Account & Security Settings</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">Manage security authentication, notifications, and theme preferences</p>
          </div>
        </div>
      </div>

      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2">
        {[
          { id: 'security', label: 'Security & MFA' },
          { id: 'notifications', label: 'Notification Preferences' },
          { id: 'preferences', label: 'Theme & Display' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-2.5 px-4 font-semibold text-xs border-b-2 transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'border-blue-600 dark:border-indigo-500 text-blue-600 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
                  <span>Multi-Factor Authentication (MFA)</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Enforces 6-digit OTP verification upon credentials sign in.
                </p>
              </div>
              <Badge variant={mfaEnabled ? 'success' : 'danger'}>
                {mfaEnabled ? 'Enabled' : 'Disabled'}
              </Badge>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">OTP Security Verification</span>
              <Button
                variant={mfaEnabled ? 'danger' : 'primary'}
                size="sm"
                onClick={handleToggleMfa}
              >
                {mfaEnabled ? 'Disable MFA' : 'Enable MFA'}
              </Button>
            </div>
          </Card>

          {/* Change Password Form */}
          <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <KeyRound className="w-4 h-4 text-amber-500" />
              <span>Change Account Password</span>
            </h3>

            <form onSubmit={handleChangePassword} className="space-y-3.5 max-w-md">
              <Input
                label="Current Password"
                type="password"
                value={currentPass}
                onChange={(e) => setCurrentPass(e.target.value)}
                required
              />
              <Input
                label="New Password"
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                required
              />
              <Button variant="primary" size="sm" type="submit" isLoading={updatingPass}>
                Update Security Password
              </Button>
            </form>
          </Card>
        </div>
      )}

      {activeTab === 'preferences' && (
        <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Monitor className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
            <span>Theme & Visual Identity</span>
          </h3>

          <div className="flex items-center justify-between pt-2">
            <div>
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-200 block">Appearance Mode</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400">Select Light, Dark, or System preference.</span>
            </div>

            <ThemeSwitcher />
          </div>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Bell className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Notification Delivery Channels</span>
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { title: 'Leave Updates', desc: 'Receive alerts when manager approves/rejects time-off' },
              { title: 'Attendance Alerts', desc: 'Daily check-in and checkout shift logging reminders' },
              { title: 'Payroll Notifications', desc: 'Monthly payslip PDF generation notices' },
              { title: 'HR Announcements', desc: 'Company-wide broadcasts and policy changes' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">{item.title}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">{item.desc}</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-blue-600 dark:text-indigo-600 focus:ring-blue-500 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
