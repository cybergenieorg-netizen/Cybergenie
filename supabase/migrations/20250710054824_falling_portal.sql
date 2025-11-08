/*
  # Fix user_sessions RLS policies

  1. Security Updates
    - Update RLS policies for user_sessions table to allow proper session management
    - Allow authenticated users to manage their own sessions
    - Allow anonymous users to create and manage anonymous sessions
    - Ensure proper access control for session data

  2. Policy Changes
    - INSERT: Allow users to insert their own sessions or anonymous sessions
    - SELECT: Allow users to view their own sessions or anonymous sessions
    - UPDATE: Allow users to update their own sessions or anonymous sessions
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can insert sessions" ON user_sessions;
DROP POLICY IF EXISTS "Users can update sessions" ON user_sessions;
DROP POLICY IF EXISTS "Users can view sessions" ON user_sessions;

-- Create new comprehensive policies for user_sessions
CREATE POLICY "Users can insert their sessions or anonymous sessions"
  ON user_sessions
  FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    (auth.role() = 'authenticated' AND user_id IS NULL) OR
    (auth.role() = 'anon' AND user_id IS NULL)
  );

CREATE POLICY "Users can view their sessions or anonymous sessions"
  ON user_sessions
  FOR SELECT
  TO authenticated, anon
  USING (
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    (auth.role() = 'authenticated' AND user_id IS NULL) OR
    (auth.role() = 'anon' AND user_id IS NULL)
  );

CREATE POLICY "Users can update their sessions or anonymous sessions"
  ON user_sessions
  FOR UPDATE
  TO authenticated, anon
  USING (
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    (auth.role() = 'authenticated' AND user_id IS NULL) OR
    (auth.role() = 'anon' AND user_id IS NULL)
  )
  WITH CHECK (
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    (auth.role() = 'authenticated' AND user_id IS NULL) OR
    (auth.role() = 'anon' AND user_id IS NULL)
  );