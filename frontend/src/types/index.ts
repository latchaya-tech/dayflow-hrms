export type UserRole = 'ROLE_EMPLOYEE' | 'ROLE_HR' | 'ROLE_ADMIN' | 'employee' | 'hr' | 'admin';

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'HALF_DAY' | 'LEAVE';

export type LeaveType = 'PAID' | 'SICK' | 'UNPAID';

export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface UserProfile {
  id: number | string;
  employeeId: string;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

export interface EmployeeProfile {
  id: number | string;
  userId: number | string;
  employeeId: string;
  fullName: string;
  email: string;
  role: UserRole;
  department: string;
  designation: string;
  phone: string;
  address: string;
  joiningDate: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
}

export interface AttendanceRecord {
  id: number | string;
  employeeId: number | string;
  employeeName: string;
  employeeCode: string;
  date: string;
  checkInTime: string | null;
  checkOutTime: string | null;
  status: AttendanceStatus;
}

export interface LeaveRequestRecord {
  id: number | string;
  employeeId: number | string;
  employeeName: string;
  employeeCode: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  remarks: string;
  status: LeaveStatus;
  adminComment: string | null;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  user_name: string;
  action: string;
  timestamp: string;
  type: 'check_in' | 'leave' | 'payroll' | 'profile' | 'system';
  badgeColor?: string;
}
