import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { Shield, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    const handleGmailCallback = async () => {
      const code = searchParams.get('code');
      const state = searchParams.get('state'); // This should be the user ID
      const error = searchParams.get('error');

      if (error) {
        console.error('OAuth error:', error);
        // Close the popup window
        if (window.opener) {
          window.close();
        } else {
          navigate('/dashboard?error=oauth_failed');
        }
        return;
      }

      if (!code || !state) {
        console.error('Missing authorization code or state');
        if (window.opener) {
          window.close();
        } else {
          navigate('/dashboard?error=missing_params');
        }
        return;
      }

      try {
        // Exchange code for tokens
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/gmail-api/exchange-token`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              code,
              userId: state,
              redirectUri: `${window.location.origin}/auth/callback`
            }),
          }
        );

        if (!response.ok) {
          throw new Error('Token exchange failed');
        }

        const data = await response.json();
        
        if (data.success) {
          // Close popup window or redirect
          if (window.opener) {
            window.opener.postMessage({ type: 'gmail_auth_success' }, window.location.origin);
            window.close();
          } else {
            navigate('/dashboard?success=gmail_connected');
          }
        } else {
          throw new Error('Token exchange unsuccessful');
        }
      } catch (error) {
        console.error('Error exchanging tokens:', error);
        if (window.opener) {
          window.opener.postMessage({ type: 'gmail_auth_error', error: error.message }, window.location.origin);
          window.close();
        } else {
          navigate('/dashboard?error=token_exchange_failed');
        }
      }
    };

    handleGmailCallback();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Processing Gmail Authorization
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Please wait while we securely connect your Gmail account...
        </p>
        <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
          <Shield className="h-4 w-4" />
          <span>Secure OAuth 2.0 Authentication</span>
        </div>
      </div>
    </div>
  );
};

export default AuthCallback;