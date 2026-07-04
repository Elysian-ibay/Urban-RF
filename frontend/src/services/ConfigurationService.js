import { config } from '../config/config.js';
import { storage } from '../helpers/storage.js';
import { AuditService } from './AuditService.js';

/**
 * ConfigurationService — pengaturan aplikasi yang dapat diubah pengguna
 * (konfigurasi model, dataset, API). Disimpan di localStorage pada mode mock.
 */
const KEY = 'urbanrf.settings';

const DEFAULTS = {
  model: {
    n_estimators: 100,
    max_depth: 10,
    min_samples_split: 2,
    criterion: 'gini',
    bootstrap: true,
  },
  dataset: {
    split_ratio: 70,
    random_state: 42,
    shuffle: true,
  },
  api: {
    base_url: config.API_BASE_URL,
    use_mock: config.ENABLE_MOCK,
    timeout: 30000,
  },
};

export const ConfigurationService = {
  get() {
    const saved = storage.get(KEY, {});
    return {
      model: { ...DEFAULTS.model, ...saved.model },
      dataset: { ...DEFAULTS.dataset, ...saved.dataset },
      api: { ...DEFAULTS.api, ...saved.api },
    };
  },

  save(section, values) {
    const current = this.get();
    const next = { ...current, [section]: { ...current[section], ...values } };
    storage.set(KEY, next);
    AuditService.log({
      action: 'update_settings',
      description: `Memperbarui pengaturan: ${section}`,
      icon: 'bi-gear',
    });
    return next;
  },

  reset() {
    storage.remove(KEY);
    return this.get();
  },
};

export default ConfigurationService;
