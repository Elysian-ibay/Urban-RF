import { config } from '../config/config.js';
import { storage } from '../helpers/storage.js';
import seed from '../assets/mock/activity_logs.json';

/**
 * AuditService — mencatat & menyediakan riwayat aktivitas.
 * Pada mode mock, log baru disimpan di localStorage dan digabung dengan seed JSON.
 * Saat backend aktif, method ini dapat diarahkan ke endpoint /activity-logs.
 */
const KEY = config.STORAGE_KEYS.AUDIT;

function now() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export const AuditService = {
  /** Catat aktivitas baru. */
  log({ action, description, icon = 'bi-activity', user = 'Sistem', role = '-' }) {
    const list = storage.get(KEY, []);
    const entry = { id: Date.now(), user, role, action, description, icon, created_at: now() };
    list.unshift(entry);
    storage.set(KEY, list.slice(0, 200)); // batasi agar tidak membengkak
    return entry;
  },

  /** Ambil seluruh log (log lokal terbaru + seed), opsional dibatasi. */
  async list({ limit } = {}) {
    const local = storage.get(KEY, []);
    const merged = [...local, ...seed].sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
    return limit ? merged.slice(0, limit) : merged;
  },

  async recent(limit = 8) {
    return this.list({ limit });
  },
};

export default AuditService;
