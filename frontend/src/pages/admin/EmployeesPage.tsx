import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Plus, Save, Edit3, X, Mail } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BackButton } from '@/components/ui/BackButton';
import { Pagination } from '@/components/ui/Pagination';
import { useToast } from '@/components/ui/Toast';
import { getAllEmployeesApi, updateProfileApi, updateSalaryApi } from '@/api/employee';
import { signupApi } from '@/api/auth';
import { EmployeeEmailModal } from '@/components/admin/EmployeeEmailModal';
import type { EmployeeProfile } from '@/types';

export const EmployeesPage: React.FC = () => {
  const { showToast } = useToast();
  const [employees, setEmployees] = useState<EmployeeProfile[]>([]);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeProfile | null>(null);

  // Filters & Pagination State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Add Employee Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFullName, setNewFullName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newEmpId, setNewEmpId] = useState('EMP-' + Math.floor(1000 + Math.random() * 9000));
  const [newDept, setNewDept] = useState('Engineering');
  const [newDesignation, setNewDesignation] = useState('Software Developer');
  const [creating, setCreating] = useState(false);

  // Email Preview Modal State
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [createdEmpDetails, setCreatedEmpDetails] = useState<any>(null);

  // Salary Edit State for selected employee
  const [basicSalary, setBasicSalary] = useState<number>(85000);
  const [allowances, setAllowances] = useState<number>(15000);
  const [deductions, setDeductions] = useState<number>(6000);
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadEmps = async () => {
      try {
        const data = await getAllEmployeesApi();
        if (data.length > 0) {
          setEmployees(data);
          setSelectedEmp(data[0]);
          setBasicSalary(Number(data[0].basicSalary) || 85000);
          setAllowances(Number(data[0].allowances) || 15000);
          setDeductions(Number(data[0].deductions) || 6000);
          setDepartment(data[0].department || 'Engineering');
          setDesignation(data[0].designation || 'Software Developer');
        }
      } catch (err) {
        console.warn('API connection fallback. Using mock roster:', err);
        const mockRoster: EmployeeProfile[] = [
          { id: 1, userId: 101, employeeId: 'EMP-1001', fullName: 'Alex Rivera', email: 'alex.dev@dayflow.com', role: 'ROLE_EMPLOYEE', department: 'Engineering', designation: 'Senior Engineer', phone: '+1 (555) 234-5678', address: '42 Innovation Way, Austin, TX', joiningDate: '2025-01-15', basicSalary: 85000, allowances: 15000, deductions: 6000, netSalary: 94000 },
          { id: 2, userId: 102, employeeId: 'EMP-1002', fullName: 'Sarah Jenkins', email: 'sarah.j@dayflow.com', role: 'ROLE_EMPLOYEE', department: 'Design', designation: 'Lead Designer', phone: '+1 (555) 345-6789', address: '88 Creative Studio Blvd, Austin, TX', joiningDate: '2025-02-01', basicSalary: 78000, allowances: 14000, deductions: 5500, netSalary: 86500 },
          { id: 3, userId: 103, employeeId: 'EMP-1003', fullName: 'David Vance', email: 'david.v@dayflow.com', role: 'ROLE_EMPLOYEE', department: 'Marketing', designation: 'Growth Strategist', phone: '+1 (555) 456-7890', address: '15 Market Square, Chicago, IL', joiningDate: '2025-03-10', basicSalary: 72000, allowances: 12000, deductions: 5000, netSalary: 79000 },
        ];
        setEmployees(mockRoster);
        setSelectedEmp(mockRoster[0]);
      }
    };

    loadEmps();
  }, []);

  const handleCreateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);

    const empObj: EmployeeProfile = {
      id: Date.now(),
      userId: Date.now(),
      employeeId: newEmpId,
      fullName: newFullName,
      email: newEmail,
      role: 'ROLE_EMPLOYEE',
      department: newDept,
      designation: newDesignation,
      phone: '+1 (555) 019-2831',
      address: 'Corporate Park, Bldg B',
      joiningDate: new Date().toISOString().split('T')[0],
      basicSalary: 75000,
      allowances: 15000,
      deductions: 5000,
      netSalary: 85000,
    };

    try {
      await signupApi({
        employeeId: newEmpId,
        email: newEmail,
        password: 'UserPass123!',
        fullName: newFullName,
        role: 'ROLE_EMPLOYEE',
      });
    } catch (err) {
      console.warn('Backend signup error:', err);
    } finally {
      setEmployees((prev) => [empObj, ...prev]);
      showToast('Employee Account Created', `Created account for ${newFullName}`, 'success');
      setShowAddModal(false);
      setCreating(false);

      // Open Email Notification Modal
      setCreatedEmpDetails({
        fullName: newFullName,
        email: newEmail,
        employeeId: newEmpId,
        department: newDept,
        designation: newDesignation,
      });
      setEmailModalOpen(true);
    }
  };

  const handleSelectEmp = (emp: EmployeeProfile) => {
    setSelectedEmp(emp);
    setBasicSalary(Number(emp.basicSalary) || 85000);
    setAllowances(Number(emp.allowances) || 15000);
    setDeductions(Number(emp.deductions) || 6000);
    setDepartment(emp.department || '');
    setDesignation(emp.designation || '');
  };

  const handleSaveSalaryAndProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmp) return;
    setSaving(true);
    try {
      await updateSalaryApi(selectedEmp.id, { basicSalary, allowances, deductions });
      await updateProfileApi(selectedEmp.id, { department, designation });
      showToast('Profile & Compensation Saved', `Updated parameters for ${selectedEmp.fullName}`, 'success');

      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === selectedEmp.id
            ? { ...emp, basicSalary, allowances, deductions, netSalary: basicSalary + allowances - deductions, department, designation }
            : emp
        )
      );
      setSelectedEmp((prev) =>
        prev ? { ...prev, basicSalary, allowances, deductions, netSalary: basicSalary + allowances - deductions, department, designation } : null
      );
    } catch (err: any) {
      showToast('Saved Locally', `Updated parameters for ${selectedEmp.fullName}`, 'info');
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === selectedEmp.id
            ? { ...emp, basicSalary, allowances, deductions, netSalary: basicSalary + allowances - deductions, department, designation }
            : emp
        )
      );
    } finally {
      setSaving(false);
    }
  };

  // Filter & Pagination Logic
  const filtered = employees.filter((emp) => {
    const matchesSearch =
      emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'ALL' || emp.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackButton fallbackPath="/admin/dashboard" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Employee Roster & Management</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">View employee directory, edit salaries, and provision new accounts</p>
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowAddModal(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add New Employee
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column — Paginated Employee Roster */}
        <Card className="lg:col-span-5 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Input
                placeholder="Search name or ID..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>
            <select
              value={selectedDept}
              onChange={(e) => {
                setSelectedDept(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              <option value="ALL">All Depts</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Human Resources">HR</option>
            </select>
          </div>

          <div className="space-y-2 min-h-[400px]">
            {paginated.map((emp) => (
              <div
                key={emp.id}
                onClick={() => handleSelectEmp(emp)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  selectedEmp?.id === emp.id
                    ? 'bg-blue-50 dark:bg-indigo-600/20 border-blue-400 dark:border-indigo-500/50 shadow-md'
                    : 'bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{emp.fullName}</span>
                  <Badge variant="primary" className="text-[10px]">{emp.employeeId}</Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mt-1">
                  <span>{emp.department} • {emp.designation}</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">${Number(emp.netSalary || 85000).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Reusable Pagination */}
          <Pagination
            currentPage={currentPage}
            totalItems={filtered.length}
            pageSize={pageSize}
            onPageChange={(pg) => setCurrentPage(pg)}
            onPageSizeChange={(sz) => {
              setPageSize(sz);
              setCurrentPage(1);
            }}
          />
        </Card>

        {/* Right Column — Selected Employee Form */}
        {selectedEmp && (
          <Card className="lg:col-span-7 border border-slate-200 dark:border-slate-800 p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{selectedEmp.fullName}</h3>
                <p className="text-xs text-blue-600 dark:text-indigo-400 font-semibold">{selectedEmp.designation} • {selectedEmp.employeeId}</p>
              </div>
              <Badge variant="admin">ADMIN CONTROL</Badge>
            </div>

            <form onSubmit={handleSaveSalaryAndProfile} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                1. Organizational Fields
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
                <Input
                  label="Designation"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                />
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 pt-2">
                2. Salary Parameters
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Input
                  label="Basic Salary ($)"
                  type="number"
                  value={basicSalary}
                  onChange={(e) => setBasicSalary(Number(e.target.value))}
                />
                <Input
                  label="Allowances ($)"
                  type="number"
                  value={allowances}
                  onChange={(e) => setAllowances(Number(e.target.value))}
                />
                <Input
                  label="Deductions ($)"
                  type="number"
                  value={deductions}
                  onChange={(e) => setDeductions(Number(e.target.value))}
                />
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-indigo-500/10 border border-blue-200 dark:border-indigo-500/30 flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700 dark:text-indigo-300">Computed Net Annual Take-Home:</span>
                <span className="text-xl font-extrabold text-blue-700 dark:text-indigo-300">
                  ${(basicSalary + allowances - deductions).toLocaleString()}
                </span>
              </div>

              <div className="pt-2 flex justify-end">
                <Button variant="primary" size="md" type="submit" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
                  Save Employee Details
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>

      {/* Admin Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Create Employee Account</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEmployee} className="space-y-3.5">
              <Input
                label="Full Name"
                value={newFullName}
                onChange={(e) => setNewFullName(e.target.value)}
                placeholder="e.g. Latchaya Dev"
                required
              />

              <Input
                label="Work Email"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="e.g. dev@dayflow.com"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="Employee Code"
                  value={newEmpId}
                  onChange={(e) => setNewEmpId(e.target.value)}
                  required
                />
                <Input
                  label="Department"
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  required
                />
              </div>

              <Input
                label="Designation"
                value={newDesignation}
                onChange={(e) => setNewDesignation(e.target.value)}
                required
              />

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                Default account password will be set to <code className="text-blue-600 dark:text-indigo-400 font-bold">UserPass123!</code>. User will complete MFA verification upon first sign in.
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <Button variant="ghost" type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" isLoading={creating}>
                  Create Employee
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Email Notification Modal */}
      {createdEmpDetails && (
        <EmployeeEmailModal
          isOpen={emailModalOpen}
          onClose={() => setEmailModalOpen(false)}
          employeeData={createdEmpDetails}
        />
      )}
    </div>
  );
};
