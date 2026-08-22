import { api } from './axios';
import { AttendanceRecord } from '@/types';

export const checkInApi = async (): Promise<AttendanceRecord> => {
  const response = await api.post<AttendanceRecord>('/attendance/checkin');
  return response.data;
};

export const checkOutApi = async (): Promise<AttendanceRecord> => {
  const response = await api.post<AttendanceRecord>('/attendance/checkout');
  return response.data;
};

export const getTodayAttendanceApi = async (): Promise<AttendanceRecord | null> => {
  const response = await api.get<AttendanceRecord | { status: string }>('/attendance/me/today');
  if ('status' in response.data && response.data.status === 'NOT_CHECKED_IN') {
    return null;
  }
  return response.data as AttendanceRecord;
};

export const getMyAttendanceHistoryApi = async (): Promise<AttendanceRecord[]> => {
  const response = await api.get<AttendanceRecord[]>('/attendance/me');
  return response.data;
};

export const getTodayAttendanceAllApi = async (): Promise<AttendanceRecord[]> => {
  const response = await api.get<AttendanceRecord[]>('/attendance/today');
  return response.data;
};

export const getAttendanceByEmployeeApi = async (employeeId?: number | string): Promise<AttendanceRecord[]> => {
  const response = await api.get<AttendanceRecord[]>('/attendance', {
    params: { employeeId },
  });
  return response.data;
};
