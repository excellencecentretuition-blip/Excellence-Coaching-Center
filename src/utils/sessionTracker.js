/**
 * Session Tracker - Tracks total time user spends in the system
 */

import { detectDeviceInfo } from './deviceDetector';

const SESSION_START_KEY = 'session_start_time';
const SESSION_TIME_KEY = 'total_session_time';
const LAST_UPDATE_KEY = 'last_session_update';
const SESSION_ID_KEY = 'current_session_id';

/**
 * Initialize or resume session tracking
 */
export const initSessionTracking = async (supabase) => {
  const now = Date.now();
  
  // Check if there's an existing session start
  const sessionStart = localStorage.getItem(SESSION_START_KEY);
  const sessionId = localStorage.getItem(SESSION_ID_KEY);
  
  if (!sessionStart) {
    // New session - start tracking
    localStorage.setItem(SESSION_START_KEY, now.toString());
    localStorage.setItem(LAST_UPDATE_KEY, now.toString());
    
    // Create session in database if supabase is provided
    if (supabase) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const deviceInfo = detectDeviceInfo();
          
          const { data, error } = await supabase
            .from('user_sessions')
            .insert({
              user_id: user.id,
              session_start: new Date().toISOString(),
              is_active: true,
              ...deviceInfo
            })
            .select()
            .single();
          
          if (!error && data) {
            localStorage.setItem(SESSION_ID_KEY, data.id);
          }
        }
      } catch (error) {
        console.warn('Could not create session in database:', error);
      }
    }
  } else {
    // Existing session - update last activity time
    localStorage.setItem(LAST_UPDATE_KEY, now.toString());
    
    // Update session in database to keep it active
    if (supabase && sessionId) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase
            .from('user_sessions')
            .update({ 
              is_active: true,
              updated_at: new Date().toISOString()
            })
            .eq('id', sessionId)
            .eq('user_id', user.id);
        }
      } catch (error) {
        console.warn('Could not update session in database:', error);
      }
    }
  }
  
  // Initialize total time if not exists
  if (!localStorage.getItem(SESSION_TIME_KEY)) {
    localStorage.setItem(SESSION_TIME_KEY, '0');
  }
};

/**
 * Update session time (call periodically while user is active)
 */
export const updateSessionTime = () => {
  const now = Date.now();
  const lastUpdate = parseInt(localStorage.getItem(LAST_UPDATE_KEY) || '0');
  const totalTime = parseInt(localStorage.getItem(SESSION_TIME_KEY) || '0');
  
  if (lastUpdate > 0) {
    const timeSinceLastUpdate = Math.floor((now - lastUpdate) / 1000); // seconds
    const newTotalTime = totalTime + timeSinceLastUpdate;
    localStorage.setItem(SESSION_TIME_KEY, newTotalTime.toString());
  }
  
  localStorage.setItem(LAST_UPDATE_KEY, now.toString());
};

/**
 * Get total session time in seconds
 */
export const getTotalSessionTime = () => {
  const totalTime = parseInt(localStorage.getItem(SESSION_TIME_KEY) || '0');
  
  // Also add any time since last update
  const lastUpdate = parseInt(localStorage.getItem(LAST_UPDATE_KEY) || '0');
  if (lastUpdate > 0) {
    const now = Date.now();
    const timeSinceLastUpdate = Math.floor((now - lastUpdate) / 1000);
    return totalTime + timeSinceLastUpdate;
  }
  
  return totalTime;
};

/**
 * Format time as hours and minutes
 */
export const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0 && minutes > 0) {
    return `${hours}h ${minutes}min`;
  } else if (hours > 0) {
    return `${hours}h`;
  } else if (minutes > 0) {
    return `${minutes}min`;
  } else {
    return '0min';
  }
};

/**
 * Save session time to database (called on logout or page unload)
 */
export const saveSessionTimeToDatabase = async (supabase) => {
  try {
    // 1. Fetch user data (including email)
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Get the full profile data to ensure we have the email
    const { data: profileData, error: profileError } = await supabase
        .from('user_profiles')
        .select('email') // Explicitly select the email
        .eq('id', user.id)
        .single();
    
    // Determine the email to use, prioritizing existing profile data
    // If profile query fails, fall back to user.email from auth
    const userEmail = profileData?.email || user.email;
    
    // Log warning if profile query failed but we have user.email as fallback
    if (profileError && !user.email) {
      console.warn('Could not fetch profile email and user.email is also unavailable:', profileError);
    }

    const totalTime = getTotalSessionTime();
    const sessionId = localStorage.getItem(SESSION_ID_KEY);
    const sessionStart = localStorage.getItem(SESSION_START_KEY);

    // End session in database (this part is fine)
    if (sessionId && supabase) {
      try {
        const sessionStartTime = sessionStart ? new Date(parseInt(sessionStart)) : new Date();
        const sessionEndTime = new Date();
        const duration = Math.floor((sessionEndTime - sessionStartTime) / 1000);

        await supabase
          .from('user_sessions')
          .update({
            session_end: sessionEndTime.toISOString(),
            duration_seconds: duration,
            is_active: false,
            updated_at: sessionEndTime.toISOString()
          })
          .eq('id', sessionId)
          .eq('user_id', user.id);
      } catch (error) {
        console.warn('Could not end session in database:', error);
      }
    }

    // 2. Fix the upsert logic to include the required 'email'
    try {
      const payload = {
        id: user.id,
        total_session_time: totalTime,
        last_session_update: new Date().toISOString()
      };
      
      // *** THE FIX: ONLY ADD EMAIL IF IT'S AVAILABLE ***
      // We must add the email field because the database requires it (NOT-NULL constraint).
      if (userEmail) {
        payload.email = userEmail;
      } else {
        // Log a warning if no email is found, which might explain the original issue if user.email is null
        console.warn('Cannot save session time to profile: User email is not available.');
        return; // Prevent running upsert without required email
      }

      const { error } = await supabase
        .from('user_profiles')
        .upsert(payload, {
          onConflict: 'id'
        });

      if (error) {
        console.warn('Could not save session time to profile:', error);
      }
    } catch (error) {
      console.warn('Error saving session time to profile:', error);
    }
  } catch (error) {
    console.warn('Error saving session time:', error);
  }
};

/**
 * Clear session data (on logout)
 */
export const clearSessionTracking = () => {
  localStorage.removeItem(SESSION_START_KEY);
  localStorage.removeItem(SESSION_TIME_KEY);
  localStorage.removeItem(LAST_UPDATE_KEY);
  localStorage.removeItem(SESSION_ID_KEY);
};

