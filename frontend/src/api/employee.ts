import { api } from './axios';
import { EmployeeProfile } from '@/types';

export const getMyProfileApi = async (): Promise<EmployeeProfile> => {
  const response = await api.get<EmployeeProfile>('/employees/me');
  return response.data;
};

export const getEmployeeByIdApi = async (id: number | string): Promise<EmployeeProfile> => {
  const response = await api.get<EmployeeProfile>(`/employees/${id}`);
  return response.data;
};

export const getAllEmployeesApi = async (): Promise<EmployeeProfile[]> => {
  const response = await api.get<EmployeeProfile[]>('/employees');
  return response.data;
};

export const updateProfileApi = async (
  id: number | string,
  data: { phone?: string; address?: string; fullName?: string; department?: string; designation?: string }
): Promise<EmployeeProfile> => {
  const response = await api.patch<EmployeeProfile>(`/employees/${id}`, data);
  return response.data;
};

export const updateSalaryApi = async (
  id: number | string,
  data: { basicSalary: number; allowances: number; deductions: number }
): Promise<EmployeeProfile> => {
  const response = await api.patch<EmployeeProfile>(`/employees/${id}/salary`, data);
  return response.data;
};
