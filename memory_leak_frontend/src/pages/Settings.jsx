import React from 'react';
import { useEnv } from '../hooks/useEnv';
import { useTheme } from '../hooks/useTheme';

/**
 * PUBLIC_INTERFACE
 * Settings page shows environment configuration and theme toggle.
 */
export default function Settings() {
  const env = useEnv();
  const { theme, toggle } = useTheme();

  return (
    <div className="container" style={{ padding: 16, display: 'grid', gap: 16 }}>
      <section className="card" style={{ padding: 16 }}>
        <h2 style={{ marginTop: 0 }}>Theme</h2>
        <p>Current theme: <strong>{theme}</strong></p>
        <button className="btn btn-primary" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          Toggle Theme
        </button>
      </section>

      <section className="card" style={{ padding: 16 }}>
        <h2 style={{ marginTop: 0 }}>Environment</h2>
        <div style={{ fontFamily: 'monospace', fontSize: 13, whiteSpace: 'pre-wrap' }}>
{JSON.stringify(env, null, 2)}
        </div>
      </section>
    </div>
  );
}
