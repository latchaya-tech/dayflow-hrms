import React, { useState } from 'react';
import { ShieldCheck, BarChart3, Search, Download, Filter, FileSpreadsheet } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BackButton } from '@/components/ui/BackButton';
import { Pagination } from '@/components/ui/Pagination';
import { useToast } from '@/components/ui/Toast';

export const AdminAuditReportsPage: React.FC = () => {
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'audit' | 'reports'>('audit');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState('ALL');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const sampleAuditLogs = [
    { id: '1', user: 'Eleanor Vance (Admin)', action: 'Created Employee Account (EMP-1004)', module: 'Employee', timestamp: 'Today, 11:15 AM', status: 'SUCCESS' },
    { id: '2', user: 'Eleanor Vance (Admin)', action: 'Approved Leave Request #LV-204', module: 'Leave', timestamp: 'Today, 10:45 AM', status: 'SUCCESS' },
    { id: '3', user: 'Alex Rivera (Employee)', action: 'Logged Shift Check-In (09:02 AM)', module: 'Attendance', timestamp: 'Today, 09:02 AM', status: 'SUCCESS' },
    { id: '4', user: 'System Auto-Seeder', action: 'Generated Monthly Payroll Slips', module: 'Payroll', timestamp: 'Aug 01, 2026', status: 'SUCCESS' },
    { id: '5', user: 'Sarah Jenkins (Employee)', action: 'Uploaded Aadhaar Government ID', module: 'Documents', timestamp: 'Jul 28, 2026', status: 'SUCCESS' },
  ];

  const exportableReportsList = [
    { id: 'rep-1', title: 'Monthly Attendance Summary (Aug 2026)', desc: 'Detailed employee check-in/out logs, late presence counts, and shift regularization data.', module: 'Attendance', format: 'CSV / Excel' },
    { id: 'rep-2', title: 'Annual Leave Quota Utilization', desc: 'Departmental leave distribution, remaining balances, and paid leave encashment records.', module: 'Leave', format: 'CSV / Excel' },
    { id: 'rep-3', title: 'Payroll Deduction & Tax Register', desc: 'Gross salary, basic pay, allowances, tax deductions, and net payouts across departments.', module: 'Payroll', format: 'CSV / Excel' },
    { id: 'rep-4', title: 'Workforce Demographic & Roster Export', desc: 'Active employee master directory, job titles, manager hierarchy, and contact info.', module: 'Employee', format: 'CSV / Excel' },
  ];

  const filteredLogs = sampleAuditLogs.filter((log) => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) || log.action.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMod = filterModule === 'ALL' || log.module === filterModule;
    return matchesSearch && matchesMod;
  });

  const paginatedLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);

  const handleExportReport = (reportName: string) => {
    showToast('Report Exported', `${reportName} downloaded as CSV file.`, 'success');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackButton fallbackPath="/admin/dashboard" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">System Audit & HR Analytics Reports</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">Security audit log activity and downloadable HR compliance reports</p>
          </div>
        </div>
      </div>

      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2">
        {[
          { id: 'audit', label: 'Security & Audit Log' },
          { id: 'reports', label: 'Exportable Reports' },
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

      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="w-full sm:w-72">
              <Input
                placeholder="Search audit log..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Module:</span>
              <select
                value={filterModule}
                onChange={(e) => {
                  setFilterModule(e.target.value);
                  setPage(1);
                }}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                <option value="ALL">All Modules</option>
                <option value="Employee">Employee</option>
                <option value="Leave">Leave</option>
                <option value="Attendance">Attendance</option>
                <option value="Payroll">Payroll</option>
                <option value="Documents">Documents</option>
              </select>
            </div>
          </div>

          <Card className="overflow-x-auto p-0 border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">User</th>
                  <th className="p-4">Action</th>
                  <th className="p-4">Module</th>
                  <th className="p-4">Timestamp</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
                {paginatedLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{log.user}</td>
                    <td className="p-4 text-slate-700 dark:text-slate-200">{log.action}</td>
                    <td className="p-4 font-semibold text-blue-600 dark:text-indigo-400">{log.module}</td>
                    <td className="p-4 text-slate-500 dark:text-slate-400">{log.timestamp}</td>
                    <td className="p-4">
                      <Badge variant="success">{log.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
              <Pagination
                currentPage={page}
                totalItems={filteredLogs.length}
                pageSize={pageSize}
                onPageChange={(pg) => setPage(pg)}
                onPageSizeChange={(sz) => {
                  setPageSize(sz);
                  setPage(1);
                }}
              />
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exportableReportsList.map((rep) => (
            <Card key={rep.id} className="space-y-3 p-5 border border-slate-200 dark:border-slate-800">
              <div className="flex items-start justify-between gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-indigo-950/60 text-blue-600 dark:text-indigo-400 border border-blue-200 dark:border-indigo-800/60">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <Badge variant="primary" className="text-[10px]">{rep.format}</Badge>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{rep.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{rep.desc}</p>
              </div>

              <div className="pt-2 flex justify-end">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleExportReport(rep.title)}
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                >
                  Download CSV
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
