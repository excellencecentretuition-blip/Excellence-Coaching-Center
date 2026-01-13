import { createClient } from '@supabase/supabase-js';

// Same credentials from your auth.js file
const SUPABASE_URL = 'https://lhfcnhlkxaaroszfwojk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxoZmNuaGxreGFhcm9zemZ3b2prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwNDY0MDksImV4cCI6MjA3NTYyMjQwOX0.XdvNl0Gzz8KYoL5O0EllKy2mpKo706TBmZzalvRu4ds';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});

// Connection test function
export const testSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('count')
      .limit(1);
    
    if (error) {
      console.error('Supabase connection error:', error);
      return {
        success: false,
        error: error.message,
        code: error.code,
        details: error
      };
    }
    
    return {
      success: true,
      message: 'Connection successful'
    };
  } catch (err) {
    console.error('Network error:', err);
    return {
      success: false,
      error: err.message || 'Failed to connect to Supabase',
      type: err.name || 'NetworkError',
      details: err
    };
  }
};

// Enhanced error handler
export const handleSupabaseError = (error) => {
  if (!error) return 'Unknown error';
  
  // Network errors
  if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
    return {
      userMessage: 'Unable to connect to the server. Please check your internet connection.',
      technical: 'Network error - Failed to fetch from Supabase API',
      suggestions: [
        'Check your internet connection',
        'Verify Supabase project is active (not paused)',
        'Check if Supabase service is operational',
        'Try refreshing the page'
      ]
    };
  }
  
  // Authentication errors
  if (error.message?.includes('JWT') || error.message?.includes('token')) {
    return {
      userMessage: 'Session expired. Please log in again.',
      technical: error.message,
      suggestions: ['Log out and log back in']
    };
  }
  
  // Database errors
  if (error.code) {
    return {
      userMessage: 'Database error occurred',
      technical: `${error.code}: ${error.message}`,
      suggestions: ['Contact administrator if issue persists']
    };
  }
  
  return {
    userMessage: 'An error occurred',
    technical: error.message || 'Unknown error',
    suggestions: ['Try refreshing the page', 'Contact support if issue persists']
  };
};
