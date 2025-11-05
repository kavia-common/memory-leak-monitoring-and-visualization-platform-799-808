import { getEnv } from '../hooks/useEnv';
import { log } from '../utils/log';

/**
 * PUBLIC_INTERFACE
 * createWSClient
 * Creates a resilient WebSocket connection to receive live updates (e.g., alerts).
 */
export function createWSClient(path = '/ws') {
  const { REACT_APP_WS_URL } = getEnv();
  const url = (REACT_APP_WS_URL || '').trim();
  const wsUrl = url ? `${url}${path}` : undefined;

  let socket;
  const listeners = new Set();

  function connect() {
    if (!wsUrl) {
      log.warn('WS disabled: REACT_APP_WS_URL not set');
      return;
    }
    socket = new WebSocket(wsUrl);
    log.info('WS connecting', { wsUrl });

    socket.onopen = () => log.info('WS connected');
    socket.onclose = (ev) => {
      log.warn('WS closed', { code: ev.code, reason: ev.reason });
      // simple retry
      setTimeout(connect, 3000);
    };
    socket.onerror = (err) => log.error('WS error', err);
    socket.onmessage = (evt) => {
      try {
        const data = JSON.parse(evt.data);
        listeners.forEach((cb) => cb(data));
      } catch (e) {
        log.error('WS message parse error', e);
      }
    };
  }

  connect();

  // PUBLIC_INTERFACE
  return {
    subscribe(cb) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    send(obj) {
      try {
        if (socket && socket.readyState === WebSocket.OPEN) {
          socket.send(JSON.stringify(obj));
        }
      } catch (e) {
        log.error('WS send error', e);
      }
    },
  };
}
