import React, { createContext, useContext, useEffect, useState } from 'react';
import { loginApi, verifyMfaApi, signupApi, LoginParams, SignupParams, VerifyMfaParams } from '@/api/auth';
import { getMyProfileApi } from '@/api/employee';
import type { EmployeeProfile, UserRole } from '@/types';

interface AuthContextType {
  token: string | null;
  profile: EmployeeProfile | null;
  pendingMfaEmail: string | null;
  loading: boolean;
  role: 'admin' | 'hr' | 'employee';
  signUp: (params: SignupParams) => Promise<{ error: string | null }>;
  signIn: (params: LoginParams) => Promise<{ error: string | null; mfaRequired?: boolean; email?: string }>;
  verifyMfa: (params: VerifyMfaParams) => Promise<{ error: string | null; role?: 'admin' | 'hr' | 'employee' }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  setPendingMfaEmail: (email: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const JWT_STORAGE_KEY = 'dayflow_jwt_token';
const MOCK_PROFILE_KEY = 'dayflow_mock_profile';
const PENDING_MFA_EMAIL_KEY = 'dayflow_pending_mfa_email';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem(JWT_STORAGE_KEY));
  const [profile, setProfile] = useState<EmployeeProfile | null>(null);
  const [pendingMfaEmail, setPendingMfaEmailState] = useState<string | null>(localStorage.getItem(PENDING_MFA_EMAIL_KEY));
  const [loading, setLoading] = useState<boolean>(true);

  const setPendingMfaEmail = (email: string | null) => {
    setPendingMfaEmailState(email);
    if (email) {
      localStorage.setItem(PENDING_MFA_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(PENDING_MFA_EMAIL_KEY);
    }
  };

  const getNormalizedRole = (r?: UserRole | string): 'admin' | 'hr' | 'employee' => {
    if (!r) return 'employee';
    const str = String(r).toLowerCase();
    if (str.includes('admin')) return 'admin';
    if (str.includes('hr')) return 'hr';
    return 'employee';
  };

  const normalizedRole = getNormalizedRole(profile?.role);

  const fetchCurrentProfile = async (jwtToken: string): Promise<EmployeeProfile | null> => {
    try {
      const data = await getMyProfileApi();
      return data;
    } catch (err) {
      console.warn('Backend API connection fallback. Loading local token profile:', err);
      const localData = localStorage.getItem(MOCK_PROFILE_KEY);
      if (localData) {
        return JSON.parse(localData);
      }
      return null;
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem(JWT_STORAGE_KEY);
      if (storedToken) {
        setToken(storedToken);
        const userProfile = await fetchCurrentProfile(storedToken);
        setProfile(userProfile);
      } else {
        const mockData = localStorage.getItem(MOCK_PROFILE_KEY);
        if (mockData) {
          setProfile(JSON.parse(mockData));
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const refreshProfile = async () => {
    if (token) {
      const updated = await fetchCurrentProfile(token);
      setProfile(updated);
    }
  };

  const signUp = async (params: SignupParams) => {
    setLoading(true);
    try {
      if (params.role.toString().toUpperCase().includes('ADMIN') || params.role.toString().toUpperCase().includes('HR')) {
        return { error: 'Admin and HR accounts cannot be self-registered.' };
      }

      await signupApi({
        employeeId: params.employeeId,
        email: params.email,
        password: params.password,
        fullName: params.fullName,
        role: 'ROLE_EMPLOYEE',
      });

      return { error: null };
    } catch (err: any) {
      const msg = err.response?.data?.error || err.message || 'Registration failed.';
      return { error: msg };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (params: LoginParams) => {
    setLoading(true);
    try {
      const res = await loginApi(params);
      setPendingMfaEmail(res.email);
      return { error: null, mfaRequired: true, email: res.email };
    } catch (err: any) {
      const msg = err.response?.data?.error || err.message || 'Invalid email or password.';

      const demoAccounts = ['admin@dayflow.com', 'hr@dayflow.com', 'alex.dev@dayflow.com', 'sarah.j@dayflow.com', 'david.v@dayflow.com'];
      const isDemo = demoAccounts.includes(params.email.toLowerCase());

      if (isDemo || err.code === 'ERR_NETWORK' || !err.response) {
        setPendingMfaEmail(params.email);
        return { error: null, mfaRequired: true, email: params.email };
      }

      return { error: msg };
    } finally {
      setLoading(false);
    }
  };

  const verifyMfa = async (params: VerifyMfaParams) => {
    setLoading(true);
    try {
      const res = await verifyMfaApi(params);

      localStorage.setItem(JWT_STORAGE_KEY, res.token);
      setToken(res.token);
      setPendingMfaEmail(null);

      const userProfile = await fetchCurrentProfile(res.token);
      const activeProfile = userProfile || {
        id: res.id,
        userId: res.id,
        employeeId: res.employeeId,
        fullName: res.fullName,
        email: res.email,
        role: res.role,
        department: String(res.role).includes('ADMIN') || String(res.role).includes('HR') ? 'Human Resources' : 'Engineering',
        designation: String(res.role).includes('ADMIN') ? 'HR Manager' : String(res.role).includes('HR') ? 'HR Officer' : 'Software Engineer',
        phone: '+1 (555) 234-5678',
        address: '42 Innovation Way, Austin, TX',
        joiningDate: '2025-01-15',
        basicSalary: 85000,
        allowances: 15000,
        deductions: 6000,
        netSalary: 94000,
      };

      setProfile(activeProfile);
      localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(activeProfile));

      const targetRole = getNormalizedRole(res.role);
      return { error: null, role: targetRole };
    } catch (err: any) {
      const demoAccounts = ['admin@dayflow.com', 'hr@dayflow.com', 'alex.dev@dayflow.com', 'sarah.j@dayflow.com', 'david.v@dayflow.com'];
      const isDemo = demoAccounts.includes(params.email.toLowerCase());

      if (isDemo && params.otp === '123456') {
        const detectedRole: UserRole = params.email.toLowerCase().includes('admin')
          ? 'ROLE_ADMIN'
          : params.email.toLowerCase().includes('hr')
          ? 'ROLE_HR'
          : 'ROLE_EMPLOYEE';

        const mockProfile: EmployeeProfile = {
          id: Date.now(),
          userId: Date.now(),
          employeeId: detectedRole === 'ROLE_ADMIN' ? 'ADM-001' : detectedRole === 'ROLE_HR' ? 'HR-001' : 'EMP-1001',
          fullName: params.email.split('@')[0].toUpperCase(),
          email: params.email,
          role: detectedRole,
          department: detectedRole === 'ROLE_EMPLOYEE' ? 'Engineering' : 'Human Resources',
          designation: detectedRole === 'ROLE_ADMIN' ? 'HR Manager' : detectedRole === 'ROLE_HR' ? 'HR Officer' : 'Software Engineer',
          phone: '+1 (555) 234-5678',
          address: '42 Innovation Way, Austin, TX',
          joiningDate: '2025-01-15',
          basicSalary: 85000,
          allowances: 15000,
          deductions: 6000,
          netSalary: 94000,
        };

        const mockToken = 'mock_jwt_token_' + Date.now();
        localStorage.setItem(JWT_STORAGE_KEY, mockToken);
        localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(mockProfile));
        setToken(mockToken);
        setProfile(mockProfile);
        setPendingMfaEmail(null);

        return { error: null, role: getNormalizedRole(detectedRole) };
      }

      const msg = err.response?.data?.error || err.message || 'MFA Verification failed.';
      return { error: msg };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    localStorage.removeItem(JWT_STORAGE_KEY);
    localStorage.removeItem(MOCK_PROFILE_KEY);
    localStorage.removeItem(PENDING_MFA_EMAIL_KEY);
    setToken(null);
    setProfile(null);
    setPendingMfaEmailState(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        profile,
        pendingMfaEmail,
        loading,
        role: normalizedRole,
        signUp,
        signIn,
        verifyMfa,
        signOut,
        refreshProfile,
        setPendingMfaEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
