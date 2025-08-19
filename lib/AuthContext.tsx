import type { User } from '@supabase/supabase-js';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from './supabase';

type AuthContextType = {
  user: User | null;
  userType: 'patient' | 'therapist' | null;
  authReady: boolean;
  signOut: () => Promise<void>; 
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<'patient' | 'therapist' | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const loadSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user ?? null;

    if (!user) {
      setUser(null);
      setUserType(null);
      setAuthReady(true);
      return;
    }

    setUser(user);

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('user_type')
      .eq('id', user.id)
      .single();

    if (error || !profile) {
      await supabase.auth.signOut();
      setUser(null);
      setUserType(null);
    } else {
      setUserType(profile.user_type);
    }

    setAuthReady(true);
  };

  useEffect(() => {
    loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;

      if (!user) {
        setUser(null);
        setUserType(null);
        setAuthReady(true);
        return;
      }

      setUser(user);

      supabase
        .from('profiles')
        .select('user_type')
        .eq('id', user.id)
        .single()
        .then(({ data, error }) => {
          if (error || !data) {
            setUser(null);
            setUserType(null);
          } else {
            setUserType(data.user_type);
          }

          setAuthReady(true);
        });
    });

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, userType, authReady, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
