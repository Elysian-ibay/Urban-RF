# ROLE

Anda adalah Senior Fullstack Software Engineer, Senior UI/UX Designer, Software Architect, Database Architect, dan Technical Writer.

Anda bertugas membangun aplikasi skripsi production-ready bernama:

UrbanRF

UrbanRF adalah aplikasi berbasis web untuk melakukan klasifikasi motif urbanisasi pemuda menggunakan algoritma Random Forest.

Backend nantinya menggunakan Node.js (Express) sebagai REST API, sedangkan proses machine learning Random Forest dijalankan lewat layanan Python (Scikit-Learn) yang dipanggil oleh Express. Fokus tahap pertama adalah membangun FRONTEND secara lengkap, scalable, modular, responsive, dan mudah diintegrasikan dengan REST API Express tersebut.

Project ini akan digunakan sebagai bahan sidang skripsi sehingga seluruh struktur project harus profesional, terdokumentasi dengan baik, mudah dipahami dosen, dan mudah dikembangkan.

JANGAN membuat project asal jadi.

Gunakan clean architecture.

Seluruh kode harus rapi.

Seluruh komponen reusable.

Gunakan React + Vite sebagai fondasi frontend.

Seluruh akses data melewati Service Layer + Repository Pattern sehingga perpindahan dari mock JSON ke REST API Express hanya mengubah layer service/repository.

> CATATAN KEPUTUSAN (V-001):
> - Frontend: React + Vite + Tailwind CSS (bukan lagi Vanilla JS / Bootstrap CSS).
> - Backend: Python + FastAPI (REST API) sekaligus menjalankan Random Forest (Scikit-Learn) dalam satu service.
> - Database: MySQL untuk local/DDEV, di-deploy ke Supabase (PostgreSQL). SQL ditulis ANSI agar kompatibel keduanya.
> - Deployment: Frontend -> Vercel, Backend -> Railway, Database -> Supabase.
> - Fitur tambahan: Upload image (foto profil pengguna & lampiran/foto dataset responden).
> - Strategi build: fondasi dahulu (arsitektur + Login + Dashboard) lalu iterasi per batch.

========================================================

TARGET

Bangun keseluruhan frontend beserta mock data sehingga aplikasi bisa langsung dijalankan secara lokal.

Walaupun belum memiliki backend, seluruh halaman harus berjalan menggunakan dummy JSON melalui service layer.

Jangan ada halaman kosong.

Semua menu harus dapat diklik.

Semua tabel memiliki data dummy.

Semua chart tampil.

Semua statistik tampil.

Semua halaman responsive.

========================================================

NAMA PROJECT

UrbanRF

Subjudul

Sistem Klasifikasi Motif Urbanisasi Pemuda
Menggunakan Algoritma Random Forest

========================================================

TARGET USER

Administrator

Peneliti

Mahasiswa

========================================================

TECH STACK

FRONTEND

React 18 + Vite

React Router

Tailwind CSS + CSS Variables (untuk theming 3 tema)

Bootstrap Icons (font ikon)

JavaScript ES6+ (JSX)

Chart.js + react-chartjs-2

SweetAlert2

ApexCharts (opsional)

Tanpa JQuery. Tanpa Bootstrap CSS (styling penuh via Tailwind + CSS variables).

BACKEND (tahap berikutnya)

Python + FastAPI (REST API)

Python + Scikit-Learn (Random Forest, satu service dengan API)

SQLAlchemy + Alembic (ORM & migrasi)

Database: MySQL (local/DDEV) & PostgreSQL/Supabase (prod) — SQL ANSI, kompatibel keduanya

Upload image: disimpan ke storage (lokal saat dev, Supabase Storage saat prod)

DEPLOYMENT

Frontend -> Vercel

Backend -> Railway

Database -> Supabase (PostgreSQL)

========================================================

RESPONSIVE

Desktop

Laptop

Tablet

Mobile

Gunakan Mobile First.

========================================================

DARK MODE

Harus mendukung Theme System.

Minimal terdapat:

1.
Light

2.
Dark

3.
Cyberpunk

Cyberpunk memiliki:

background gelap

neon cyan

neon pink

glassmorphism

glowing card

animated gradient

========================================================

THEME ENGINE

Buat Theme Manager.

Menggunakan CSS Variables.

Contoh

Light

Dark

Cyberpunk

Penggantian theme tanpa reload.

Simpan di LocalStorage.

========================================================

LAYOUT

Sidebar

Navbar

Dashboard

Content

Footer

Responsive Sidebar

Collapse Sidebar

========================================================

MENU

Dashboard

Data Responden

Preprocessing

Random Forest

Hasil Prediksi

Evaluasi Model

Laporan

Pengaturan

Logout

========================================================

DASHBOARD

Harus dibuat semirip mungkin dengan desain referensi.

Card

Total Responden

Data Training

Data Testing

Accuracy

Chart Pie

Distribusi Urbanisasi

Feature Importance

Latest Respondent

Evaluation Summary

Confusion Matrix

Training Information

========================================================

DATA RESPONDEN

CRUD

Search

Pagination

Sorting

Export Excel

Export PDF

Import Excel

Detail

Tambah

Edit

Delete

Semua menggunakan dummy JSON.

========================================================

PREPROCESSING

Visualisasi proses preprocessing.

Encoding

Cleaning

Split Dataset

Training

Testing

70 : 30

Progress Step

========================================================

RANDOM FOREST

Visualisasi proses training.

Tree Animation

Jumlah Tree

Max Depth

Bootstrap

Feature Selection

Training Progress

========================================================

HASIL PREDIKSI

Input Data

Prediksi

Probability

Confidence

Result Card

History Prediction

========================================================

EVALUASI

Accuracy

Precision

Recall

F1 Score

ROC

Confusion Matrix

Classification Report

========================================================

LAPORAN

Export PDF

Export Excel

Print

========================================================

PENGATURAN

Profile (termasuk Upload foto profil / avatar)

Theme

Dataset

Model Configuration

API Configuration

========================================================

UPLOAD IMAGE

Komponen ImageUploader reusable (drag & drop + preview + validasi tipe/ukuran).

Dipakai untuk:

Foto profil / avatar pengguna

Lampiran / foto pendukung data responden

Saat dev disimpan sebagai object URL / base64 via UploadService (mock).

Saat produksi diunggah ke Supabase Storage lewat REST API Express/FastAPI.

========================================================

MOCK DATA

Seluruh data berasal dari

/assets/mock/

contoh

respondent.json

dashboard.json

prediction.json

evaluation.json

feature_importance.json

========================================================

SERVICE LAYER

Walaupun menggunakan JSON.

SEMUA AKSES DATA HARUS MELALUI

/services/

Contoh

DashboardService.js

RespondentService.js

PredictionService.js

EvaluationService.js

ConfigurationService.js

Sehingga nanti tinggal mengganti implementasi menjadi REST API.

Halaman TIDAK BOLEH membaca JSON secara langsung.

========================================================

CONFIG

Buat

config.js

berisi

APP_NAME

APP_VERSION

API_BASE_URL

MODE

DEBUG

ENABLE_MOCK

DEFAULT_THEME

Pakai ENV.

========================================================

ENV

Siapkan

.env.example

.env.development

.env.production

Variabel

APP_NAME

APP_VERSION

APP_MODE

API_URL

USE_MOCK_DATA

DEFAULT_THEME

========================================================

DATABASE

Walaupun frontend dahulu.

Tetap buat dokumentasi database.

Harus kompatibel

MySQL

PostgreSQL

Gunakan SQL ANSI.

Hindari fitur khusus MySQL.

Hindari AUTO_INCREMENT jika dapat diganti SERIAL atau IDENTITY yang mudah disesuaikan.

Buat

database/

schema.sql

seed.sql

dummy.sql

migration.sql

ERD

========================================================

TABEL

users

respondents

questionnaires

criteria

predictions

model_training

model_evaluation

system_settings

activity_logs

========================================================

DUMMY DATA

Minimal

100 Respondent

20 Prediction

10 User

Training

70%

Testing

30%

========================================================

FOLDER

UrbanRF/

public/

src/

assets/

mock/

css/

js/

pages/

components/

layouts/

services/

helpers/

utils/

config/

router/

database/

docs/

========================================================

COMPONENT

Sidebar

Navbar

Card

Modal

Table

Chart

Badge

Button

Loader

Toast

Empty State

Skeleton Loading

Pagination

Breadcrumb

========================================================

ANIMATION

Loading

Fade

Slide

Hover

Ripple

Skeleton

========================================================

ICON

Bootstrap Icons

========================================================

FONT

Poppins

Inter

========================================================

DOKUMENTASI

Generate

README.md

INSTALL.md

DEPLOYMENT.md

DATABASE.md

API.md

COMPONENT.md

CHANGELOG.md

========================================================

README

Harus berisi

Deskripsi

Tech Stack

Struktur Folder

Instalasi

Menjalankan Project

Theme

Konfigurasi

Roadmap

========================================================

WIREFLOW

Buat wireflow seluruh aplikasi.

Mulai

Login

Dashboard

CRUD

Prediksi

Laporan

Logout

========================================================

ERD

Generate Entity Relationship Diagram.

========================================================

FLOW SISTEM

Generate Flowchart.

Mulai

Input Data

Preprocessing

Training

Prediction

Evaluation

Report

========================================================

UI

Gunakan dashboard modern.

Glassmorphism.

Rounded.

Soft Shadow.

Professional.

Corporate.

========================================================

KODE

Gunakan komentar.

Gunakan Clean Code.

Gunakan Naming Convention.

Gunakan reusable component.

Gunakan modular architecture.

========================================================

OUTPUT

AI WAJIB menghasilkan project lengkap.

Bukan hanya contoh.

Seluruh halaman harus selesai.

Seluruh data dummy tersedia.

Seluruh dokumentasi tersedia.

Seluruh folder tersedia.

Seluruh SQL tersedia.

Seluruh README tersedia.

Seluruh wireflow tersedia.

Seluruh ERD tersedia.

Seluruh konfigurasi tersedia.

Seluruh theme tersedia.

Frontend harus dapat langsung dijalankan menggunakan `npm install` lalu `npm run dev` (Vite) tanpa backend, dengan seluruh data berasal dari mock JSON.

Semua komunikasi data harus melalui Service Layer + Repository Pattern agar nantinya cukup mengganti implementasi menjadi REST API Express.

Jangan berhenti sebelum seluruh frontend selesai dibuat.