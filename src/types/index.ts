export type UserRole = 'employee' | 'admin';

export interface UserProfile {
  id: string;
  full_name: string;
  employee_id: string;
  email: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface ActivityItem {
  id: string;
  user_name: string;
  action: string;
  timestamp: string;
  type: 'check_in' | 'leave' | 'payroll' | 'profile' | 'system';
  badgeColor?: string;
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: string;
  description?: string;
}
