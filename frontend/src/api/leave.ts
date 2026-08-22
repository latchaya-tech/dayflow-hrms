import { api } from './axios';
import { LeaveRequestRecord, LeaveType, LeaveStatus } from '@/types';

export const applyLeaveApi = async (data: {
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  remarks: string;
}): Promise<LeaveRequestRecord> => {
  const response = await api.post<LeaveRequestRecord>('/leaves', data);
  return response.data;
};

export const getMyLeavesApi = async (): Promise<LeaveRequestRecord[]> => {
  const response = await api.get<LeaveRequestRecord[]>('/leaves/me');
  return response.data;
};

export const getLeavesByStatusApi = async (status?: LeaveStatus): Promise<LeaveRequestRecord[]> => {
  const response = await api.get<LeaveRequestRecord[]>('/leaves', {
    params: { status },
  });
  return response.data;
};

export const processLeaveDecisionApi = async (
  id: number | string,
  data: { status: LeaveStatus; adminComment?: string }
): Promise<LeaveRequestRecord> => {
  const response = await api.patch<LeaveRequestRecord>(`/leaves/${id}`, data);
  return response.data;
};
