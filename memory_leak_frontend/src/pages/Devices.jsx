import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { Loading } from '../components/common/Loading';
import { SimpleTable } from '../components/table/SimpleTable';
import { Link } from 'react-router-dom';
import { Badge } from '../components/common/Badge';
import { formatBytes } from '../utils/format';

/**
 * PUBLIC_INTERFACE
 * Devices page lists all devices and basic stats.
 */
export default function Devices() {
  const { data, isLoading } = useQuery({ queryKey: ['devices'], queryFn: api.listDevices });
  if (isLoading) return <Loading label="Loading devices..." />;

  const columns = [
    { key: 'id', header: 'Device ID', render: (v) => <Link to={`/devices/${encodeURIComponent(v)}`}>{v}</Link> },
    { key: 'model', header: 'Model' },
    { key: 'os', header: 'OS' },
    { key: 'uptime', header: 'Uptime (h)', render: (v) => (v ? (v / 3600).toFixed(1) : '—') },
    { key: 'mem', header: 'Memory', render: (_, row) => formatBytes(row?.memoryBytes ?? 0) },
    {
      key: 'status',
      header: 'Status',
      render: (v) => <Badge color={v === 'error' ? 'error' : v === 'warning' ? 'warn' : 'success'}>{v || 'ok'}</Badge>,
    },
  ];

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1 style={{ marginTop: 0 }}>Devices</h1>
      <SimpleTable caption="All devices under monitoring" columns={columns} data={data || []} />
    </div>
  );
}
