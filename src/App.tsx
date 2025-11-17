import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Home from './pages/Home';
import Selection from './pages/Selection';
import Camera from './pages/Camera';
import Result from './pages/Result';

const GoogleAuth: React.FC = () => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const tokenClientRef = useRef<any>(null);
  const [signedIn, setSignedIn] = useState<boolean>(() => {
    const t = localStorage.getItem('gcp_access_token');
    return !!t;
  });

  // New: show OAuth error message and details
  const [oauthError, setOauthError] = useState<string | null>(null);
  const [oauthErrorDetails, setOauthErrorDetails] = useState<any>(null);

  useEffect(() => {
    if (!clientId || !(window as any).google) return;

    tokenClientRef.current = (window as any).google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/cloud-platform',
      prompt: '', // avoid forcing consent every time
      callback: (resp: any) => {
        // resp may contain access_token OR error
        if (resp && resp.access_token) {
          const expiresIn = resp.expires_in || 3600;
          localStorage.setItem('gcp_access_token', resp.access_token);
          localStorage.setItem('gcp_token_expiry', String(Date.now() + expiresIn * 1000));
          setSignedIn(true);
          setOauthError(null);
          setOauthErrorDetails(null);
        } else {
          // Capture error and show helpful guidance
          console.warn('Google token client error response:', resp);
          const msg = resp?.error_description || resp?.error || 'Failed to obtain access token';
          setOauthError(msg);
          setOauthErrorDetails(resp || {});
          setSignedIn(false);
        }
      },
    });

    // automatic silent refresh if expired
    const checkExpiry = () => {
      const expiry = Number(localStorage.getItem('gcp_token_expiry') || 0);
      if (expiry && Date.now() > expiry) {
        try {
          tokenClientRef.current?.requestAccessToken({ prompt: '' });
        } catch (e) {
          // ignore
        }
      }
    };
    const id = setInterval(checkExpiry, 30_000);
    return () => clearInterval(id);
  }, [clientId]);

  const handleSignIn = () => {
    if (!tokenClientRef.current) {
      alert('Google Identity not loaded yet. Please refresh the page.');
      return;
    }
    // clear previous errors before requesting
    setOauthError(null);
    tokenClientRef.current.requestAccessToken({ prompt: 'consent' });
  };

  const handleSignOut = () => {
    localStorage.removeItem('gcp_access_token');
    localStorage.removeItem('gcp_token_expiry');
    setSignedIn(false);
    setOauthError(null);
    setOauthErrorDetails(null);
  };

  const copyOrigin = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      alert('Origin copied to clipboard: ' + window.location.origin);
    } catch {
      alert('Unable to copy. Please copy this origin manually: ' + window.location.origin);
    }
  };

  const openConsole = () => {
    // Opens Google Cloud Credentials page - user must sign into the correct project
    window.open('https://console.cloud.google.com/apis/credentials', '_blank');
  };

  return (
    <>
      {/* Sign-in / Sign-out button */}
      <div className="fixed top-4 right-4 z-50">
        {!signedIn ? (
          <button
            onClick={handleSignIn}
            className="px-4 py-2 rounded-md bg-yellow-400 text-black font-semibold"
            aria-label="Sign in with Google"
          >
            Sign in with Google
          </button>
        ) : (
          <button
            onClick={handleSignOut}
            className="px-4 py-2 rounded-md bg-red-500 text-white font-semibold"
            aria-label="Sign out"
          >
            Sign out
          </button>
        )}
      </div>

      {/* If there is an OAuth error (e.g. redirect_uri_mismatch), show actionable guidance */}
      {oauthError && (
        <div
          role="alert"
          className="fixed left-1/2 transform -translate-x-1/2 top-20 max-w-3xl z-50 bg-red-700/90 text-white p-4 rounded-lg shadow-lg"
        >
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-bold">Google Sign-in Error</h4>
              <p className="mt-2 text-sm">Reason: {oauthError}</p>
              <details className="mt-2 text-xs text-red-200">
                <summary>Details</summary>
                <pre className="whitespace-pre-wrap text-xs mt-2">{JSON.stringify(oauthErrorDetails, null, 2)}</pre>
              </details>

              <div className="mt-3 text-sm">
                <p>
                  Likely cause: your OAuth client is not configured as a "Web application" or the Authorized JavaScript origin
                  doesn't include this app's origin.
                </p>
                <ol className="list-decimal list-inside mt-2">
                  <li>Open Google Cloud Console &gt; APIs &amp; Services &gt; Credentials.</li>
                  <li>Edit your OAuth 2.0 Client ID and ensure "Application type" = Web application.</li>
                  <li>Add this origin to "Authorized JavaScript origins": <b className="break-words">{window.location.origin}</b></li>
                  <li>Save, then retry Sign in (refresh page if needed).</li>
                </ol>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={copyOrigin}
                    className="px-3 py-1 bg-white text-black rounded-md text-sm"
                  >
                    Copy origin
                  </button>
                  <button
                    onClick={openConsole}
                    className="px-3 py-1 bg-yellow-400 text-black rounded-md text-sm"
                  >
                    Open Credentials (Console)
                  </button>
                  <button
                    onClick={() => { setOauthError(null); setOauthErrorDetails(null); }}
                    className="px-3 py-1 bg-gray-600 text-white rounded-md text-sm"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <GoogleAuth />
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/selection/:gender" element={<Selection />} />
            <Route path="/camera" element={<Camera />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;