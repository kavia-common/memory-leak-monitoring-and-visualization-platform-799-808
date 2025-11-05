import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

/**
 * PUBLIC_INTERFACE
 * AppLayout
 * App shell with Sidebar + Topbar and main outlet.
 */
export function AppLayout({ children }) {
  return (
    <div className="layout" role="application">
      <Sidebar />
      <Topbar />
      <main className="main" role="main">
        {children}
      </main>
    </div>
  );
}
