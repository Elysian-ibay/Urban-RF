/** Utilitas format angka & teks. */

export const pct = (value, digits = 2) => `${(Number(value) * 100).toFixed(digits)}%`;

export const num = (value) => new Intl.NumberFormat('id-ID').format(Number(value) || 0);

export const initials = (name = '?') =>
  name
    .split(' ')
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();

export const classLabel = {
  0: 'Tidak Urbanisasi',
  1: 'Urbanisasi Menetap',
  2: 'Urbanisasi Fleksibel',
};
