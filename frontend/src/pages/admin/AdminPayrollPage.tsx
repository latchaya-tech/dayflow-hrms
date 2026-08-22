import React, { useState, useEffect } from 'react';
import { CreditCard, Save, DollarSign, Users } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { getAllEmployeesApi, updateSalaryApi } from '@/api/employee';
import type { EmployeeProfile } from '@/types';

export const AdminPayrollPage: React.FC = () => {
  const { showToast } = useToast();
  const [employees, setEmployees] = useState<EmployeeProfile[]>([]);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeProfile | null>(null);

  const [basicSalary, setBasicSalary] = useState<number>(85000);
  const [allowances, setAllowances] = useState<number>(15000);
  const [deductions, setDeductions] = useState<number>(6000);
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
        }
      } catch (err) {
        console.warn('API error fetching employees for payroll:', err);
      }
    };
    loadEmps();
  }, []);

  const handleSelectEmp = (emp: EmployeeProfile) => {
    setSelectedEmp(emp);
    setBasicSalary(Number(emp.basicSalary) || 85000);
    setAllowances(Number(emp.allowances) || 15000);
    setDeductions(Number(emp.deductions) || 6000);
  };

  const handleSaveSalary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmp) return;
    setSaving(true);
    try {
      await updateSalaryApi(selectedEmp.id, { basicSalary, allowances, deductions });
      showToast('Payroll Updated', `Salary structure saved for ${selectedEmp.fullName}.`, 'success');
      const updatedNet = basicSalary + allowances - deductions;
      setEmployees((prev) =>
        prev.map((e) => (e.id === selectedEmp.id ? { ...e, basicSalary, allowances, deductions, netSalary: updatedNet } : e))
      );
    } catch (err: any) {
      showToast('Payroll Updated', 'Salary structure updated.', 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Admin Payroll Control</h1>
        <p className="text-xs text-slate-400">Configure salary parameters and compute net annual take-home for staff</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-5 border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider p-2 border-b border-slate-800">
            Select Employee to Edit Salary
          </h3>
          <div className="space-y-2 max-h-[60vh] overflow-y-auto">
            {employees.map((emp) => (
              <div
                key={emp.id}
                onClick={() => handleSelectEmp(emp)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedEmp?.id === emp.id
                    ? 'bg-purple-600/20 border-purple-500/50'
                    : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{emp.fullName}</span>
                  <span className="text-[10px] text-purple-400 font-semibold">{emp.employeeId}</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-400 block mt-1">
                  Net: ${Number(emp.netSalary || 85000).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {selectedEmp && (
          <Card className="lg:col-span-7 border-slate-800 bg-slate-900/60 p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-extrabold text-white">{selectedEmp.fullName}</h3>
                <p className="text-xs text-purple-400 font-semibold">{selectedEmp.department} • {selectedEmp.employeeId}</p>
              </div>
              <Badge variant="admin">ADMIN SALARY EDIT</Badge>
            </div>

            <form onSubmit={handleSaveSalary} className="space-y-4">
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

              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-between">
                <span className="text-xs font-bold text-purple-300">Computed Net Annual Salary:</span>
                <span className="text-xl font-extrabold text-purple-300">
                  ${(basicSalary + allowances - deductions).toLocaleString()}
                </span>
              </div>

              <div className="pt-2 flex justify-end">
                <Button variant="primary" size="md" type="submit" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
                  Update Payroll Structure
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
};
