/**
 * PUBLIC_INTERFACE
 * formatBytes
 * Formats a byte value to a human readable string.
 */
export function formatBytes(bytes, decimals = 1) {
  if (bytes === 0 || bytes === undefined || bytes === null) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * PUBLIC_INTERFACE
 * formatPercent
 * Formats a fraction to percentage string.
 */
export function formatPercent(value, decimals = 1) {
  if (value === undefined || value === null || isNaN(value)) return '0%';
  return (value * 100).toFixed(decimals) + '%';
}

/**
 * PUBLIC_INTERFACE
 * formatDate
 * Formats ISO string or Date to locale string.
 */
export function formatDate(input) {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString();
}
