# UrbanRF — Database

Skema & data untuk UrbanRF. Ditulis dengan **SQL ANSI** agar kompatibel di
**MySQL** (local/DDEV) maupun **PostgreSQL/Supabase** (produksi).

> **Status:** _Belum dibangun._ Dijadwalkan pada **Batch 6**.

## Rencana Berkas

| Berkas | Isi |
|--------|-----|
| `schema.sql` | Definisi tabel (DDL) |
| `seed.sql` | Data awal (users, criteria, system_settings) |
| `dummy.sql` | Data contoh (≥100 responden, prediksi, dll) |
| `migration.sql` | Skrip migrasi bertahap |
| `ERD.md` | Entity Relationship Diagram |

## Rencana Tabel

`users`, `respondents`, `questionnaires`, `criteria`, `predictions`,
`model_training`, `model_evaluation`, `system_settings`, `activity_logs`.

## Catatan Kompatibilitas

- Hindari fitur khusus MySQL (mis. `AUTO_INCREMENT`); gunakan pendekatan yang
  mudah dipetakan ke `SERIAL`/`IDENTITY` di PostgreSQL.
- Tipe data dipilih yang tersedia di kedua RDBMS (`VARCHAR`, `INTEGER`,
  `NUMERIC`, `TIMESTAMP`, `BOOLEAN`).
