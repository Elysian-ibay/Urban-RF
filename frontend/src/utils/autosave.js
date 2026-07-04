import { useEffect, useRef, useState } from 'react';
import { config } from '../config/config.js';
import { storage } from '../helpers/storage.js';

/**
 * useAutosave — menyimpan draft form ke localStorage secara otomatis (debounced).
 * Berguna agar isian form tidak hilang saat refresh / pindah halaman tak sengaja.
 *
 * @param {string} key   kunci unik draft (mis. 'respondent-form')
 * @param {object} value nilai form saat ini
 * @param {object} opts  { delay = 800, enabled = true }
 * @returns {{ savedAt, restore, clear }}
 */
export function useAutosave(key, value, { delay = 800, enabled = true } = {}) {
  const storageKey = config.STORAGE_KEYS.AUTOSAVE_PREFIX + key;
  const [savedAt, setSavedAt] = useState(null);
  const first = useRef(true);

  useEffect(() => {
    if (!enabled) return;
    // Lewati simpan pada render pertama (mencegah menimpa draft dgn nilai awal kosong)
    if (first.current) {
      first.current = false;
      return;
    }
    const id = setTimeout(() => {
      storage.set(storageKey, value);
      setSavedAt(new Date());
    }, delay);
    return () => clearTimeout(id);
  }, [key, value, delay, enabled, storageKey]);

  return {
    savedAt,
    restore: () => storage.get(storageKey, null),
    clear: () => storage.remove(storageKey),
  };
}

export default useAutosave;
