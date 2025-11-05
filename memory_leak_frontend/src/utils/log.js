import { getEnv } from '../hooks/useEnv';

const LEVELS = ['error', 'warn', 'info', 'debug'];
function currentLevelIndex() {
  const { REACT_APP_LOG_LEVEL } = getEnv();
  const level = (REACT_APP_LOG_LEVEL || (process.env.NODE_ENV === 'development' ? 'debug' : 'info')).toLowerCase();
  const idx = LEVELS.indexOf(level);
  return idx === -1 ? 2 : idx;
}

function createLogger(method, index) {
  return (...args) => {
    const cur = currentLevelIndex();
    const needed = LEVELS.indexOf(method);
    if (needed <= cur) {
      // eslint-disable-next-line no-console
      console[method === 'debug' ? 'log' : method](`[${method.toUpperCase()}]`, ...args);
    }
  };
}

/**
 * PUBLIC_INTERFACE
 * log utility with levels (error, warn, info, debug)
 */
export const log = {
  error: createLogger('error', 0),
  warn: createLogger('warn', 1),
  info: createLogger('info', 2),
  debug: createLogger('debug', 3),
};
