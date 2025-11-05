import axios from 'axios';
import { log } from '../utils/log';
import { getEnv } from '../hooks/useEnv';

/**
 * PUBLIC_INTERFACE
 * getApiClient
 * Creates and returns a configured Axios instance that points to the backend API.
 */
export function getApiClient() {
  const { REACT_APP_API_BASE, REACT_APP_BACKEND_URL } = getEnv();
  const baseURL = REACT_APP_API_BASE || REACT_APP_BACKEND_URL || '/api';

  const client = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use(
    (config) => {
      log.debug('API Request', { url: config.url, method: config.method, params: config.params });
      return config;
    },
    (error) => {
      log.error('API Request error', error);
      return Promise.reject(error);
    }
  );

  client.interceptors.response.use(
    (response) => {
      log.debug('API Response', { url: response.config?.url, status: response.status });
      return response;
    },
    (error) => {
      const status = error?.response?.status;
      log.error('API Response error', { status, message: error?.message });
      return Promise.reject(error);
    }
  );

  return client;
}

// PUBLIC_INTERFACE
export const api = {
  /** Devices list */
  async listDevices() {
    const res = await getApiClient().get('/devices');
    return res.data;
  },
  /** Device details */
  async getDevice(deviceId) {
    const res = await getApiClient().get(`/devices/${encodeURIComponent(deviceId)}`);
    return res.data;
  },
  /** Memory timeseries for device */
  async getDeviceMemory(deviceId, params = {}) {
    const res = await getApiClient().get(`/devices/${encodeURIComponent(deviceId)}/memory`, { params });
    return res.data;
  },
  /** Alerts list */
  async listAlerts(params = {}) {
    const res = await getApiClient().get('/alerts', { params });
    return res.data;
  },
  /** Dashboard summary */
  async getSummary() {
    const res = await getApiClient().get('/summary');
    return res.data;
  },
};
