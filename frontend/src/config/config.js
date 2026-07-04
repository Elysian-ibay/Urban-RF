/**
 * Konfigurasi aplikasi terpusat.
 * Nilai dibaca dari environment Vite (import.meta.env.VITE_*) dengan fallback aman,
 * sehingga aplikasi tetap jalan meski file .env belum disalin.
 */
const env = import.meta.env ?? {};

const toBool = (value, fallback = false) => {
  if (value === undefined || value === null || value === '') return fallback;
  return String(value).toLowerCase() === 'true';
};

export const config = Object.freeze({
  APP_NAME: env.VITE_APP_NAME || 'UrbanRF',
  APP_SUBTITLE: 'Sistem Klasifikasi Motif Urbanisasi Pemuda',
  APP_VERSION: env.VITE_APP_VERSION || '1.0.0',
  MODE: env.VITE_APP_MODE || env.MODE || 'development',
  DEBUG: toBool(env.VITE_DEBUG, true),

  // Data source
  API_BASE_URL: env.VITE_API_URL || 'http://localhost:5000/api',
  ENABLE_MOCK: toBool(env.VITE_USE_MOCK_DATA, true),

  // Theming
  DEFAULT_THEME: env.VITE_DEFAULT_THEME || 'light',
  THEMES: ['light', 'dark', 'cyberpunk'],

  // Storage keys (localStorage)
  STORAGE_KEYS: {
    THEME: 'urbanrf.theme',
    SESSION: 'urbanrf.session',
    AUDIT: 'urbanrf.audit',
    SIDEBAR: 'urbanrf.sidebar',
    AUTOSAVE_PREFIX: 'urbanrf.autosave.',
  },

  // Konstanta domain: kelas target Random Forest
  URBANIZATION_CLASSES: [
    { value: 0, label: 'Tidak Urbanisasi', color: '#4f6ef7' },
    { value: 1, label: 'Urbanisasi Menetap', color: '#22c55e' },
    { value: 2, label: 'Urbanisasi Fleksibel', color: '#f59e0b' },
  ],
});

export default config;
