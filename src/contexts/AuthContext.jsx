import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState(null);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        loadUserProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        loadUserProfile(session.user.id);
      } else {
        setUser(null);
        setUserRole(null);
        setUserName(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('role, full_name, approval_status')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error loading user profile:', error);
        // If user_profiles table doesn't exist or user not found, try to get from auth metadata
        const { data: { user } } = await supabase.auth.getUser();
        if (user?.user_metadata?.role) {
          setUserRole(user.user_metadata.role);
        }
        if (user?.user_metadata?.full_name) {
          setUserName(user.user_metadata.full_name);
        }
      } else {
        setUserRole(data?.role || null);
        setUserName(data?.full_name || null);
      }
    } catch (err) {
      console.error('Error in loadUserProfile:', err);
      // Fallback to auth metadata
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.user_metadata?.role) {
        setUserRole(user.user_metadata.role);
      }
      if (user?.user_metadata?.full_name) {
        setUserName(user.user_metadata.full_name);
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data?.user) {
        // Check approval status before allowing login
        const { data: profile, error: profileError } = await supabase
          .from('user_profiles')
          .select('role, approval_status')
          .eq('id', data.user.id)
          .single();

        if (!profileError && profile) {
          // For students, check if they're approved
          if (profile.role === 'student' && profile.approval_status !== 'approved') {
            await supabase.auth.signOut();
            return { 
              success: false, 
              error: 'Your account is pending approval. Please wait for an administrator to approve your account.' 
            };
          }
        }

        await loadUserProfile(data.user.id);
        return { success: true };
      }

      return { success: false, error: 'Login failed' };
    } catch (error) {
      return { success: false, error: error.message || 'An error occurred during login' };
    }
  };

  const signup = async (email, password, fullName, role) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role: role,
          },
        },
      });

      if (error) {
        return { success: false, error: error.message };
      }

      // Create user profile in user_profiles table
      if (data?.user) {
        try {
          // Set approval_status based on role
          // Students need approval, teachers/admins are auto-approved
          const approvalStatus = role === 'student' ? 'pending' : 'approved';
          
          const { error: profileError, data: profileData } = await supabase
            .from('user_profiles')
            .insert([
              {
                id: data.user.id,
                email: email,
                full_name: fullName,
                role: role,
                approval_status: approvalStatus,
                created_at: new Date().toISOString(),
              },
            ])
            .select();

          if (profileError) {
            console.error('❌ Failed to create user profile:', profileError);
            console.error('Error details:', {
              message: profileError.message,
              details: profileError.details,
              hint: profileError.hint,
              code: profileError.code
            });
            // Return error so user knows signup partially failed
            return { 
              success: false, 
              error: `Account created but profile setup failed: ${profileError.message}. Please contact administrator.` 
            };
          } else {
            console.log('✅ User profile created successfully:', profileData);
          }
        } catch (profileErr) {
          console.warn('Error creating user profile:', profileErr);
          // Continue anyway
        }
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'An error occurred during signup' };
    }
  };

  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'An error occurred' };
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setUserRole(null);
      setUserName(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const value = {
    isAuthenticated: !!user,
    loading,
    userRole,
    userName,
    user,
    login,
    signup,
    resetPassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
