const REQUIRED_ENV = [
  // Not all are strictly required, but we expose and document them
  'REACT_APP_API_BASE',
  'REACT_APP_BACKEND_URL',
  'REACT_APP_FRONTEND_URL',
  'REACT_APP_WS_URL',
  'REACT_APP_NODE_ENV',
  'REACT_APP_NEXT_TELEMETRY_DISABLED',
  'REACT_APP_ENABLE_SOURCE_MAPS',
  'REACT_APP_PORT',
  'REACT_APP_TRUST_PROXY',
  'REACT_APP_LOG_LEVEL',
  'REACT_APP_HEALTHCHECK_PATH',
  'REACT_APP_FEATURE_FLAGS',
  'REACT_APP_EXPERIMENTS_ENABLED'
];

/**
 * PUBLIC_INTERFACE
 * getEnv
 * Returns a readonly snapshot of environment variables referenced by the app.
 */
export function getEnv() {
  const env = {};
  REQUIRED_ENV.forEach((k) => {
    // process.env is available via react-scripts
    env[k] = process.env[k];
  });
  return env;
}

/**
 * PUBLIC_INTERFACE
 * useEnv
 * Hook that can be called at app start to log env setup for debugging.
 */
export function useEnv() {
  const env = getEnv();
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.debug('[ENV]', env);
  }
  return env;
}
