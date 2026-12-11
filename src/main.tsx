import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __MIXALOOD_APP_BOOTED__?: boolean;
  }
}

window.__MIXALOOD_APP_BOOTED__ = true;

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.DEV) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
      .catch(() => {
        // Ignore cleanup failures in restricted contexts
      });
  } else if (window.location.protocol === 'https:' || window.location.hostname === 'localhost') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', {scope: './'}).catch(() => {
        // Service worker registration skipped if blocked by host environment
      });
    });
  }
}

createRoot(document.getElementById('root')!).render(<App />);
