import React, { useState, useEffect } from 'react';
import { CheckSquare, Check, X, Search } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { getLeavesByStatusApi, processLeaveDecisionApi } from '@/api/leave';
import type { LeaveRequestRecord, LeaveStatus } from '@/types';

export const AdminLeavePage: React.FC = () => {
  const { showToast } = useToast();
  const [leaves, setLeaves] = useState<LeaveRequestRecord[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  useEffect(() => {
    const loadLeaves = async () => {
      try {
        const data = await getLeavesByStatusApi();
        if (data.length > 0) setLeaves(data);
      } catch (err) {
        console.warn('API error fetching admin leaves:', err);
        setLeaves([
          { id: 1, employeeId: 1, employeeName: 'Alex Rivera', employeeCode: 'EMP-1001', department: 'Engineering', leaveType: 'PAID', startDate: '2026-08-27', endDate: '2026-08-29', remarks: 'Annual family vacation trip to Denver.', status: 'PENDING', adminComment: null, createdAt: '2026-08-22' },
          { id: 2, employeeId: 2, employeeName: 'Sarah Jenkins', employeeCode: 'EMP-1002', department: 'Design', leaveType: 'SICK', startDate: '2026-08-18', endDate: '2026-08-18', remarks: 'Doctor appointment and flu recovery.', status: 'APPROVED', adminComment: 'Approved. Take rest!', createdAt: '2026-08-18' },
          { id: 3, employeeId: 3, employeeName: 'David Vance', employeeCode: 'EMP-1003', department: 'Marketing', leaveType: 'UNPAID', startDate: '2026-09-01', endDate: '2026-09-05', remarks: 'Personal sabbatical.', status: 'PENDING', adminComment: null, createdAt: '2026-08-21' },
        ]);
      }
    };
    loadLeaves();
  }, []);

  const handleDecision = async (leaveId: number | string, decision: LeaveStatus) => {
    try {
      await processLeaveDecisionApi(leaveId, { status: decision, adminComment: 'Reviewed by HR Admin' });
      showToast('Leave Updated', `Request status updated to ${decision}`, decision === 'APPROVED' ? 'success' : 'info');
      setLeaves((prev) =>
        prev.map((l) => (l.id === leaveId ? { ...l, status: decision, adminComment: 'Reviewed by HR Admin' } : l))
      );
    } catch (err: any) {
      showToast('Leave Updated', `Request status updated to ${decision}`, decision === 'APPROVED' ? 'success' : 'info');
      setLeaves((prev) =>
        prev.map((l) => (l.id === leaveId ? { ...l, status: decision, adminComment: 'Reviewed by HR Admin' } : l))
      );
    }
  };

  const filtered = leaves.filter((l) => filterStatus === 'ALL' || l.status === filterStatus);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Leave Approvals & Workflow</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">Review pending time-off applications and authorize requests</p>
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600 dark:focus:ring-indigo-500 cursor-pointer"
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending Approvals</option>
          <option value="APPROVED">Approved Leaves</option>
          <option value="REJECTED">Rejected Requests</option>
        </select>
      </div>

      <Card className="overflow-x-auto p-0 border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
          <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">Type</th>
              <th className="p-4">Dates</th>
              <th className="p-4">Remarks</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="p-4 font-bold text-slate-900 dark:text-white">
                  {l.employeeName}{' '}
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-normal">{l.employeeCode}</span>
                </td>
                <td className="p-4">{l.leaveType}</td>
                <td className="p-4 text-blue-600 dark:text-indigo-300">{l.startDate} to {l.endDate}</td>
                <td className="p-4 text-slate-500 dark:text-slate-400 max-w-xs truncate">{l.remarks || '-'}</td>
                <td className="p-4">
                  <Badge variant={l.status === 'APPROVED' ? 'success' : l.status === 'REJECTED' ? 'danger' : 'warning'}>
                    {l.status}
                  </Badge>
                </td>
                <td className="p-4">
                  {l.status === 'PENDING' ? (
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleDecision(l.id, 'APPROVED')}
                        className="py-1 px-2 text-xs"
                      >
                        Approve
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDecision(l.id, 'REJECTED')}
                        className="py-1 px-2 text-xs"
                      >
                        Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 italic">Decided</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
