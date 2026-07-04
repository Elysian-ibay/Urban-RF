# UrbanRF — Backend (Python + FastAPI)

REST API untuk UrbanRF sekaligus menjalankan model **Random Forest** (Scikit-Learn).

> **Status:** ✅ Scaffold **runnable**. Default memakai **SQLite** (jalan tanpa setup DB)
> dan **auto-seed** dari mock JSON frontend saat pertama dijalankan.

## Menjalankan

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env          # Windows: copy .env.example .env

uvicorn app.main:app --reload --port 5000
```

- API root: `http://localhost:5000/`
- **Swagger docs**: `http://localhost:5000/docs`
- Saat start pertama: tabel dibuat + data di-seed otomatis (120 responden, 10 user, evaluasi).

### Hubungkan ke frontend
Di `frontend/.env.development` set:
```
VITE_USE_MOCK_DATA=false
VITE_API_URL=http://localhost:5000/api
```

## Endpoint Utama

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| POST | `/api/auth/login` | Login (JWT). admin/admin123 • peneliti/peneliti123 |
| GET | `/api/auth/me` | Profil user (butuh Bearer token) |
| GET/POST/PUT/DELETE | `/api/respondents` | CRUD responden (search/sort/filter/paginate) |
| GET | `/api/dashboard` | Ringkasan dashboard |
| POST | `/api/predict` | Prediksi Random Forest |
| GET | `/api/predictions` | Riwayat prediksi |
| POST | `/api/train` | Latih ulang model (Scikit-Learn) |
| GET | `/api/evaluation` | Metrik evaluasi |
| GET | `/api/feature-importance` | Feature importance |
| GET | `/api/health` | Health check |

## Struktur

```
backend/
├── app/
│   ├── main.py              # entrypoint FastAPI + CORS + lifespan
│   ├── seed.py             # auto-seed dari mock JSON
│   ├── deps.py             # dependency auth (JWT Bearer)
│   ├── models.py           # ORM SQLAlchemy (selaras database/schema.sql)
│   ├── schemas.py          # Pydantic
│   ├── core/               # config, database, security (JWT + bcrypt)
│   ├── api/                # routers: auth, respondents, dashboard, predictions, evaluation
│   └── ml/random_forest.py # training/predict/evaluate Scikit-Learn
├── requirements.txt
└── .env.example
```

## Database

- **Dev**: SQLite (`urbanrf.db`) — otomatis.
- **MySQL local**: `DATABASE_URL=mysql+pymysql://user:pass@localhost:3306/urbanrf` (butuh `pip install pymysql`).
- **Supabase/Postgres**: `DATABASE_URL=postgresql+psycopg://...` (butuh `pip install psycopg[binary]`).
- Skema & seed SQL manual tersedia di [`../database/`](../database/).

## Deploy (Railway)
Set env `DATABASE_URL` (Supabase), `SECRET_KEY`, `CORS_ORIGINS` (domain Vercel).
Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
