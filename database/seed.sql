-- =============================================================================
-- UrbanRF — seed.sql  (data acuan: users, criteria, settings, training, evaluation)
-- Dihasilkan otomatis oleh database/generate-sql.mjs
-- Default password  admin: admin123  |  peneliti: peneliti123  (hash placeholder)
-- =============================================================================

-- users
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (1, 'Administrator', 'admin', 'admin@urbanrf.id', '$2b$12$YZmsbH2ObMYzfSdEkrweVuhgnaZ79QuUn4n24yxRp4J.EmQgk6DcW', 'admin', TRUE, '2024-01-10', '2024-06-20 09:15');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (2, 'Dr. Rahmawati', 'peneliti', 'peneliti@urbanrf.id', '$2b$12$1a37h8D6X7owITaZiRDJT.hUAOiAxnPRt5EsSiuYkDPzbWDAYWaDa', 'peneliti', TRUE, '2024-01-10', '2024-06-20 09:15');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (3, 'Yuni Utami', 'yuni.utami2', 'user2@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', TRUE, '2024-05-27', '2024-06-15 17:11');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (4, 'Indah Santoso', 'indah.santoso3', 'user3@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', FALSE, '2024-01-24', '2024-06-14 16:08');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (5, 'Reza Wulandari', 'reza.wulandari4', 'user4@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', TRUE, '2024-05-08', '2024-06-10 8:37');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (6, 'Deni Firmansyah', 'deni.firmansyah5', 'user5@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', TRUE, '2024-04-04', '2024-06-17 14:22');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (7, 'Sinta Susanto', 'sinta.susanto6', 'user6@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', FALSE, '2024-05-18', '2024-06-13 9:48');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (8, 'Yuni Nugroho', 'yuni.nugroho7', 'user7@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', TRUE, '2024-05-21', '2024-06-10 12:43');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (9, 'Fajar Setiawan', 'fajar.setiawan8', 'user8@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'admin', TRUE, '2024-01-28', '2024-06-12 13:47');
INSERT INTO users (id, name, username, email, password_hash, role, active, created_at, last_login) VALUES (10, 'Sinta Utami', 'sinta.utami9', 'user9@urbanrf.id', '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6', 'peneliti', FALSE, '2024-03-21', '2024-06-12 14:50');

-- criteria (fitur + importance sebagai weight)
INSERT INTO criteria (id, code, name, weight) VALUES (1, 'aspirasi_urbanisasi', 'Aspirasi Urbanisasi', 0.261);
INSERT INTO criteria (id, code, name, weight) VALUES (2, 'pendapatan', 'Pendapatan Keluarga', 0.214);
INSERT INTO criteria (id, code, name, weight) VALUES (3, 'kesempatan_kerja_desa', 'Kesempatan Kerja di Desa', 0.176);
INSERT INTO criteria (id, code, name, weight) VALUES (4, 'persepsi_peluang_kota', 'Persepsi Peluang Kota', 0.118);
INSERT INTO criteria (id, code, name, weight) VALUES (5, 'mobilitas_sosial', 'Mobilitas Sosial', 0.091);
INSERT INTO criteria (id, code, name, weight) VALUES (6, 'pendidikan', 'Pendidikan', 0.062);
INSERT INTO criteria (id, code, name, weight) VALUES (7, 'jaringan_sosial', 'Jaringan Sosial', 0.046);
INSERT INTO criteria (id, code, name, weight) VALUES (8, 'dukungan_lingkungan', 'Dukungan Lingkungan', 0.027);
INSERT INTO criteria (id, code, name, weight) VALUES (9, 'kepemilikan_aset', 'Kepemilikan Aset', 0.023);

-- system_settings
INSERT INTO system_settings (id, setting_key, setting_value) VALUES (1, 'default_theme', 'light');
INSERT INTO system_settings (id, setting_key, setting_value) VALUES (2, 'app_version', '1.0.0');
INSERT INTO system_settings (id, setting_key, setting_value) VALUES (3, 'split_ratio', '70');
INSERT INTO system_settings (id, setting_key, setting_value) VALUES (4, 'model_n_estimators', '100');
INSERT INTO system_settings (id, setting_key, setting_value) VALUES (5, 'model_max_depth', '10');

-- model_training + model_evaluation
INSERT INTO model_training (id, n_estimators, max_depth, min_samples_split, criterion, bootstrap, split_ratio, training_time, accuracy, trained_by, trained_at) VALUES (1, 100, 10, 2, 'gini', TRUE, 70, '0:00:03', 0.9444, 1, '2024-06-20 14:32');
INSERT INTO model_evaluation (id, training_id, accuracy, precision_score, recall_score, f1_score, roc_auc, confusion_matrix) VALUES (1, 1, 0.9444, 0.9372, 0.9318, 0.9344, 0.972, '{"labels":["Tidak Urbanisasi (0)","Urbanisasi Menetap (1)","Urbanisasi Fleksibel (2)"],"matrix":[[12,1,0],[0,14,1],[1,0,7]]}');
