import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase, Profile } from '../lib/supabase';

type AuthResult = { error?: string; user?: User; needsConfirmation?: boolean };

interface AuthContextValue {
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string, fullName: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const hydrateFromUser = (u: User): Profile => ({
  id: u.id,
  email: u.email || '',
  full_name: (u.user_metadata?.full_name as string) || '',
  created_at: u.created_at || new Date().toISOString(),
  last_sign_in_at: u.last_sign_in_at || null,
});

const enrich = async (userId: string, setProfile: (p: Profile) => void, setIsAdmin: (b: boolean) => void) => {
  try {
    const [pRes, aRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
      supabase.from('admin_users').select('id').eq('id', userId).maybeSingle(),
    ]);
    if (pRes.data) setProfile(pRes.data as Profile);
    setIsAdmin(!!aRes.data);
  } catch (err) {
    console.error('Profile enrichment failed:', err);
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        setProfile(hydrateFromUser(session.user));
        enrich(session.user.id, setProfile, setIsAdmin);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return { error: error?.message || "Couldn't sign in." };

    setUser(data.user);
    setProfile(hydrateFromUser(data.user));

    enrich(data.user.id, setProfile, setIsAdmin).then(() => {
      supabase
        .from('profiles')
        .update({ last_sign_in_at: new Date().toISOString() })
        .eq('id', data.user.id)
        .then(() => {});
    });

    return { user: data.user };
  };

  const signUp = async (email: string, password: string, fullName: string): Promise<AuthResult> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) return { error: error.message };

    if (data.session && data.user) {
      setUser(data.user);
      setProfile(hydrateFromUser(data.user));
      enrich(data.user.id, setProfile, setIsAdmin);
      return { user: data.user };
    }
    return { needsConfirmation: true };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, profile, isAdmin, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
