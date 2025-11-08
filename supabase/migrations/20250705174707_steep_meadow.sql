/*
  # Fix RLS policy for real_time_events table

  1. Security Changes
    - Update INSERT policy to allow both anonymous and authenticated users
    - Update SELECT policy to allow both anonymous and authenticated users
    - This enables real-time engagement tracking for all visitors

  2. Changes Made
    - Drop existing restrictive policies
    - Create new policies that allow anonymous users to insert events
    - Maintain data security by allowing users to only see their own events
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Anyone can insert events" ON real_time_events;
DROP POLICY IF EXISTS "Users can view their own events" ON real_time_events;

-- Create new policy for INSERT that allows both anon and authenticated users
CREATE POLICY "Allow all users to insert events"
  ON real_time_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create new policy for SELECT that allows users to view their own events or anonymous events
CREATE POLICY "Users can view events"
  ON real_time_events
  FOR SELECT
  TO anon, authenticated
  USING (
    (auth.role() = 'anon' AND user_id IS NULL) OR
    (auth.role() = 'authenticated' AND (user_id = auth.uid() OR user_id IS NULL))
  );