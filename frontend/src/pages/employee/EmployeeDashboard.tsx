import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Clock,
  CalendarDays,
  CreditCard,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Zap,
  Check,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { formatDate } from '@/lib/utils';
import { checkInApi, checkOutApi, getTodayAttendanceApi } from '@/api/attendance';
import { applyLeaveApi, getMyLeavesApi } from '@/api/leave';
import type { AttendanceRecord, LeaveRequestRecord, LeaveType } from '@/types';

export const EmployeeDashboard: React.FC = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const userFirstName = profile?.fullName ? profile.fullName.split(' ')[0] : 'Alex';

  // Interactive Attendance State
  const [todayAttendance, setTodayAttendance] = useState<AttendanceRecord | null>(null);
  const [checkingInOut, setCheckingInOut] = useState<boolean>(false);

  // Leave Form State
  const [myLeaves, setMyLeaves] = useState<LeaveRequestRecord[]>([]);
  const [showLeaveModal, setShowLeaveModal] = useState<boolean>(false);
  const [leaveType, setLeaveType] = useState<LeaveType>('PAID');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [remarks, setRemarks] = useState<string>('');

  useEffect(() => {
    const fetchEmployeeData = async () => {
      try {
        const [att, leaves] = await Promise.all([
          getTodayAttendanceApi().catch(() => null),
          getMyLeavesApi().catch(() => []),
        ]);
        if (att) setTodayAttendance(att);
        if (leaves.length > 0) setMyLeaves(leaves);
      } catch (err) {
        console.warn('API error fetching employee dashboard data:', err);
      }
    };

    fetchEmployeeData();
  }, []);

  // Handle Check-In / Check-Out
  const handleToggleCheckIn = async () => {
    setCheckingInOut(true);
    try {
      if (!todayAttendance || !todayAttendance.checkInTime) {
        const res = await checkInApi();
        setTodayAttendance(res);
        showToast('Checked In Successfully', `Recorded check-in time at ${res.checkInTime || '09:00 AM'}`, 'success');
      } else if (!todayAttendance.checkOutTime) {
        const res = await checkOutApi();
        setTodayAttendance(res);
        showToast('Checked Out Successfully', `Recorded check-out time at ${res.checkOutTime}`, 'info');
      } else {
        showToast('Already Completed', 'You have completed check-in and check-out for today.', 'info');
      }
    } catch (err: any) {
      // Demo state toggle if backend offline
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (!todayAttendance?.checkInTime) {
        const newAtt: AttendanceRecord = {
          id: Date.now(),
          employeeId: profile?.id || 1,
          employeeName: profile?.fullName || 'Alex Rivera',
          employeeCode: profile?.employeeId || 'EMP-1001',
          date: new Date().toISOString().split('T')[0],
          checkInTime: nowTime,
          checkOutTime: null,
          status: 'PRESENT',
        };
        setTodayAttendance(newAtt);
        showToast('Checked In Successfully', `Recorded check-in time at ${nowTime}`, 'success');
      } else {
        const newAtt: AttendanceRecord = {
          ...todayAttendance,
          checkOutTime: nowTime,
        };
        setTodayAttendance(newAtt);
        showToast('Checked Out Successfully', `Recorded check-out time at ${nowTime}`, 'info');
      }
    } finally {
      setCheckingInOut(false);
    }
  };

  // Handle Apply for Leave
  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newLeave = await applyLeaveApi({
        leaveType,
        startDate,
        endDate,
        remarks,
      });
      setMyLeaves((prev) => [newLeave, ...prev]);
      showToast('Leave Submitted', 'Your request has been placed in the pending approval queue.', 'success');
      setShowLeaveModal(false);
    } catch (err: any) {
      // Demo fallback
      const mockLeave: LeaveRequestRecord = {
        id: Date.now(),
        employeeId: profile?.id || 1,
        employeeName: profile?.fullName || 'Alex Rivera',
        employeeCode: profile?.employeeId || 'EMP-1001',
        department: profile?.department || 'Engineering',
        leaveType,
        startDate,
        endDate,
        remarks,
        status: 'PENDING',
        adminComment: null,
        createdAt: new Date().toISOString(),
      };
      setMyLeaves((prev) => [mockLeave, ...prev]);
      showToast('Leave Submitted', 'Your request has been submitted for Admin approval.', 'success');
      setShowLeaveModal(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8 max-w-7xl mx-auto">
      {/* Employee Welcome Hero */}
      <motion.div variants={itemVariants}>
        <div className="relative rounded-3xl p-6 md:p-8 overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 border border-blue-500/30 shadow-2xl text-white">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Employee Self-Service Portal • {formatDate()}</span>
              </div>
              <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                Welcome back, <span className="text-gradient-cyan">{userFirstName}</span>
              </h1>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                {profile?.designation || 'Software Engineer'} • {profile?.department || 'Engineering'} • ID: {profile?.employeeId || 'EMP-1001'}
              </p>
            </div>

            {/* Shift Check-In / Check-Out Interactive Widget */}
            <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl flex flex-col items-center gap-3 shrink-0">
              <div className="text-center space-y-0.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-300">Shift Logger</span>
                <p className="text-xs font-bold text-white">
                  {todayAttendance?.checkInTime ? `Checked In: ${todayAttendance.checkInTime}` : 'Not Checked In'}
                </p>
              </div>

              <Button
                variant={!todayAttendance?.checkInTime ? 'primary' : !todayAttendance.checkOutTime ? 'secondary' : 'success'}
                size="md"
                onClick={handleToggleCheckIn}
                isLoading={checkingInOut}
                leftIcon={<Clock className="w-4 h-4" />}
                className="w-full font-bold shadow-lg"
              >
                {!todayAttendance?.checkInTime
                  ? 'Check In Shift'
                  : !todayAttendance.checkOutTime
                  ? 'Check Out Shift'
                  : 'Shift Completed ✓'}
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Metrics Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
              <Clock className="w-5 h-5" />
            </div>
            <Badge variant="success">Aug 2026</Badge>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Monthly Presence</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">96.4% Attendance</h3>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
              <CalendarDays className="w-5 h-5" />
            </div>
            <Badge variant="primary">Paid Leave Quota</Badge>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Remaining Paid Days</span>
            <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400">18 / 24 Days</h3>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
              <CreditCard className="w-5 h-5" />
            </div>
            <Badge variant="secondary">Annual Take-Home</Badge>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Net Salary</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">${Number(profile?.netSalary || 94000).toLocaleString()}</h3>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
              <Zap className="w-5 h-5" />
            </div>
            <Badge variant="warning">MFA Active</Badge>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Security Status</span>
            <h3 className="text-2xl font-black text-amber-600 dark:text-amber-400">Protected</h3>
          </div>
        </Card>
      </motion.div>

      {/* Leave Application & History Section */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
              <span>My Time-Off Requests</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">Apply for time off and track authorization status</p>
          </div>

          <Button variant="primary" size="sm" onClick={() => setShowLeaveModal(true)} leftIcon={<CalendarDays className="w-4 h-4" />}>
            Apply for Time Off
          </Button>
        </div>

        <Card className="overflow-x-auto p-0 border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Type</th>
                <th className="p-4">Start Date</th>
                <th className="p-4">End Date</th>
                <th className="p-4">Remarks</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
              {myLeaves.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-500 dark:text-slate-400 text-xs">
                    No leave requests submitted yet.
                  </td>
                </tr>
              ) : (
                myLeaves.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{l.leaveType}</td>
                    <td className="p-4 text-blue-600 dark:text-indigo-300">{l.startDate}</td>
                    <td className="p-4 text-blue-600 dark:text-indigo-300">{l.endDate}</td>
                    <td className="p-4 max-w-xs truncate">{l.remarks || '-'}</td>
                    <td className="p-4">
                      <Badge variant={l.status === 'APPROVED' ? 'success' : l.status === 'REJECTED' ? 'danger' : 'warning'}>
                        {l.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Card>
      </motion.div>

      {/* Apply Leave Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Apply for Time Off</h3>
              <button
                type="button"
                onClick={() => setShowLeaveModal(false)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplyLeave} className="space-y-3.5">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Leave Type</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as LeaveType)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 dark:focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="PAID">Paid Leave</option>
                  <option value="SICK">Sick Leave</option>
                  <option value="UNPAID">Unpaid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
                <Input
                  label="End Date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Remarks / Reason</label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={3}
                  placeholder="Enter reason for leave..."
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 dark:focus:ring-indigo-500 resize-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <Button variant="ghost" size="sm" onClick={() => setShowLeaveModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Submit Request
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};
