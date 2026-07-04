-- =============================================================================
-- UrbanRF — migration.sql
-- Skrip reset & migrasi awal. Menghapus tabel lama (urutan aman terhadap FK)
-- lalu memuat skema. Jalankan berurutan:
--   1) migration.sql   (reset struktur)
--   2) schema.sql      (buat tabel)   -- atau gabungkan lihat DATABASE.md
--   3) seed.sql        (data acuan)
--   4) dummy.sql       (data contoh)
--
-- ANSI, kompatibel MySQL 8+ & PostgreSQL/Supabase.
-- =============================================================================

DROP TABLE IF EXISTS activity_logs;
DROP TABLE IF EXISTS predictions;
DROP TABLE IF EXISTS model_evaluation;
DROP TABLE IF EXISTS model_training;
DROP TABLE IF EXISTS questionnaires;
DROP TABLE IF EXISTS respondents;
DROP TABLE IF EXISTS criteria;
DROP TABLE IF EXISTS system_settings;
DROP TABLE IF EXISTS users;

-- Setelah reset ini, jalankan schema.sql untuk membangun ulang seluruh tabel.
