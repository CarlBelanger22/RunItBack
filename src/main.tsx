import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './lib/auth/AuthProvider';
import './index.css';

/**
 * Vercel Observability for SPA navigations:
 * - Web Analytics pageviews (pathname + search)
 * - Speed Insights route label for vitals grouping
 */
function VercelObservability() {
  const location = useLocation();
  const path = `${location.pathname}${location.search}`;
  return (
    <>
      <Analytics route={location.pathname} path={path} />
      <SpeedInsights route={location.pathname} />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <VercelObservability />
    <ErrorBoundary>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ErrorBoundary>
  </BrowserRouter>
);
