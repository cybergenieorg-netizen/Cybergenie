/*
  # Fix User Sessions RLS Policies

  1. Security Updates
    - Update RLS policies for user_sessions table
    - Allow proper session management for authenticated and anonymous users
    - Fix policy violations and constraint issues

  2. Policy Changes
    - Allow users to manage their own sessions
    - Allow anonymous users to create sessions
    - Proper session cleanup and management
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can insert their sessions or anonymous sessions" ON user_sessions;
DROP POLICY IF EXISTS "Users can update their sessions or anonymous sessions" ON user_sessions;
DROP POLICY IF EXISTS "Users can view their sessions or anonymous sessions" ON user_sessions;

-- Create new comprehensive policies
CREATE POLICY "Allow session creation for all users"
  ON user_sessions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow session updates for owners and anonymous"
  ON user_sessions
  FOR UPDATE
  TO anon, authenticated
  USING (
    (auth.role() = 'authenticated' AND user_id = auth.uid()) OR
    (auth.role() = 'anon' AND user_id IS NULL) OR
    (auth.role() = 'authenticated' AND user_id IS NULL)
  )
  WITH CHECK (
    (auth.role() = 'authenticated' AND user_id = auth.uid()) OR
    (auth.role() = 'anon' AND user_id IS NULL) OR
    (auth.role() = 'authenticated' AND user_id IS NULL)
  );

CREATE POLICY "Allow session viewing for owners and anonymous"
  ON user_sessions
  FOR SELECT
  TO anon, authenticated
  USING (
    (auth.role() = 'authenticated' AND user_id = auth.uid()) OR
    (auth.role() = 'anon' AND user_id IS NULL) OR
    (auth.role() = 'authenticated' AND user_id IS NULL)
  );

-- Add index for better performance
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_id_active 
ON user_sessions(session_id, is_active);

-- Add function to clean up old sessions
CREATE OR REPLACE FUNCTION cleanup_old_sessions()
RETURNS void AS $$
BEGIN
  -- Mark sessions older than 24 hours as inactive
  UPDATE user_sessions 
  SET is_active = false 
  WHERE created_at < NOW() - INTERVAL '24 hours' 
  AND is_active = true;
  
  -- Delete very old sessions (older than 30 days)
  DELETE FROM user_sessions 
  WHERE created_at < NOW() - INTERVAL '30 days';
END;
$$ LANGUAGE plpgsql;