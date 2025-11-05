# Memory Leak Monitoring Frontend

React app to visualize memory leaks and device status.

## Features
- Routing: Dashboard, Devices, Device Detail, Alerts, Settings
- React Query for data fetching/caching
- Axios API client using `REACT_APP_API_BASE` with fallback to `REACT_APP_BACKEND_URL`
- WebSocket client using `REACT_APP_WS_URL`
- Recharts for timeseries visuals
- Accessible layout (Sidebar + Topbar)
- Utilities: formatters, logging (env-based level)
- ErrorBoundary, Loading, Badge components
- Code splitting via `React.lazy` and `Suspense`
- Ocean Professional theme tokens

## Env
See `.env.example`. Required runtime vars:
- `REACT_APP_API_BASE` or `REACT_APP_BACKEND_URL` for API origin
- `REACT_APP_WS_URL` for websockets (optional)
- `REACT_APP_LOG_LEVEL` to control console verbosity

## Scripts
- `npm start` - dev server
- `npm test` - tests
- `npm run build` - production build

## Routes
- `/dashboard`
- `/devices`
- `/devices/:deviceId`
- `/alerts`
- `/settings`
