import React from 'react';

/**
 * PUBLIC_INTERFACE
 * SimpleTable
 * Generic responsive table component with accessible markup.
 */
export function SimpleTable({ columns, data, caption }) {
  return (
    <div className="card" style={{ overflow: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
        {caption ? <caption style={{ textAlign: 'left', padding: 12 }}>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderBottom: '1px solid var(--border)',
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.02), transparent)',
                  position: 'sticky',
                  top: 0,
                  zIndex: 1,
                }}
                scope="col"
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data?.length ? (
            data.map((row, i) => (
              <tr key={row.id || i} style={{ borderBottom: '1px solid var(--border)' }}>
                {columns.map((c) => (
                  <td key={c.key} style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)' }}>
                    {c.render ? c.render(row[c.key], row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ padding: 16, color: 'var(--color-text-muted)' }}>
                No data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
