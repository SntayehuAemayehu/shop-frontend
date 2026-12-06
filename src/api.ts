import axios from 'axios';

export const SHOP = import.meta.env.VITE_SHOP_NAME ?? 'My Shop';
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';
export const api = axios.create({ baseURL: BASE });

export const clearAuth = () => ['access', 'refresh', 'me'].forEach((k) => localStorage.removeItem(k));

let refreshing: Promise<string | null> | null = null;
const refreshToken = () => {
  if (!refreshing) {
    refreshing = axios.post(`${BASE}/token/refresh/`, { refresh: localStorage.getItem('refresh') })
      .then((r) => {
        localStorage.setItem('access', r.data.access);
        if (r.data.refresh) localStorage.setItem('refresh', r.data.refresh);
        return r.data.access as string;
      })
      .catch(() => null)
      .finally(() => { refreshing = null; });
  }
  return refreshing;
};

api.interceptors.request.use((c) => {
  const t = localStorage.getItem('access');
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
api.interceptors.response.use((r) => r, async (e) => {
  const cfg = e.config;
  if (e.response?.status === 401 && cfg && !String(cfg.url).includes('token') && !(cfg as any)._retry) {
    (cfg as any)._retry = true;
    const tok = await refreshToken();
    if (tok) { cfg.headers.Authorization = `Bearer ${tok}`; return api(cfg); }
    clearAuth();
    window.location.href = '/login';
  }
  return Promise.reject(e);
});

export const getAll = async <T,>(url: string, params: object = {}) =>
  (await api.get(url, { params: { page_size: 500, ...params } })).data.results as T[];

export const fmt = (n: string | number) => Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });

export const errMsg = (e: any): string => {
  const d = e?.response?.data;
  if (!d) return 'Network error. Is the server running?';
  if (typeof d === 'string') return 'Server error';
  return Object.entries(d).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' ') : String(v)}`).join(' | ');
};
