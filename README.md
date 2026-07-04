# Skripsi UrbanRF — Sistem Klasifikasi Motif Urbanisasi Pemuda

Monorepo skripsi **UrbanRF**: aplikasi klasifikasi motif urbanisasi pemuda menggunakan algoritma **Random Forest**.

## Struktur Repositori

```
Skripsi-UrbanRF/
├── frontend/    React 18 + Vite + Tailwind (SPA)  → deploy Vercel
├── backend/     Python + FastAPI + Scikit-Learn    → deploy Railway   (Batch berikutnya)
├── database/    Schema/seed SQL (MySQL & Supabase/Postgres), ERD       (Batch 6)
├── docs/        Dokumentasi & master prompt
└── image/       Aset gambar / referensi desain
```

## Tech Stack

| Komponen | Teknologi | Deploy |
|----------|-----------|--------|
| Frontend | React 18, Vite, Tailwind CSS, Chart.js | Vercel |
| Backend | Python, FastAPI, Scikit-Learn (Random Forest) | Railway |
| Database | MySQL (local/DDEV) · PostgreSQL–Supabase (prod), SQL ANSI | Supabase |

## Mulai Cepat (Frontend)

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

Akun demo: `admin / admin123` (Admin) atau `peneliti / peneliti123` (Peneliti).

Detail arsitektur & fitur ada di [frontend/README.md](frontend/README.md).

## Status Pengembangan

- [x] **Batch 1** — Frontend: fondasi + Login + Dashboard
- [ ] **Batch 2** — Frontend: Data Responden (CRUD)
- [ ] **Batch 3–5** — Preprocessing, Random Forest, Prediksi, Evaluasi, Laporan, Pengaturan
- [ ] **Batch 6** — Database (schema/seed/ERD)
- [ ] Backend FastAPI + integrasi REST API

---

© UrbanRF — dibuat untuk keperluan skripsi.
