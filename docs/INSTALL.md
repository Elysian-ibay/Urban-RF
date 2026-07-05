# Panduan Instalasi — UrbanRF

## Prasyarat
- **Node.js** ≥ 18 (frontend)
- **Python** ≥ 3.11 (backend, opsional pada tahap frontend-only)
- **Git**

## 1. Clone
```bash
git clone https://github.com/Elysian-ibay/Urban-RF.git
cd Urban-RF
```

## 2. Frontend (React + Vite)
```bash
cd frontend
npm install
cp .env.example .env.development     # Windows: copy .env.example .env.development
npm run dev
```
Buka `http://localhost:5173`.

Akun demo: `admin / admin123` atau `peneliti / peneliti123`.

> Secara default `VITE_USE_MOCK_DATA=true` → aplikasi berjalan penuh **tanpa backend** (mock JSON).

## 3. Backend (FastAPI) — opsional
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS/Linux
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 5000
```
- Swagger: `http://localhost:5000/docs`
- DB default: SQLite + auto-seed dari mock JSON.

### Menghubungkan Frontend ↔ Backend
Edit `frontend/.env.development`:
```
VITE_USE_MOCK_DATA=false
VITE_API_URL=http://localhost:5000/api
```
Jalankan ulang `npm run dev`.

## 4. Database (opsional, untuk MySQL/Postgres nyata)
Lihat [DATABASE.md](DATABASE.md) untuk menjalankan `schema.sql`, `seed.sql`, `dummy.sql`.

## Masalah Umum
| Masalah | Solusi |
|---------|--------|
| Port 5173 dipakai | `npm run dev -- --port 5174` |
| CORS error saat pakai backend | Pastikan origin frontend ada di `CORS_ORIGINS` (backend `.env`) |
| `bcrypt` gagal di Windows | `pip install bcrypt` versi terbaru, atau gunakan Python 3.11 |
