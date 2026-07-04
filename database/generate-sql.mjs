/**
 * Generator SQL untuk UrbanRF — membaca data mock frontend lalu menulis
 * seed.sql (data acuan) & dummy.sql (data contoh). Jalankan:
 *   node database/generate-sql.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MOCK = resolve(__dirname, '../frontend/src/assets/mock');
const read = (f) => JSON.parse(readFileSync(resolve(MOCK, f), 'utf8'));

const q = (v) => (v === null || v === undefined ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`);
const n = (v) => (v === null || v === undefined || v === '' ? 'NULL' : Number(v));
const b = (v) => (v ? 'TRUE' : 'FALSE');

const respondents = read('respondent.json');
const users = read('users.json');
const predictions = read('prediction.json');
const features = read('feature_importance.json');
const evaluation = read('evaluation.json');

// Hash bcrypt ASLI (cost 12). Default: admin->admin123, peneliti->peneliti123, lainnya->password.
const HASHES = {
  admin: '$2b$12$YZmsbH2ObMYzfSdEkrweVuhgnaZ79QuUn4n24yxRp4J.EmQgk6DcW',
  peneliti: '$2b$12$1a37h8D6X7owITaZiRDJT.hUAOiAxnPRt5EsSiuYkDPzbWDAYWaDa',
};
const DEFAULT_HASH = '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6'; // 'password'

// ---------- seed.sql ----------
let seed = `-- =============================================================================
-- UrbanRF — seed.sql  (data acuan: users, criteria, settings, training, evaluation)
-- Dihasilkan otomatis oleh database/generate-sql.mjs
-- Default password  admin: admin123  |  peneliti: peneliti123  (hash placeholder)
-- =============================================================================

-- users
`;
users.forEach((u) => {
  const h = HASHES[u.username] || DEFAULT_HASH;
  seed += `INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES `
    + `(${u.id}, ${q(u.name)}, ${q(u.username)}, ${q(u.email)}, ${q(h)}, ${q(u.role)}, ${b(u.active)}, ${q(u.created_at)}, ${q(u.last_login)});\n`;
});

seed += `\n-- criteria (fitur + importance sebagai weight)\n`;
features.forEach((f, i) => {
  seed += `INSERT INTO criteria (id, code, name, weight) VALUES (${i + 1}, ${q(f.key)}, ${q(f.feature)}, ${f.importance});\n`;
});

seed += `\n-- system_settings\n`;
const settings = [
  ['default_theme', 'light'],
  ['app_version', '1.0.0'],
  ['split_ratio', '70'],
  ['model_n_estimators', '100'],
  ['model_max_depth', '10'],
];
settings.forEach(([k, v], i) => {
  seed += `INSERT INTO system_settings (id, setting_key, setting_value) VALUES (${i + 1}, ${q(k)}, ${q(v)});\n`;
});

const ti = evaluation.training_info;
seed += `\n-- model_training + model_evaluation\n`;
seed += `INSERT INTO model_training (id, n_estimators, max_depth, min_samples_split, criterion, bootstrap, split_ratio, training_time, accuracy, trained_by, trained_at) VALUES `
  + `(1, ${ti.n_estimators}, ${ti.max_depth}, ${ti.min_samples_split}, ${q(ti.criterion)}, ${b(ti.bootstrap)}, 70, ${q(ti.training_time)}, ${evaluation.accuracy}, 1, ${q(ti.trained_at)});\n`;
seed += `INSERT INTO model_evaluation (id, training_id, accuracy, precision_score, recall_score, f1_score, roc_auc, confusion_matrix) VALUES `
  + `(1, 1, ${evaluation.accuracy}, ${evaluation.precision}, ${evaluation.recall}, ${evaluation.f1_score}, ${evaluation.roc_auc}, ${q(JSON.stringify(evaluation.confusion_matrix))});\n`;

writeFileSync(resolve(__dirname, 'seed.sql'), seed, 'utf8');
console.log('  ✓ seed.sql');

// ---------- dummy.sql ----------
let dummy = `-- =============================================================================
-- UrbanRF — dummy.sql  (data contoh: ${respondents.length} responden, ${predictions.length} prediksi)
-- Dihasilkan otomatis oleh database/generate-sql.mjs. Jalankan setelah seed.sql.
-- =============================================================================

-- respondents
`;
respondents.forEach((r) => {
  dummy += `INSERT INTO respondents (id, nama, jenis_kelamin, usia, pendidikan, pendapatan, pekerjaan, daerah_asal, `
    + `aspirasi_urbanisasi, kesempatan_kerja_desa, persepsi_peluang_kota, mobilitas_sosial, jaringan_sosial, dukungan_lingkungan, kepemilikan_aset, `
    + `status_urbanisasi, dataset, created_by, created_at) VALUES (`
    + `${r.id}, ${q(r.nama)}, ${q(r.jenis_kelamin)}, ${r.usia}, ${q(r.pendidikan)}, ${q(r.pendapatan)}, ${q(r.pekerjaan)}, ${q(r.daerah_asal)}, `
    + `${r.aspirasi_urbanisasi}, ${r.kesempatan_kerja_desa}, ${r.persepsi_peluang_kota}, ${r.mobilitas_sosial}, ${r.jaringan_sosial}, ${r.dukungan_lingkungan}, ${r.kepemilikan_aset}, `
    + `${r.status_urbanisasi}, ${q(r.dataset)}, 1, ${q(r.created_at)});\n`;
});

dummy += `\n-- predictions\n`;
predictions.forEach((p) => {
  const probs = p.probabilities;
  dummy += `INSERT INTO predictions (id, nama, predicted, predicted_label, confidence, prob_0, prob_1, prob_2, created_by, created_at) VALUES (`
    + `${p.id}, ${q(p.nama)}, ${p.predicted}, ${q(p.predicted_label)}, ${p.confidence}, `
    + `${n(probs['Tidak Urbanisasi'])}, ${n(probs['Urbanisasi Menetap'])}, ${n(probs['Urbanisasi Fleksibel'])}, 1, ${q(p.created_at)});\n`;
});

writeFileSync(resolve(__dirname, 'dummy.sql'), dummy, 'utf8');
console.log('  ✓ dummy.sql');
console.log('Selesai.');
