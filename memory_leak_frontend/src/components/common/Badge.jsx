import React from 'react';
import cx from 'classnames';

/**
 * PUBLIC_INTERFACE
 * Badge
 * Small status indicator pill.
 */
export function Badge({ color = 'default', children }) {
  return (
    <span
      className={cx('badge', {
        'badge-default': color === 'default',
        'badge-success': color === 'success',
        'badge-error': color === 'error',
        'badge-warn': color === 'warn',
      })}
      style={{
        background:
          color === 'success'
            ? 'rgba(16,185,129,0.12)'
            : color === 'error'
            ? 'rgba(239,68,68,0.12)'
            : color === 'warn'
            ? 'rgba(245,158,11,0.12)'
            : undefined,
        borderColor:
          color === 'success' ? '#10B98133' : color === 'error' ? '#EF444433' : color === 'warn' ? '#F59E0B33' : undefined,
        color:
          color === 'success' ? '#047857' : color === 'error' ? '#B91C1C' : color === 'warn' ? '#92400E' : undefined,
      }}
    >
      {children}
    </span>
  );
}
