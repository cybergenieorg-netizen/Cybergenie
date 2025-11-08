/*
  # Fix User Sessions Table and Policies

  1. Database Changes
    - Update user_sessions table structure
    - Fix engagement_metrics JSONB column
    - Add proper indexes for performance
    
  2. Security Policies
    - Allow anonymous and authenticated users to manage sessions
    - Proper RLS policies for session management
    - Secure access controls
*/

-- First, ensure the table has the correct structure
DO $$
BEGIN
  -- Add missing columns if they don't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'user_sessions' AND column_name = 'engagement_metrics'
  ) THEN
    ALTER TABLE user_sessions ADD COLUMN engagement_metrics JSONB DEFAULT '{"clicks": 0, "page_views": 0, "time_spent": 0, "interactions": 0, "scroll_depth": 0, "last_activity": null, "session_start": null}'::jsonb;
  END IF;
END $$;

-- Update existing records to have proper engagement_metrics structure
UPDATE user_sessions 
SET engagement_metrics = COALESCE(engagement_metrics, '{}'::jsonb) || 
  '{"clicks": 0, "page_views": 0, "time_spent": 0, "interactions": 0, "scroll_depth": 0}'::jsonb
WHERE engagement_metrics IS NULL OR 
  NOT (engagement_metrics ? 'clicks') OR 
  NOT (engagement_metrics ? 'page_views');

-- Drop existing policies
DROP POLICY IF EXISTS "Allow session creation for all users" ON user_sessions;
DROP POLICY IF EXISTS "Allow session updates for owners and anonymous" ON user_sessions;
DROP POLICY IF EXISTS "Allow session viewing for owners and anonymous" ON user_sessions;

-- Create comprehensive RLS policies
CREATE POLICY "Users can manage their own sessions"
  ON user_sessions
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Anonymous users can manage anonymous sessions"
  ON user_sessions
  FOR ALL
  TO anon
  USING (user_id IS NULL)
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Authenticated users can manage anonymous sessions"
  ON user_sessions
  FOR ALL
  TO authenticated
  USING (user_id IS NULL OR user_id = auth.uid())
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_id_active 
  ON user_sessions(session_id, is_active);

CREATE INDEX IF NOT EXISTS idx_user_sessions_updated_at 
  ON user_sessions(updated_at);

-- Ensure RLS is enabled
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;