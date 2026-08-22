import React, { useState } from 'react';
import { Bell, CheckCheck, Filter, Search, Calendar, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BackButton } from '@/components/ui/BackButton';
import { Pagination } from '@/components/ui/Pagination';
import { useToast } from '@/components/ui/Toast';

export const NotificationsPage: React.FC = () => {
  const { showToast } = useToast();

  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const [notifications, setNotifications] = useState([
    { id: '1', title: 'August Payroll Dispatched', category: 'Payroll', text: 'Your monthly salary for August 2026 has been credited.', date: 'Today, 09:00 AM', unread: true },
    { id: '2', title: 'Independence Day Holiday Notice', category: 'HR', text: 'Office will remain closed on August 15th for Independence Day celebration.', date: 'Yesterday, 04:30 PM', unread: true },
    { id: '3', title: 'Leave Application Approved', category: 'Leave', text: 'Your Paid Leave request from Aug 27 to Aug 29 has been approved by HR.', date: 'Aug 20, 2026', unread: false },
    { id: '4', title: 'Shift Check-in Reminder', category: 'Attendance', text: 'Please ensure to log your check-out timestamp before 06:00 PM.', date: 'Aug 19, 2026', unread: false },
  ]);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('Notifications Updated', 'All notifications marked as read.', 'success');
  };

  const filtered = notifications.filter((n) => {
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = filterCategory === 'ALL' || n.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackButton fallbackPath="/employee/dashboard" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Notifications & HR Announcements</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">Company broadcasts, leave status updates, and payroll alerts</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleMarkAllRead}
          leftIcon={<CheckCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
        >
          Mark All as Read
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search notifications..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Category:</span>
          <select
            value={filterCategory}
            onChange={(e) => {
              setFilterCategory(e.target.value);
              setPage(1);
            }}
            className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
          >
            <option value="ALL">All Categories</option>
            <option value="Payroll">Payroll</option>
            <option value="HR">HR Announcements</option>
            <option value="Leave">Leave</option>
            <option value="Attendance">Attendance</option>
          </select>
        </div>
      </div>

      {/* Notification List */}
      <Card className="border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        {paginated.length === 0 ? (
          <div className="py-12 text-center text-slate-500 dark:text-slate-400 text-xs font-medium">
            No notifications matching your criteria.
          </div>
        ) : (
          paginated.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all ${
                item.unread
                  ? 'bg-blue-50/70 dark:bg-slate-800/80 border-blue-200 dark:border-slate-700'
                  : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/60'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</span>
                    {item.unread && <Badge variant="primary" className="text-[10px]">New</Badge>}
                    <Badge variant="secondary" className="text-[10px]">{item.category}</Badge>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.text}</p>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block pt-1">{item.date}</span>
                </div>
              </div>
            </div>
          ))
        )}

        <div className="pt-2">
          <Pagination
            currentPage={page}
            totalItems={filtered.length}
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
  );
};
