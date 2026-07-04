/** Kumpulan validator sederhana untuk form. Mengembalikan pesan error atau null. */

export const required = (label = 'Field') => (v) =>
  v === undefined || v === null || String(v).trim() === '' ? `${label} wajib diisi.` : null;

export const minLength = (n, label = 'Field') => (v) =>
  String(v ?? '').length < n ? `${label} minimal ${n} karakter.` : null;

export const numberRange = (min, max, label = 'Nilai') => (v) => {
  const n = Number(v);
  if (Number.isNaN(n)) return `${label} harus berupa angka.`;
  if (n < min || n > max) return `${label} harus antara ${min}–${max}.`;
  return null;
};

export const email = (v) =>
  v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Format email tidak valid.' : null;

/**
 * validate — jalankan sekumpulan aturan pada objek nilai.
 * @param {object} values
 * @param {Record<string, Function[]>} rules
 * @returns {{ valid: boolean, errors: object }}
 */
export function validate(values, rules) {
  const errors = {};
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      const err = rule(values[field]);
      if (err) {
        errors[field] = err;
        break;
      }
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
