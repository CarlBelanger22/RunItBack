import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './lib/auth/AuthProvider';
import './index.css';

/** SPA pageviews for Vercel Web Analytics (auto-track alone misses client navigations). */
function RouteAnalytics() {
  const location = useLocation();
  const path = `${location.pathname}${location.search}`;
  return <Analytics route={location.pathname} path={path} />;
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <RouteAnalytics />
    <ErrorBoundary>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ErrorBoundary>
  </BrowserRouter>
);
