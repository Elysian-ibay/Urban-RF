# UrbanRF — Sistem Klasifikasi Motif Urbanisasi Pemuda

Aplikasi web untuk mengklasifikasikan **motif urbanisasi pemuda** menggunakan algoritma **Random Forest**. Dibangun sebagai bahan skripsi dengan arsitektur modular, siap integrasi backend.

> **Status:** Frontend **Batch 1** — fondasi arsitektur + **Login** + **Dashboard** (lengkap & berjalan). Menu lain sudah tampil dengan halaman placeholder rapi dan dibangun pada batch berikutnya.

---

## ✨ Fitur (Batch 1)

- 🔐 **Login & Role** (Admin / Peneliti) — autentikasi mock + route guard per peran
- 📊 **Dashboard interaktif** — kartu statistik, pie distribusi, feature importance (animasi), tabel responden terbaru, evaluasi + confusion matrix + training info
- 🌓 **Theme Switcher** — Light / Dark / **Cyberpunk** (neon + glassmorphism), tanpa reload, tersimpan di localStorage
- 🔔 **Notifikasi** — Toast ringan + dialog SweetAlert2
- 📜 **Audit Log** — setiap aksi tercatat (dropdown notifikasi navbar)
- 🔎 **Global Search** — pencarian lintas modul (halaman, responden, prediksi)
- 🎛️ **Filter Dashboard** — semua / training / testing
- 🖼️ **Upload Image** — komponen `ImageUploader` reusable (drag & drop + preview)
- 💾 **Auto-save** util & **validators** siap untuk form (Batch 2)
- 📱 **PWA** — installable (manifest + service worker)
- 🔄 **Service Layer + Repository Pattern** — pindah mock → REST cukup ubah 1 flag

## 🧱 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18 + Vite, Tailwind CSS, React Router |
| Chart | Chart.js + react-chartjs-2 |
| Dialog | SweetAlert2 |
| Ikon / Font | Bootstrap Icons, Poppins + Inter |
| Backend (nanti) | Python + FastAPI + Scikit-Learn |
| Database | MySQL (local) / PostgreSQL–Supabase (prod), SQL ANSI |
| Deploy | Frontend → Vercel, Backend → Railway, DB → Supabase |

## 🚀 Menjalankan

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Login dengan akun demo:

| Peran | Username | Password |
|-------|----------|----------|
| Admin | `admin` | `admin123` |
| Peneliti | `peneliti` | `peneliti123` |

Build produksi: `npm run build` lalu `npm run preview`.

## 📁 Struktur Folder

```
src/
  config/         Konfigurasi (config.js membaca VITE_* env)
  core/           Context global: Theme, Auth, Toast
  router/         Definisi navigasi + ProtectedRoute (guard)
  repositories/   BaseRepository, MockRepository, HttpRepository, factory
  services/       Auth, Dashboard, Respondent, Prediction, Evaluation,
                  Configuration, Audit, Upload, GlobalSearch
  components/
    ui/           Card, StatCard, Badge, Loader, Skeleton, EmptyState,
                  ThemeSwitcher, ImageUploader, ToastViewport, Breadcrumb, PageHeader
    layout/       Sidebar, Navbar, GlobalSearch
    charts/       Registrasi Chart.js + helper warna tema
  layouts/        AppLayout (sidebar + navbar + konten + footer)
  pages/          Login, Dashboard, ComingSoon, NotFound
  helpers/        storage, format
  utils/          debounce, autosave, validators
  assets/
    css/          index.css (Tailwind + 3 tema via CSS variables)
    mock/         Data JSON (responden, users, evaluasi, dll)
```

## 🔌 Arsitektur Data (mock → REST)

Komponen **tidak pernah** membaca JSON langsung. Alur data:

```
Page/Component → Service → createRepository() → Mock/Http Repository → Data
```

Untuk beralih ke backend Express/FastAPI: set `VITE_USE_MOCK_DATA=false` di `.env` — seluruh service otomatis memakai `HttpRepository` ke `VITE_API_URL`.

## ⚙️ Konfigurasi (.env)

Salin `.env.example` → `.env.development`. Variabel utama:

| Variabel | Fungsi |
|----------|--------|
| `VITE_APP_NAME` | Nama aplikasi |
| `VITE_API_URL` | Base URL REST API (backend) |
| `VITE_USE_MOCK_DATA` | `true` = mock JSON, `false` = REST API |
| `VITE_DEFAULT_THEME` | Tema awal (light/dark/cyberpunk) |

## 🗺️ Roadmap

- [x] **Batch 1** — Fondasi + Login + Dashboard
- [ ] **Batch 2** — Data Responden (CRUD, DataTable, import/export, upload foto)
- [ ] **Batch 3** — Preprocessing + Random Forest (visualisasi training)
- [ ] **Batch 4** — Hasil Prediksi + Evaluasi (ROC, classification report)
- [ ] **Batch 5** — Laporan + Pengaturan + Audit Log page
- [ ] **Batch 6** — Database (schema/seed ANSI) + ERD + dokumentasi lengkap
- [ ] Backend FastAPI + integrasi REST

---

© UrbanRF — dibuat untuk keperluan skripsi.
