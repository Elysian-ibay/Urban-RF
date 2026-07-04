import { RespondentService } from './RespondentService.js';
import { PredictionService } from './PredictionService.js';

/**
 * GlobalSearchService — pencarian lintas-modul untuk kotak search di navbar.
 * Menggabungkan hasil dari responden, prediksi, dan menu navigasi statis.
 */
const NAV_ITEMS = [
  { type: 'Halaman', label: 'Dashboard', to: '/dashboard', icon: 'bi-grid-1x2' },
  { type: 'Halaman', label: 'Data Responden', to: '/responden', icon: 'bi-people' },
  { type: 'Halaman', label: 'Preprocessing', to: '/preprocessing', icon: 'bi-sliders' },
  { type: 'Halaman', label: 'Random Forest', to: '/random-forest', icon: 'bi-diagram-3' },
  { type: 'Halaman', label: 'Hasil Prediksi', to: '/prediksi', icon: 'bi-magic' },
  { type: 'Halaman', label: 'Evaluasi Model', to: '/evaluasi', icon: 'bi-graph-up' },
  { type: 'Halaman', label: 'Laporan', to: '/laporan', icon: 'bi-file-earmark-text' },
  { type: 'Halaman', label: 'Pengaturan', to: '/pengaturan', icon: 'bi-gear' },
];

export const GlobalSearchService = {
  async search(query) {
    const q = (query || '').trim().toLowerCase();
    if (q.length < 2) return [];

    const pages = NAV_ITEMS.filter((n) => n.label.toLowerCase().includes(q)).slice(0, 4);

    const [{ items: resp }, { items: preds }] = await Promise.all([
      RespondentService.query({ search: q, pageSize: 4, page: 1 }),
      PredictionService.history({ search: q, pageSize: 3, page: 1 }),
    ]);

    return [
      ...pages,
      ...resp.map((r) => ({
        type: 'Responden',
        label: r.nama,
        sub: `${r.pendidikan} • ${r.status_label}`,
        to: `/responden?focus=${r.id}`,
        icon: 'bi-person',
      })),
      ...preds.map((p) => ({
        type: 'Prediksi',
        label: p.nama,
        sub: p.predicted_label,
        to: '/prediksi',
        icon: 'bi-magic',
      })),
    ];
  },
};

export default GlobalSearchService;
