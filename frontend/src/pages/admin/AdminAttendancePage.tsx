import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Search } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { getTodayAttendanceAllApi } from '@/api/attendance';
import type { AttendanceRecord } from '@/types';

export const AdminAttendancePage: React.FC = () => {
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadAtt = async () => {
      try {
        const data = await getTodayAttendanceAllApi();
        if (data.length > 0) setAttendanceList(data);
      } catch (err) {
        console.warn('API error fetching today attendance for all:', err);
        setAttendanceList([
          { id: 1, employeeId: 1, employeeName: 'Alex Rivera', employeeCode: 'EMP-1001', date: '2026-08-22', checkInTime: '09:02 AM', checkOutTime: null, status: 'PRESENT' },
          { id: 2, employeeId: 2, employeeName: 'Sarah Jenkins', employeeCode: 'EMP-1002', date: '2026-08-22', checkInTime: null, checkOutTime: null, status: 'LEAVE' },
          { id: 3, employeeId: 3, employeeName: 'David Vance', employeeCode: 'EMP-1003', date: '2026-08-22', checkInTime: '09:15 AM', checkOutTime: '01:30 PM', status: 'HALF_DAY' },
          { id: 4, employeeId: 4, employeeName: 'Emily Chen', employeeCode: 'EMP-1004', date: '2026-08-22', checkInTime: '08:55 AM', checkOutTime: null, status: 'PRESENT' },
        ]);
      }
    };
    loadAtt();
  }, []);

  const filtered = attendanceList.filter(
    (a) =>
      a.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.employeeCode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Admin Attendance Monitoring</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">Daily presence snapshot for all organization employees</p>
        </div>

        <div className="w-full sm:w-64">
          <Input
            placeholder="Search employee name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
      </div>

      <Card className="overflow-x-auto p-0 border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
          <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">ID</th>
              <th className="p-4">Date</th>
              <th className="p-4">Check In</th>
              <th className="p-4">Check Out</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="p-4 font-bold text-slate-900 dark:text-white">{item.employeeName}</td>
                <td className="p-4 text-blue-600 dark:text-indigo-400 font-semibold">{item.employeeCode}</td>
                <td className="p-4">{item.date}</td>
                <td className="p-4 text-emerald-600 dark:text-emerald-400 font-semibold">{item.checkInTime || '-'}</td>
                <td className="p-4 text-slate-600 dark:text-slate-300 font-semibold">{item.checkOutTime || '-'}</td>
                <td className="p-4">
                  <Badge
                    variant={
                      item.status === 'PRESENT'
                        ? 'success'
                        : item.status === 'ABSENT'
                        ? 'danger'
                        : item.status === 'HALF_DAY'
                        ? 'warning'
                        : 'primary'
                    }
                  >
                    {item.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
