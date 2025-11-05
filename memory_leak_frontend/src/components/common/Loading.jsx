import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Loading
 * Accessible loading indicator with optional label.
 */
export function Loading({ label = 'Loading…' }) {
  return (
    <div role="status" aria-live="polite" className="container" style={{ padding: 24 }}>
      <div className="card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <Spinner />
        <span>{label}</span>
      </div>
    </div>
  );
}

function Spinner() {
  const size = 18;
  return (
    <svg width={size} height={size} viewBox="0 0 38 38" stroke="currentColor" aria-hidden="true">
      <g fill="none" fillRule="evenodd">
        <g transform="translate(1 1)" strokeWidth="2">
          <circle strokeOpacity=".25" cx="18" cy="18" r="18" />
          <path d="M36 18c0-9.94-8.06-18-18-18">
            <animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="0.9s" repeatCount="indefinite" />
          </path>
        </g>
      </g>
    </svg>
  );
}
