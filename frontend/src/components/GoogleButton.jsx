import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../auth';
import { useTheme } from '../theme';

const GID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
let loader;
const loadGsi = () => (loader ||= new Promise((resolve, reject) => {
  if (window.google?.accounts?.id) return resolve();
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true;
  s.onload = resolve;
  s.onerror = () => { loader = null; reject(new Error('gsi')); };
  document.head.appendChild(s);
}));

const GLogo = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.5 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.4-4.8 7.1l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.4z" />
    <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
);

// Google's own button renders inside `box`; until it is ready (or if it can't load) a visible fallback button shows.
export default function GoogleButton({ mode = 'login', onError }) {
  const { google } = useAuth();
  const { theme } = useTheme();
  const box = useRef(null);
  const [state, setState] = useState(GID ? 'loading' : 'off');

  useEffect(() => {
    if (!GID) return;
    let dead = false;
    loadGsi().then(() => {
      if (dead || !box.current) return;
      window.google.accounts.id.initialize({ client_id: GID, callback: (r) => google(r.credential).catch((e) => onError?.(e.message)) });
      box.current.innerHTML = '';
      window.google.accounts.id.renderButton(box.current, {
        type: 'standard', theme: theme === 'dark' ? 'filled_black' : 'outline', size: 'large', shape: 'rectangular',
        logo_alignment: 'center', text: mode === 'signup' ? 'signup_with' : 'continue_with',
        width: Math.min(400, Math.max(200, box.current.parentElement.offsetWidth)),
      });
      setState('ready');
    }).catch(() => !dead && setState('failed'));
    return () => { dead = true; };
  }, [theme, mode]);

  return (
    <div>
      <div ref={box} className={`flex min-h-[44px] justify-center ${state === 'ready' ? '' : 'hidden'}`} />
      {state !== 'ready' && (
        <button type="button" className="btn-outline w-full !py-3" disabled
          title={state === 'off' ? 'Add VITE_GOOGLE_CLIENT_ID to frontend/.env' : undefined}>
          <GLogo /> {mode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
        </button>
      )}
      {state === 'failed' && <p className="mt-2 text-xs text-muted">Google could not load. Check your connection and that this address is an authorised origin.</p>}
      {state === 'off' && import.meta.env.DEV && <p className="mt-2 text-xs text-muted">Google sign-in is off: set VITE_GOOGLE_CLIENT_ID in frontend/.env.</p>}
    </div>
  );
}
