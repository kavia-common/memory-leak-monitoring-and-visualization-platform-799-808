import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { Loading } from '../components/common/Loading';
import { LineChart, Line, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, YAxis } from 'recharts';
import { formatBytes, formatDate } from '../utils/format';
import { Badge } from '../components/common/Badge';

/**
 * PUBLIC_INTERFACE
 * DeviceDetail shows device info and memory usage timeseries.
 */
export default function DeviceDetail() {
  const { deviceId } = useParams();

  const { data: device, isLoading: loadingDevice } = useQuery({
    queryKey: ['device', deviceId],
    queryFn: () => api.getDevice(deviceId),
  });
  const { data: memory, isLoading: loadingMemory } = useQuery({
    queryKey: ['device-memory', deviceId],
    queryFn: () => api.getDeviceMemory(deviceId, { window: '6h' }),
  });

  if (loadingDevice || loadingMemory) return <Loading label="Loading device..." />;

  const trend = (memory || []).map((d) => ({
    ts: new Date(d.timestamp).toLocaleTimeString(),
    memory: d.bytes,
  }));

  return (
    <div className="container" style={{ padding: 16, display: 'grid', gap: 16 }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0 }}>{device?.id}</h1>
        <Badge color={device?.status === 'error' ? 'error' : device?.status === 'warning' ? 'warn' : 'success'}>
          {device?.status || 'ok'}
        </Badge>
      </header>

      <section className="card" style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        <Detail label="Model" value={device?.model} />
        <Detail label="OS" value={device?.os} />
        <Detail label="Uptime" value={`${(device?.uptime || 0 / 3600).toFixed?.(1) || (device?.uptime / 3600).toFixed(1)} h`} />
        <Detail label="Last Seen" value={formatDate(device?.lastSeen)} />
        <Detail label="Current Memory" value={formatBytes(device?.memoryBytes)} />
        <Detail label="Peak (24h)" value={formatBytes(device?.peak24hBytes || 0)} />
      </section>

      <section className="card" style={{ padding: 16 }}>
        <h2 style={{ marginTop: 0, marginBottom: 8 }}>Memory Usage (last 6h)</h2>
        <div style={{ width: '100%', height: 300 }}>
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
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <div style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>{label}</div>
      <div style={{ fontWeight: 600 }}>{value ?? '—'}</div>
    </div>
  );
}
