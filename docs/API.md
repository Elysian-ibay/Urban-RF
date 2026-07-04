# API Reference — UrbanRF

Base URL: `http://localhost:5000/api` (dev) • dokumentasi interaktif: `/docs` (Swagger).

Autentikasi: header `Authorization: Bearer <token>` (didapat dari `/auth/login`).

---

## Auth

### POST `/auth/login`
```json
// request
{ "username": "admin", "password": "admin123" }
// response
{ "token": "eyJ...", "user": { "id": 1, "name": "Administrator", "role": "admin", ... } }
```

### GET `/auth/me`  🔒
Mengembalikan profil user dari token.

---

## Respondents

### GET `/respondents`
Query: `search`, `pendidikan`, `status_urbanisasi`, `dataset`, `sortBy`, `sortDir`, `page`, `pageSize`.
```json
{ "items": [ { "id": 1, "nama": "Andi Saputra", "status_label": "Urbanisasi Menetap", ... } ],
  "total": 120, "page": 1, "pageSize": 10, "totalPages": 12 }
```

### GET `/respondents/{id}` · POST `/respondents` · PUT `/respondents/{id}` · DELETE `/respondents/{id}`
CRUD standar. Body create/update mengikuti skema responden (nama, usia, 7 fitur skala 1–5, status_urbanisasi, dataset, dst).

---

## Dashboard

### GET `/dashboard`
```json
{
  "cards": { "total_responden": 120, "data_training": 84, "data_testing": 36, "accuracy": 0.9444 },
  "distribution": [ { "value": 0, "label": "Tidak Urbanisasi", "count": 40, "percentage": 33.3 } ],
  "latest": [ ... ],
  "evaluation": { "accuracy": 0.9444, "confusion_matrix": { ... } }
}
```

---

## Prediction & Training

### POST `/predict`
```json
// request (fitur skala 1..5)
{ "nama": "Budi", "aspirasi_urbanisasi": 5, "persepsi_peluang_kota": 4, "kesempatan_kerja_desa": 2, ... }
// response
{ "nama": "Budi", "predicted": 2, "predicted_label": "Urbanisasi Fleksibel",
  "confidence": 0.91, "probabilities": { "Tidak Urbanisasi": 0.04, "Urbanisasi Menetap": 0.05, "Urbanisasi Fleksibel": 0.91 } }
```

### GET `/predictions?limit=20`
Riwayat prediksi terbaru.

### POST `/train`
Body (opsional): `{ "n_estimators": 100, "max_depth": 10, "split_ratio": 70, "criterion": "gini", "bootstrap": true }`.
Melatih model Scikit-Learn dari data responden, menyimpan model + evaluasi. Mengembalikan ringkasan metrik + confusion matrix + feature importance.

---

## Evaluation

### GET `/evaluation`
Metrik terakhir: accuracy, precision, recall, f1_score, roc_auc, confusion_matrix, training_info.

### GET `/feature-importance`
```json
[ { "feature": "Aspirasi Urbanisasi", "key": "aspirasi_urbanisasi", "importance": 0.261 } ]
```

---

## Health
### GET `/health` → `{ "status": "healthy" }`

## Kesalahan Umum
| Kode | Arti |
|------|------|
| 401 | Token tidak ada/expired/invalid |
| 403 | Peran tidak diizinkan / akun nonaktif |
| 404 | Data tidak ditemukan |
| 422 | Validasi body gagal (Pydantic) |
