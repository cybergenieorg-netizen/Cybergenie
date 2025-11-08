/*
  # Real-time Engagement and Notification System

  1. New Tables
    - `user_sessions` - Track user sessions and engagement metrics
    - `real_time_events` - Store real-time events for analytics
    - `email_notifications` - Log email notifications sent
    - `engagement_analytics` - Aggregated engagement data

  2. Security
    - Enable RLS on all tables
    - Add policies for user access control
    - Add indexes for performance

  3. Functions
    - Trigger functions for real-time updates
    - Analytics aggregation functions
*/

-- User Sessions Table
CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  session_id text UNIQUE NOT NULL,
  device_info jsonb DEFAULT '{}',
  location_info jsonb DEFAULT '{}',
  engagement_metrics jsonb DEFAULT '{
    "page_views": 0,
    "time_spent": 0,
    "interactions": 0,
    "scroll_depth": 0,
    "clicks": 0,
    "last_activity": null,
    "session_start": null
  }',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Real-time Events Table
CREATE TABLE IF NOT EXISTS real_time_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  user_id uuid REFERENCES auth.users(id),
  session_id text,
  data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Email Notifications Table
CREATE TABLE IF NOT EXISTS email_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL,
  recipient text NOT NULL,
  subject text NOT NULL,
  content text,
  priority text DEFAULT 'medium',
  status text DEFAULT 'pending',
  message_id text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  sent_at timestamptz
);

-- Engagement Analytics Table (for aggregated data)
CREATE TABLE IF NOT EXISTS engagement_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL,
  timeframe text NOT NULL, -- '1h', '24h', '7d', '30d'
  metrics jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(date, timeframe)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_id ON user_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_active ON user_sessions(is_active);
CREATE INDEX IF NOT EXISTS idx_user_sessions_created_at ON user_sessions(created_at);
CREATE INDEX IF NOT EXISTS idx_user_sessions_updated_at ON user_sessions(updated_at);

CREATE INDEX IF NOT EXISTS idx_real_time_events_type ON real_time_events(event_type);
CREATE INDEX IF NOT EXISTS idx_real_time_events_user_id ON real_time_events(user_id);
CREATE INDEX IF NOT EXISTS idx_real_time_events_session_id ON real_time_events(session_id);
CREATE INDEX IF NOT EXISTS idx_real_time_events_created_at ON real_time_events(created_at);

CREATE INDEX IF NOT EXISTS idx_email_notifications_type ON email_notifications(type);
CREATE INDEX IF NOT EXISTS idx_email_notifications_recipient ON email_notifications(recipient);
CREATE INDEX IF NOT EXISTS idx_email_notifications_status ON email_notifications(status);
CREATE INDEX IF NOT EXISTS idx_email_notifications_created_at ON email_notifications(created_at);

CREATE INDEX IF NOT EXISTS idx_engagement_analytics_date ON engagement_analytics(date);
CREATE INDEX IF NOT EXISTS idx_engagement_analytics_timeframe ON engagement_analytics(timeframe);

-- Enable Row Level Security
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE real_time_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE engagement_analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_sessions
CREATE POLICY "Users can view their own sessions"
  ON user_sessions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sessions"
  ON user_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own sessions"
  ON user_sessions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id OR user_id IS NULL);

-- RLS Policies for real_time_events
CREATE POLICY "Users can view their own events"
  ON real_time_events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Anyone can insert events"
  ON real_time_events
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for email_notifications (admin only)
CREATE POLICY "Only admins can view email notifications"
  ON email_notifications
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.raw_user_meta_data->>'is_admin')::boolean = true
    )
  );

CREATE POLICY "Only admins can insert email notifications"
  ON email_notifications
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.raw_user_meta_data->>'is_admin')::boolean = true
    )
  );

-- RLS Policies for engagement_analytics (admin only)
CREATE POLICY "Only admins can view engagement analytics"
  ON engagement_analytics
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.raw_user_meta_data->>'is_admin')::boolean = true
    )
  );

CREATE POLICY "Only admins can manage engagement analytics"
  ON engagement_analytics
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.raw_user_meta_data->>'is_admin')::boolean = true
    )
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_user_sessions_updated_at
  BEFORE UPDATE ON user_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to clean up old sessions (run periodically)
CREATE OR REPLACE FUNCTION cleanup_old_sessions()
RETURNS void AS $$
BEGIN
  -- Mark sessions as inactive if no activity for 30 minutes
  UPDATE user_sessions 
  SET is_active = false 
  WHERE is_active = true 
  AND updated_at < now() - interval '30 minutes';
  
  -- Delete sessions older than 30 days
  DELETE FROM user_sessions 
  WHERE created_at < now() - interval '30 days';
  
  -- Delete old real-time events (keep last 7 days)
  DELETE FROM real_time_events 
  WHERE created_at < now() - interval '7 days';
END;
$$ language 'plpgsql';

-- Function to aggregate engagement metrics
CREATE OR REPLACE FUNCTION aggregate_engagement_metrics(target_date date, target_timeframe text)
RETURNS void AS $$
DECLARE
  start_time timestamptz;
  end_time timestamptz;
  metrics_data jsonb;
BEGIN
  -- Calculate time range based on timeframe
  CASE target_timeframe
    WHEN '1h' THEN
      start_time := target_date::timestamptz;
      end_time := start_time + interval '1 hour';
    WHEN '24h' THEN
      start_time := target_date::timestamptz;
      end_time := start_time + interval '1 day';
    WHEN '7d' THEN
      start_time := target_date::timestamptz;
      end_time := start_time + interval '7 days';
    WHEN '30d' THEN
      start_time := target_date::timestamptz;
      end_time := start_time + interval '30 days';
    ELSE
      RAISE EXCEPTION 'Invalid timeframe: %', target_timeframe;
  END CASE;

  -- Aggregate metrics
  SELECT jsonb_build_object(
    'active_users', COUNT(DISTINCT CASE WHEN is_active THEN user_id END),
    'total_sessions', COUNT(*),
    'total_page_views', COALESCE(SUM((engagement_metrics->>'page_views')::int), 0),
    'total_interactions', COALESCE(SUM((engagement_metrics->>'interactions')::int), 0),
    'average_session_time', COALESCE(AVG((engagement_metrics->>'time_spent')::int), 0),
    'device_breakdown', (
      SELECT jsonb_agg(
        jsonb_build_object(
          'device', device_type,
          'count', device_count
        )
      )
      FROM (
        SELECT 
          device_info->>'device' as device_type,
          COUNT(*) as device_count
        FROM user_sessions
        WHERE created_at >= start_time AND created_at < end_time
        GROUP BY device_info->>'device'
      ) device_stats
    ),
    'geographic_data', (
      SELECT jsonb_agg(
        jsonb_build_object(
          'country', country,
          'users', user_count
        )
      )
      FROM (
        SELECT 
          location_info->>'country' as country,
          COUNT(*) as user_count
        FROM user_sessions
        WHERE created_at >= start_time AND created_at < end_time
        GROUP BY location_info->>'country'
      ) geo_stats
    )
  ) INTO metrics_data
  FROM user_sessions
  WHERE created_at >= start_time AND created_at < end_time;

  -- Insert or update aggregated data
  INSERT INTO engagement_analytics (date, timeframe, metrics)
  VALUES (target_date, target_timeframe, metrics_data)
  ON CONFLICT (date, timeframe)
  DO UPDATE SET 
    metrics = EXCLUDED.metrics,
    created_at = now();
END;
$$ language 'plpgsql';