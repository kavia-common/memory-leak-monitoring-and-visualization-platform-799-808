import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * PUBLIC_INTERFACE
 * Sidebar
 * App sidebar navigation with active state.
 */
export function Sidebar() {
  const navItemStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 12px',
    margin: '4px 8px',
    borderRadius: 10,
    color: isActive ? 'white' : 'var(--color-text)',
    background: isActive ? 'linear-gradient(180deg, #2c6af1, #1e4fd8)' : 'transparent',
    textDecoration: 'none',
    border: isActive ? '1px solid #1e3a8a' : '1px solid transparent',
  });

  return (
    <aside
      className="sidebar"
      style={{
        background: 'linear-gradient(180deg, rgba(37,99,235,0.08), transparent)',
        borderRight: '1px solid var(--border)',
      }}
      aria-label="Sidebar"
    >
      <div style={{ padding: 16, fontWeight: 700, fontSize: 18, color: 'var(--color-primary)' }}>
        Memory Leak Monitor
      </div>
      <nav aria-label="Primary" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 16 }}>
        <NavLink to="/dashboard" style={navItemStyle} end>Dashboard</NavLink>
        <NavLink to="/devices" style={navItemStyle}>Devices</NavLink>
        <NavLink to="/alerts" style={navItemStyle}>Alerts</NavLink>
        <NavLink to="/settings" style={navItemStyle}>Settings</NavLink>
      </nav>
      <div style={{ padding: 16, color: 'var(--color-text-muted)', fontSize: 12 }}>
        <p>Ocean Professional Theme</p>
      </div>
    </aside>
  );
}
