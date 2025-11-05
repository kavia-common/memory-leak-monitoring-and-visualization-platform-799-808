import React from 'react';
import { useTheme } from '../../hooks/useTheme';

/**
 * PUBLIC_INTERFACE
 * Topbar
 * Includes app title, search (non-functional placeholder), and theme toggle with a11y.
 */
export function Topbar() {
  const { theme, toggle } = useTheme();

  return (
    <header
      className="topbar"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        justifyContent: 'space-between',
        padding: '8px 12px',
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <strong style={{ color: 'var(--color-primary)' }}>ML Monitor</strong>
        <span aria-hidden="true" style={{ color: 'var(--color-text-muted)' }}>|</span>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>v0.1</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button className="btn" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </header>
  );
}
