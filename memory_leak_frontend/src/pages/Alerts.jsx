import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { Loading } from '../components/common/Loading';
import { SimpleTable } from '../components/table/SimpleTable';
import { Badge } from '../components/common/Badge';
import { formatDate } from '../utils/format';

/**
 * PUBLIC_INTERFACE
 * Alerts page lists recent alerts.
 */
export default function Alerts() {
  const { data, isLoading } = useQuery({ queryKey: ['alerts'], queryFn: api.listAlerts });
  if (isLoading) return <Loading label="Loading alerts..." />;

  const columns = [
    { key: 'id', header: 'Alert ID' },
    { key: 'timestamp', header: 'Time', render: (v) => formatDate(v) },
    { key: 'deviceId', header: 'Device' },
    {
      key: 'severity',
      header: 'Severity',
      render: (v) => <Badge color={v === 'critical' ? 'error' : v === 'warning' ? 'warn' : 'default'}>{v}</Badge>,
    },
    { key: 'message', header: 'Message' },
  ];

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1 style={{ marginTop: 0 }}>Alerts</h1>
      <SimpleTable caption="Recent alerts" columns={columns} data={data || []} />
    </div>
  );
}
