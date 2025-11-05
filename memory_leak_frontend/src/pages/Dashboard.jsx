import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { Loading } from '../components/common/Loading';
import { LineChart, Line, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, YAxis } from 'recharts';
import { formatBytes } from '../utils/format';
import { Badge } from '../components/common/Badge';

/**
 * PUBLIC_INTERFACE
 * Dashboard page showing summary stats and recent memory trend.
 */
export default function Dashboard() {
  const { data: summary, isLoading: loadingSummary } = useQuery({ queryKey: ['summary'], queryFn: api.getSummary });
  const { data: devices, isLoading: loadingDevices } = useQuery({ queryKey: ['devices'], queryFn: api.listDevices });

  if (loadingSummary || loadingDevices) return <Loading label="Loading dashboard..." />;

  const trend = (summary?.memoryTrend || []).map((d) => ({
    ts: new Date(d.timestamp).toLocaleTimeString(),
    memory: d.bytes,
  }));

  return (
    <div className="container" style={{ padding: 16, display: 'grid', gap: 16 }}>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16 }}>
        <StatCard title="Devices" value={devices?.length ?? 0} />
        <StatCard title="Active Alerts" value={summary?.activeAlerts ?? 0} color="warn" />
        <StatCard title="Avg Mem Usage" value={formatBytes(summary?.avgMemoryBytes ?? 0)} />
        <StatCard title="Errors (24h)" value={summary?.errors24h ?? 0} color="error" />
      </section>

      <section className="card" style={{ padding: 16 }}>
        <h2 style={{ marginTop: 0, marginBottom: 8 }}>Recent Memory Trend</h2>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="ts" />
              <YAxis tickFormatter={(v) => formatBytes(v)} />
              <Tooltip formatter={(v) => formatBytes(v)} />
              <Line type="monotone" dataKey="memory" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card" style={{ padding: 16 }}>
        <h2 style={{ marginTop: 0, marginBottom: 8 }}>Recent Alerts</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(summary?.recentAlerts || []).slice(0, 8).map((a) => (
            <Badge key={a.id} color={a.severity === 'critical' ? 'error' : a.severity === 'warning' ? 'warn' : 'default'}>
              {a.deviceId} • {a.message}
            </Badge>
          ))}
          {(!summary?.recentAlerts || summary?.recentAlerts?.length === 0) && (
            <span style={{ color: 'var(--color-text-muted)' }}>No recent alerts</span>
          )}
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value, color = 'default' }) {
  const colorStyle =
    color === 'error'
      ? { color: 'var(--color-error)' }
      : color === 'warn'
      ? { color: 'var(--color-secondary)' }
      : { color: 'var(--color-primary)' };

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 700, ...colorStyle }}>{value}</div>
    </div>
  );
}
