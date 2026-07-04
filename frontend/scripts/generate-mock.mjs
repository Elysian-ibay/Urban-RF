/**
 * Generator data mock UrbanRF (deterministik).
 * Jalankan: node scripts/generate-mock.mjs
 * Output ditulis ke src/assets/mock/*.json
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '../src/assets/mock');
mkdirSync(OUT, { recursive: true });

// PRNG deterministik (mulberry32) agar output selalu sama.
let seed = 20240704;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const int = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const write = (name, data) => {
  writeFileSync(resolve(OUT, name), JSON.stringify(data, null, 2), 'utf8');
  console.log('  ✓', name, Array.isArray(data) ? `(${data.length})` : '');
};

const DEPAN = ['Andi', 'Budi', 'Citra', 'Deni', 'Eka', 'Fajar', 'Gita', 'Hadi', 'Indah', 'Joko',
  'Kartika', 'Lina', 'Maya', 'Nanda', 'Oki', 'Putri', 'Rizki', 'Sari', 'Tono', 'Umar',
  'Vina', 'Wawan', 'Yuni', 'Zaki', 'Bagus', 'Dewi', 'Reza', 'Nur', 'Aldi', 'Sinta'];
const BELAKANG = ['Saputra', 'Santoso', 'Lestari', 'Kurniawan', 'Wulandari', 'Pratama', 'Nugroho',
  'Anggraini', 'Wijaya', 'Purnama', 'Hidayat', 'Ramadhan', 'Maulana', 'Utami', 'Setiawan',
  'Rahayu', 'Firmansyah', 'Handayani', 'Susanto', 'Permata'];
const PENDIDIKAN = ['SMA/SMK', 'D3', 'S1'];
const PENDAPATAN = ['< 1 jt', '1 - 2 jt', '2 - 3 jt', '> 3 jt'];
const PEKERJAAN = ['Pelajar', 'Petani', 'Wiraswasta', 'Buruh', 'Karyawan Swasta', 'Belum Bekerja'];
const DAERAH = ['Kab. Bandung', 'Kab. Garut', 'Kab. Cianjur', 'Kab. Sukabumi', 'Kab. Tasikmalaya',
  'Kab. Ciamis', 'Kab. Kuningan', 'Kab. Majalengka'];
const KELAMIN = ['Laki-laki', 'Perempuan'];

const STATUS = [
  { value: 0, label: 'Tidak Urbanisasi' },
  { value: 1, label: 'Urbanisasi Menetap' },
  { value: 2, label: 'Urbanisasi Fleksibel' },
];

// 5 responden pertama dikunci agar cocok dengan desain referensi (dashboard).
const FIXED = [
  { nama: 'Andi Saputra', usia: 20, pendidikan: 'SMA/SMK', pendapatan: '2 - 3 jt', status: 1 },
  { nama: 'Budi Santoso', usia: 21, pendidikan: 'SMA/SMK', pendapatan: '1 - 2 jt', status: 0 },
  { nama: 'Citra Lestari', usia: 19, pendidikan: 'SMA/SMK', pendapatan: '< 1 jt', status: 2 },
  { nama: 'Deni Kurniawan', usia: 22, pendidikan: 'D3', pendapatan: '2 - 3 jt', status: 1 },
  { nama: 'Eka Wulandari', usia: 20, pendidikan: 'SMA/SMK', pendapatan: '1 - 2 jt', status: 0 },
];

const TOTAL = 120;
const respondents = [];
for (let i = 0; i < TOTAL; i++) {
  const f = FIXED[i];
  const nama = f ? f.nama : `${pick(DEPAN)} ${pick(BELAKANG)}`;
  const usia = f ? f.usia : int(18, 30);
  const pendidikan = f ? f.pendidikan : pick(PENDIDIKAN);
  const pendapatan = f ? f.pendapatan : pick(PENDAPATAN);

  // Fitur skala 1..5 (dipakai sebagai fitur Random Forest)
  const aspirasi_urbanisasi = int(1, 5);
  const kesempatan_kerja_desa = int(1, 5);
  const persepsi_peluang_kota = int(1, 5);
  const mobilitas_sosial = int(1, 5);
  const jaringan_sosial = int(1, 5);
  const dukungan_lingkungan = int(1, 5);
  const kepemilikan_aset = int(1, 5);

  // Aturan sederhana penentu label (agar semi-realistis bila tidak dikunci)
  let status;
  if (f) status = f.status;
  else {
    const skor = aspirasi_urbanisasi * 2 + persepsi_peluang_kota - kesempatan_kerja_desa;
    status = skor >= 9 ? 2 : skor >= 5 ? 1 : 0;
  }

  const day = String(int(1, 28)).padStart(2, '0');
  const month = String(int(1, 12)).padStart(2, '0');

  respondents.push({
    id: i + 1,
    nama,
    jenis_kelamin: pick(KELAMIN),
    usia,
    pendidikan,
    pendapatan,
    pekerjaan: pick(PEKERJAAN),
    daerah_asal: pick(DAERAH),
    aspirasi_urbanisasi,
    kesempatan_kerja_desa,
    persepsi_peluang_kota,
    mobilitas_sosial,
    jaringan_sosial,
    dukungan_lingkungan,
    kepemilikan_aset,
    status_urbanisasi: status,
    status_label: STATUS[status].label,
    dataset: i % 10 < 7 ? 'training' : 'testing', // 70 : 30
    foto: null,
    created_at: `2024-${month}-${day}`,
  });
}
write('respondent.json', respondents);

// Feature importance (sesuai desain referensi)
write('feature_importance.json', [
  { feature: 'Aspirasi Urbanisasi', key: 'aspirasi_urbanisasi', importance: 0.261 },
  { feature: 'Pendapatan Keluarga', key: 'pendapatan', importance: 0.214 },
  { feature: 'Kesempatan Kerja di Desa', key: 'kesempatan_kerja_desa', importance: 0.176 },
  { feature: 'Persepsi Peluang Kota', key: 'persepsi_peluang_kota', importance: 0.118 },
  { feature: 'Mobilitas Sosial', key: 'mobilitas_sosial', importance: 0.091 },
  { feature: 'Pendidikan', key: 'pendidikan', importance: 0.062 },
  { feature: 'Jaringan Sosial', key: 'jaringan_sosial', importance: 0.046 },
  { feature: 'Dukungan Lingkungan', key: 'dukungan_lingkungan', importance: 0.027 },
  { feature: 'Kepemilikan Aset', key: 'kepemilikan_aset', importance: 0.023 },
]);

// Evaluasi model
write('evaluation.json', {
  accuracy: 0.9444,
  precision: 0.9372,
  recall: 0.9318,
  f1_score: 0.9344,
  roc_auc: 0.972,
  confusion_matrix: {
    labels: ['Tidak Urbanisasi (0)', 'Urbanisasi Menetap (1)', 'Urbanisasi Fleksibel (2)'],
    matrix: [
      [12, 1, 0],
      [0, 14, 1],
      [1, 0, 7],
    ],
  },
  classification_report: [
    { label: 'Tidak Urbanisasi (0)', precision: 0.923, recall: 0.923, f1: 0.923, support: 13 },
    { label: 'Urbanisasi Menetap (1)', precision: 0.933, recall: 0.933, f1: 0.933, support: 15 },
    { label: 'Urbanisasi Fleksibel (2)', precision: 1.0, recall: 0.875, f1: 0.933, support: 8 },
  ],
  roc_curve: Array.from({ length: 11 }, (_, i) => {
    const fpr = i / 10;
    const tpr = Math.min(1, Math.sqrt(fpr) * 0.55 + fpr * 0.45 + (i === 10 ? 0 : 0.1));
    return { fpr: Number(fpr.toFixed(2)), tpr: Number(Math.min(1, tpr).toFixed(3)) };
  }),
  training_info: {
    algoritma: 'Random Forest',
    n_estimators: 100,
    max_depth: 10,
    min_samples_split: 2,
    bootstrap: true,
    criterion: 'gini',
    split_ratio: '70 : 30',
    training_time: '0:00:03',
    trained_at: '2024-06-20 14:32',
  },
});

// Users
const ROLES = ['admin', 'peneliti'];
const users = [];
const fixedUsers = [
  { name: 'Administrator', username: 'admin', email: 'admin@urbanrf.id', role: 'admin', password: 'admin123' },
  { name: 'Dr. Rahmawati', username: 'peneliti', email: 'peneliti@urbanrf.id', role: 'peneliti', password: 'peneliti123' },
];
fixedUsers.forEach((u, i) =>
  users.push({ id: i + 1, ...u, avatar: null, active: true, created_at: '2024-01-10', last_login: '2024-06-20 09:15' })
);
for (let i = fixedUsers.length; i < 10; i++) {
  const nama = `${pick(DEPAN)} ${pick(BELAKANG)}`;
  users.push({
    id: i + 1,
    name: nama,
    username: nama.toLowerCase().replace(/\s+/g, '.') + i,
    email: `user${i}@urbanrf.id`,
    role: pick(ROLES),
    password: 'password',
    avatar: null,
    active: rand() > 0.2,
    created_at: `2024-0${int(1, 5)}-${String(int(1, 28)).padStart(2, '0')}`,
    last_login: `2024-06-${int(10, 20)} ${int(8, 17)}:${String(int(0, 59)).padStart(2, '0')}`,
  });
}
write('users.json', users);

// Prediction history (20)
const predictions = [];
for (let i = 0; i < 20; i++) {
  const status = int(0, 2);
  const conf = int(78, 99);
  const probs = [0, 0, 0];
  probs[status] = conf / 100;
  const sisa = 1 - probs[status];
  const other = [0, 1, 2].filter((x) => x !== status);
  probs[other[0]] = Number((sisa * 0.6).toFixed(3));
  probs[other[1]] = Number((sisa * 0.4).toFixed(3));
  predictions.push({
    id: i + 1,
    nama: `${pick(DEPAN)} ${pick(BELAKANG)}`,
    usia: int(18, 30),
    pendidikan: pick(PENDIDIKAN),
    pendapatan: pick(PENDAPATAN),
    predicted: status,
    predicted_label: STATUS[status].label,
    confidence: conf / 100,
    probabilities: {
      'Tidak Urbanisasi': probs[0],
      'Urbanisasi Menetap': probs[1],
      'Urbanisasi Fleksibel': probs[2],
    },
    created_at: `2024-06-${int(10, 20)} ${int(8, 17)}:${String(int(0, 59)).padStart(2, '0')}`,
  });
}
write('prediction.json', predictions);

// Activity logs
const ACTIONS = [
  { action: 'login', desc: 'Masuk ke sistem', icon: 'bi-box-arrow-in-right' },
  { action: 'create_respondent', desc: 'Menambah data responden', icon: 'bi-person-plus' },
  { action: 'update_respondent', desc: 'Memperbarui data responden', icon: 'bi-pencil-square' },
  { action: 'delete_respondent', desc: 'Menghapus data responden', icon: 'bi-trash' },
  { action: 'train_model', desc: 'Melatih ulang model Random Forest', icon: 'bi-diagram-3' },
  { action: 'run_prediction', desc: 'Menjalankan prediksi baru', icon: 'bi-magic' },
  { action: 'export_report', desc: 'Mengekspor laporan PDF', icon: 'bi-filetype-pdf' },
  { action: 'change_theme', desc: 'Mengganti tema tampilan', icon: 'bi-palette' },
];
const logs = [];
for (let i = 0; i < 30; i++) {
  const a = pick(ACTIONS);
  const u = pick(users);
  logs.push({
    id: i + 1,
    user: u.name,
    role: u.role,
    action: a.action,
    description: a.desc,
    icon: a.icon,
    created_at: `2024-06-${int(10, 20)} ${String(int(8, 17)).padStart(2, '0')}:${String(int(0, 59)).padStart(2, '0')}`,
  });
}
logs.sort((x, y) => (x.created_at < y.created_at ? 1 : -1));
logs.forEach((l, i) => (l.id = i + 1));
write('activity_logs.json', logs);

console.log('Selesai. Mock data ditulis ke src/assets/mock/');
