import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './App.css';
import './index.css';
import { AppLayout } from './components/layout/AppLayout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Loading } from './components/common/Loading';
import { useThemeInit } from './hooks/useTheme';
import { useEnv } from './hooks/useEnv';

// Lazy loaded pages for code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Devices = lazy(() => import('./pages/Devices'));
const DeviceDetail = lazy(() => import('./pages/DeviceDetail'));
const Alerts = lazy(() => import('./pages/Alerts'));
const Settings = lazy(() => import('./pages/Settings'));

// Create a singleton QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// PUBLIC_INTERFACE
function App() {
  /** Initialize theme on app mount and provide accessible theme toggle on layout */
  useThemeInit();

  // Read and validate env early (helpful during development)
  useEnv();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrorBoundary>
          <AppLayout>
            <Suspense fallback={<Loading label="Loading page..." />}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/devices" element={<Devices />} />
                <Route path="/devices/:deviceId" element={<DeviceDetail />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </AppLayout>
        </ErrorBoundary>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

// PUBLIC_INTERFACE
function NotFound() {
  /** Simple not found page with accessible structure */
  return (
    <main role="main" aria-labelledby="nf-title" className="container" style={{ padding: 24 }}>
      <h1 id="nf-title">Page not found</h1>
      <p>The page you were looking for doesn&apos;t exist.</p>
      <a className="App-link" href="/dashboard">Go to Dashboard</a>
    </main>
  );
}

export default App;
