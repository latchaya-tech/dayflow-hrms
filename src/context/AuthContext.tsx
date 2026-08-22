import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { UserProfile, UserRole } from '@/types';

interface SignUpParams {
  email: string;
  password: string;
  fullName: string;
  employeeId: string;
  role: UserRole;
}

interface SignInParams {
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  isConfigured: boolean;
  signUp: (params: SignUpParams) => Promise<{ error: string | null }>;
  signIn: (params: SignInParams) => Promise<{ error: string | null; role?: UserRole }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_SESSION_KEY = 'dayflow_local_auth_session';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch user profile from Supabase
  const fetchProfile = async (userId: string, email: string, userMeta?: any): Promise<UserProfile | null> => {
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();

        if (!error && data) {
          return data as UserProfile;
        }
      }

      // Fallback profile if Supabase is offline or profile row is being created
      return {
        id: userId,
        full_name: userMeta?.full_name || email.split('@')[0] || 'User',
        employee_id: userMeta?.employee_id || 'EMP-1001',
        email: email,
        role: (userMeta?.role as UserRole) || 'employee',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    } catch (err) {
      console.warn('Error fetching profile from Supabase:', err);
      return {
        id: userId,
        full_name: userMeta?.full_name || 'User',
        employee_id: userMeta?.employee_id || 'EMP-1001',
        email: email,
        role: (userMeta?.role as UserRole) || 'employee',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
  };

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        if (isSupabaseConfigured) {
          const { data: { session: currentSession } } = await supabase.auth.getSession();
          
          if (isMounted && currentSession) {
            setSession(currentSession);
            setUser(currentSession.user);
            const userProfile = await fetchProfile(
              currentSession.user.id,
              currentSession.user.email || '',
              currentSession.user.user_metadata
            );
            setProfile(userProfile);
          }
        } else {
          const localData = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
          if (localData && isMounted) {
            const parsed = JSON.parse(localData);
            setUser(parsed.user);
            setProfile(parsed.profile);
          }
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    initAuth();

    if (isSupabaseConfigured) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
        if (!isMounted) return;

        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
          setSession(currentSession);
          setUser(currentSession?.user || null);
          if (currentSession?.user) {
            const userProfile = await fetchProfile(
              currentSession.user.id,
              currentSession.user.email || '',
              currentSession.user.user_metadata
            );
            setProfile(userProfile);
          }
        } else if (event === 'SIGNED_OUT') {
          setSession(null);
          setUser(null);
          setProfile(null);
        }
        setLoading(false);
      });

      return () => {
        isMounted = false;
        subscription.unsubscribe();
      };
    } else {
      isMounted = false;
    }
  }, []);

  const refreshProfile = async () => {
    if (user) {
      const updated = await fetchProfile(user.id, user.email || '', user.user_metadata);
      setProfile(updated);
    }
  };

  const signUp = async ({ email, password, fullName, employeeId, role }: SignUpParams) => {
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              employee_id: employeeId,
              role: role,
            },
          },
        });

        if (error) {
          return { error: error.message };
        }

        if (data.user) {
          const newProfile: UserProfile = {
            id: data.user.id,
            full_name: fullName,
            employee_id: employeeId,
            email: email,
            role: role,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
          setUser(data.user);
          setProfile(newProfile);

          await supabase.from('profiles').upsert(newProfile);
        }
        return { error: null };
      } else {
        const mockId = `usr_${Date.now()}`;
        const mockUser: any = {
          id: mockId,
          email,
          user_metadata: { full_name: fullName, employee_id: employeeId, role },
        };
        const mockProfile: UserProfile = {
          id: mockId,
          full_name: fullName,
          employee_id: employeeId,
          email,
          role,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        setUser(mockUser);
        setProfile(mockProfile);
        localStorage.setItem(
          LOCAL_STORAGE_SESSION_KEY,
          JSON.stringify({ user: mockUser, profile: mockProfile })
        );
        return { error: null };
      }
    } catch (err: any) {
      return { error: err.message || 'An unexpected error occurred during signup.' };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async ({ email, password }: SignInParams) => {
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          return { error: error.message };
        }

        if (data.user) {
          setUser(data.user);
          setSession(data.session);
          const fetchedProfile = await fetchProfile(
            data.user.id,
            data.user.email || email,
            data.user.user_metadata
          );
          setProfile(fetchedProfile);
          return { error: null, role: fetchedProfile?.role || 'employee' };
        }

        return { error: 'Authentication failed.' };
      } else {
        const localData = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
        let currentProfile: UserProfile;

        if (localData) {
          const parsed = JSON.parse(localData);
          if (parsed.profile && parsed.profile.email === email) {
            currentProfile = parsed.profile;
          } else {
            const detectedRole: UserRole = email.toLowerCase().includes('admin') ? 'admin' : 'employee';
            currentProfile = {
              id: `usr_${Date.now()}`,
              full_name: email.split('@')[0].toUpperCase(),
              employee_id: detectedRole === 'admin' ? 'ADM-001' : 'EMP-1001',
              email,
              role: detectedRole,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            };
          }
        } else {
          const detectedRole: UserRole = email.toLowerCase().includes('admin') ? 'admin' : 'employee';
          currentProfile = {
            id: `usr_${Date.now()}`,
            full_name: email.split('@')[0].toUpperCase(),
            employee_id: detectedRole === 'admin' ? 'ADM-001' : 'EMP-1001',
            email,
            role: detectedRole,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
        }

        const mockUser: any = { id: currentProfile.id, email };
        setUser(mockUser);
        setProfile(currentProfile);
        localStorage.setItem(
          LOCAL_STORAGE_SESSION_KEY,
          JSON.stringify({ user: mockUser, profile: currentProfile })
        );

        return { error: null, role: currentProfile.role };
      }
    } catch (err: any) {
      return { error: err.message || 'Failed to sign in. Check your credentials.' };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.signOut();
      }
      localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
      setUser(null);
      setSession(null);
      setProfile(null);
    } catch (err) {
      console.error('Error signing out:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        isConfigured: isSupabaseConfigured,
        signUp,
        signIn,
        signOut,
        refreshProfile,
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
