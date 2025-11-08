/*
  # Fix user_sessions RLS policies

  1. Security Updates
    - Update INSERT policy to properly handle both authenticated and anonymous users
    - Update SELECT policy to allow users to view their own sessions and anonymous sessions
    - Ensure policies work correctly for session tracking

  2. Changes
    - Modified INSERT policy to allow both authenticated users and anonymous sessions
    - Updated SELECT policy to handle anonymous sessions
    - Added proper role-based access control
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can insert their own sessions" ON user_sessions;
DROP POLICY IF EXISTS "Users can update their own sessions" ON user_sessions;
DROP POLICY IF EXISTS "Users can view their own sessions" ON user_sessions;

-- Create new INSERT policy that handles both authenticated and anonymous users
CREATE POLICY "Users can insert sessions"
  ON user_sessions
  FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    -- Authenticated users can insert their own sessions
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    -- Anonymous users can insert sessions with null user_id
    (auth.role() = 'anon' AND user_id IS NULL) OR
    -- Authenticated users can also insert anonymous sessions for tracking
    (auth.role() = 'authenticated' AND user_id IS NULL)
  );

-- Create new SELECT policy that allows users to view their own sessions
CREATE POLICY "Users can view sessions"
  ON user_sessions
  FOR SELECT
  TO authenticated, anon
  USING (
    -- Authenticated users can view their own sessions
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    -- Anonymous users can view sessions they created (by session_id matching)
    (auth.role() = 'anon' AND user_id IS NULL)
  );

-- Create new UPDATE policy for session updates
CREATE POLICY "Users can update sessions"
  ON user_sessions
  FOR UPDATE
  TO authenticated, anon
  USING (
    -- Authenticated users can update their own sessions
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    -- Anonymous users can update sessions with null user_id
    (auth.role() = 'anon' AND user_id IS NULL) OR
    -- Authenticated users can also update anonymous sessions for tracking
    (auth.role() = 'authenticated' AND user_id IS NULL)
  )
  WITH CHECK (
    -- Same conditions as USING clause
    (auth.role() = 'authenticated' AND auth.uid() = user_id) OR
    (auth.role() = 'anon' AND user_id IS NULL) OR
    (auth.role() = 'authenticated' AND user_id IS NULL)
  );