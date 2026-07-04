# Panduan Deployment — UrbanRF

Arsitektur produksi: **Frontend → Vercel**, **Backend → Railway**, **Database → Supabase (PostgreSQL)**.

```
[Vercel: React/Vite]  ──HTTPS──▶  [Railway: FastAPI]  ──▶  [Supabase: PostgreSQL]
```

File pendukung deploy sudah disiapkan:
- `frontend/vercel.json` — SPA rewrite (agar refresh di /dashboard tidak 404)
- `backend/Procfile` + `backend/.python-version` — start command Railway + Python 3.12
- `backend/requirements.txt` — sudah termasuk `psycopg[binary]` (driver Postgres)
- `database/supabase/install_supabase.sql` — schema + seed + dummy + reset sequence

---

## PRASYARAT — Push ke GitHub
Vercel & Railway deploy dari repo GitHub. Pastikan folder `Skripsi-UrbanRF` ada di satu repo GitHub.

```bash
cd Skripsi-UrbanRF
git init                     # jika belum jadi repo sendiri
git add .
git commit -m "UrbanRF: frontend + backend + database"
git branch -M main
git remote add origin https://github.com/<user>/skripsi-urbanrf.git
git push -u origin main
```
> Pastikan `.gitignore` mengecualikan `node_modules`, `.venv`, `.env`, `*.db` (sudah diset).

---

## 1️⃣ Database — Supabase
1. Buat akun & project baru di [supabase.com](https://supabase.com) (pilih region terdekat, mis. Singapore).
2. Simpan **Database Password** yang Anda buat.
3. Buka **SQL Editor** → **New query** → tempel seluruh isi
   [`database/supabase/install_supabase.sql`](../database/supabase/install_supabase.sql) → **Run**.
4. Cek **Table Editor** → tabel `respondents` berisi 120 baris.
5. Ambil connection string: **Project Settings → Database → Connection string → URI**.
   Bentuknya: `postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres`.
   > Untuk SQLAlchemy, ganti prefix menjadi `postgresql+psycopg://...`

---

## 2️⃣ Backend — Railway
1. Buat akun di [railway.app](https://railway.app) → **New Project → Deploy from GitHub repo** → pilih repo.
2. **Settings → Root Directory** = `backend`.
3. **Variables** (Environment):
   ```
   DATABASE_URL=postgresql+psycopg://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres
   SECRET_KEY=<isi-string-acak-panjang>
   ACCESS_TOKEN_EXPIRE_MINUTES=1440
   CORS_ORIGINS=https://<akan-diisi-domain-vercel>
   ```
   > `CORS_ORIGINS` diisi setelah tahu domain Vercel (langkah 3). Sementara boleh `*` lalu diperbaiki.
4. Start command sudah otomatis dari `Procfile`. Kalau perlu manual:
   `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Deploy → **Settings → Networking → Generate Domain**. Catat URL, mis.
   `https://urbanrf-backend-production.up.railway.app`.
6. Uji: buka `https://<url-railway>/api/health` → `{"status":"healthy"}` dan `/docs` (Swagger).

> Karena Supabase sudah berisi data (users ≠ kosong), backend **tidak** menjalankan auto-seed —
> data & password dari `install_supabase.sql` yang dipakai. Login: `admin/admin123`.

---

## 3️⃣ Frontend — Vercel
1. Buat akun di [vercel.com](https://vercel.com) → **Add New → Project** → import repo.
2. **Root Directory** = `frontend` (Vercel deteksi Vite otomatis).
3. **Environment Variables**:
   ```
   VITE_USE_MOCK_DATA=false
   VITE_API_URL=https://<url-railway>/api
   VITE_APP_MODE=production
   ```
4. **Deploy**. Catat domain, mis. `https://skripsi-urbanrf.vercel.app`.

---

## 4️⃣ Hubungkan CORS (penting!)
1. Kembali ke **Railway → Variables**, set:
   ```
   CORS_ORIGINS=https://skripsi-urbanrf.vercel.app
   ```
2. Railway auto-redeploy. (Boleh beberapa domain, pisahkan koma.)

---

## ✅ Checklist Pasca-Deploy
- [ ] `GET /api/health` → `{"status":"healthy"}`
- [ ] Buka domain Vercel → halaman Login muncul
- [ ] Login `admin / admin123` berhasil (tidak ada CORS error di Console)
- [ ] Dashboard memuat 120 responden dari API (bukan mock)
- [ ] Refresh di `/dashboard` tidak 404 (berkat `vercel.json`)
- [ ] Ganti `SECRET_KEY` & password akun demo untuk produksi nyata

## Urutan singkat
**Supabase (data) → Railway (dapat URL API) → Vercel (set `VITE_API_URL`, dapat domain) → update `CORS_ORIGINS` di Railway.**

## Troubleshooting
| Gejala | Penyebab & solusi |
|--------|-------------------|
| CORS error di browser | `CORS_ORIGINS` belum berisi domain Vercel → set & redeploy Railway |
| Login gagal (401) | Cek `VITE_API_URL` menunjuk `/api` yang benar; cek Supabase terisi |
| 404 saat refresh halaman | Pastikan `frontend/vercel.json` ter-deploy |
| Build backend gagal (wheel) | `.python-version` = 3.12 sudah diset; cek log Railway |
| DB connection error | Prefix harus `postgresql+psycopg://`, password benar, region aktif |
