# Setup MySQL — UrbanRF

- **Host:** `localhost`  •  **Port:** `3306`  •  **Nama database:** `urbanrf`

Ada 2 file:

| File | Isi |
|------|-----|
| `install_mysql.sql` | **All-in-one**: create database + tabel + seed + 120 dummy responden |
| `schema_mysql.sql` | Hanya struktur tabel (DDL) |

---

## Skenario A — Cepat lihat data di MySQL (phpMyAdmin / DBeaver / CLI)

Import satu file, langsung jadi beserta datanya:

```bash
mysql -u root -p < database/mysql/install_mysql.sql
```
> Windows (PowerShell): `Get-Content database/mysql/install_mysql.sql | mysql -u root -p`
> phpMyAdmin: menu **Import** → pilih `install_mysql.sql`.

Setelah itu cek: `USE urbanrf; SELECT COUNT(*) FROM respondents;` → **120**.

⚠️ **Catatan password:** kolom `password_hash` di seed berisi **placeholder**, jadi
login lewat backend **belum cocok** dengan skenario ini. Untuk login yang berfungsi,
pakai **Skenario B**.

---

## Skenario B — Pakai backend FastAPI + MySQL (login berfungsi)

Backend akan **membuat tabel & mengisi data otomatis** dengan hash password bcrypt yang benar.

1. Buat database kosong saja:
   ```sql
   CREATE DATABASE urbanrf CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Install driver MySQL untuk Python:
   ```bash
   cd backend
   pip install pymysql
   ```
3. Set `backend/.env`:
   ```
   DATABASE_URL=mysql+pymysql://root:PASSWORD@localhost:3306/urbanrf
   ```
4. Jalankan backend — tabel + seed (hash benar) dibuat otomatis:
   ```bash
   uvicorn app.main:app --reload --port 5000
   ```
5. Login: `admin / admin123` atau `peneliti / peneliti123`.

> Jangan jalankan `install_mysql.sql` lebih dulu pada skenario ini — kalau tabel `users`
> sudah terisi, auto-seed backend dilewati sehingga hash placeholder tetap terpakai.

---

## Reset ulang
`install_mysql.sql` sudah otomatis `DROP TABLE` di awal, jadi aman dijalankan berulang.
