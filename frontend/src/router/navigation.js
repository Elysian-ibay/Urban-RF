/**
 * Definisi menu sidebar (satu sumber kebenaran untuk navigasi & guard peran).
 * `roles` kosong = semua peran boleh. Sesuaikan untuk membatasi menu per peran.
 */
export const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill', roles: [] },
  { to: '/responden', label: 'Data Responden', icon: 'bi-people-fill', roles: [] },
  { to: '/preprocessing', label: 'Preprocessing', icon: 'bi-sliders', roles: [] },
  { to: '/random-forest', label: 'Random Forest', icon: 'bi-diagram-3-fill', roles: [] },
  { to: '/prediksi', label: 'Hasil Prediksi', icon: 'bi-magic', roles: [] },
  { to: '/evaluasi', label: 'Evaluasi Model', icon: 'bi-graph-up-arrow', roles: [] },
  { to: '/laporan', label: 'Laporan', icon: 'bi-file-earmark-text-fill', roles: [] },
  { to: '/pengaturan', label: 'Pengaturan', icon: 'bi-gear-fill', roles: ['admin'] },
];

export default navigation;
