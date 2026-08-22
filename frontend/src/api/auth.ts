import { api } from './axios';
import { UserRole } from '@/types';

export interface LoginParams {
  email: string;
  password: string;
}

export interface SignupParams {
  employeeId: string;
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: number;
  employeeId: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export interface MfaInitResponse {
  mfaRequired: boolean;
  email: string;
  mfaMode: string;
  message: string;
}

export interface VerifyMfaParams {
  email: string;
  otp: string;
}

export const loginApi = async (params: LoginParams): Promise<MfaInitResponse> => {
  const response = await api.post<MfaInitResponse>('/auth/login', params);
  return response.data;
};

export const verifyMfaApi = async (params: VerifyMfaParams): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/verify-mfa', params);
  return response.data;
};

export const resendMfaApi = async (email: string): Promise<any> => {
  const response = await api.post('/auth/resend-mfa', { email });
  return response.data;
};

export const signupApi = async (params: SignupParams): Promise<any> => {
  const response = await api.post('/auth/signup', params);
  return response.data;
};
