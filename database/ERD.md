# Entity Relationship Diagram — UrbanRF

Diagram relasi antar tabel database UrbanRF. Render otomatis di GitHub/VS Code (Mermaid).

```mermaid
erDiagram
    users ||--o{ respondents      : "membuat"
    users ||--o{ predictions      : "menjalankan"
    users ||--o{ model_training   : "melatih"
    users ||--o{ activity_logs    : "melakukan"
    respondents ||--o{ questionnaires : "menjawab"
    criteria    ||--o{ questionnaires : "dinilai"
    respondents ||--o{ predictions     : "diprediksi"
    model_training ||--o| model_evaluation : "dievaluasi"

    users {
        int id PK
        varchar name
        varchar username UK
        varchar email UK
        varchar password_hash
        varchar role "admin | peneliti"
        text avatar
        boolean active
        timestamp created_at
        timestamp last_login
    }

    respondents {
        int id PK
        varchar nama
        varchar jenis_kelamin
        int usia
        varchar pendidikan
        varchar pendapatan
        varchar pekerjaan
        varchar daerah_asal
        int aspirasi_urbanisasi
        int kesempatan_kerja_desa
        int persepsi_peluang_kota
        int mobilitas_sosial
        int jaringan_sosial
        int dukungan_lingkungan
        int kepemilikan_aset
        int status_urbanisasi "0 | 1 | 2"
        varchar dataset "training | testing"
        text foto
        int created_by FK
        timestamp created_at
    }

    criteria {
        int id PK
        varchar code UK
        varchar name
        text description
        numeric weight "feature importance"
    }

    questionnaires {
        int id PK
        int respondent_id FK
        int criteria_id FK
        int value "skala 1..5"
    }

    predictions {
        int id PK
        int respondent_id FK
        varchar nama
        text input_features "JSON"
        int predicted
        varchar predicted_label
        numeric confidence
        numeric prob_0
        numeric prob_1
        numeric prob_2
        int created_by FK
        timestamp created_at
    }

    model_training {
        int id PK
        int n_estimators
        int max_depth
        int min_samples_split
        varchar criterion
        boolean bootstrap
        int split_ratio
        varchar training_time
        numeric accuracy
        int trained_by FK
        timestamp trained_at
    }

    model_evaluation {
        int id PK
        int training_id FK
        numeric accuracy
        numeric precision_score
        numeric recall_score
        numeric f1_score
        numeric roc_auc
        text confusion_matrix "JSON"
        timestamp created_at
    }

    system_settings {
        int id PK
        varchar setting_key UK
        text setting_value
        timestamp updated_at
    }

    activity_logs {
        int id PK
        int user_id FK
        varchar action
        varchar description
        varchar icon
        timestamp created_at
    }
```

## Ringkasan Relasi

| Relasi | Kardinalitas | Keterangan |
|--------|--------------|------------|
| users → respondents | 1 : N | Seorang user mendata banyak responden |
| respondents → questionnaires | 1 : N | Satu responden punya banyak jawaban kriteria |
| criteria → questionnaires | 1 : N | Satu kriteria dinilai banyak responden |
| respondents → predictions | 1 : N | Satu responden bisa diprediksi berkali-kali |
| model_training → model_evaluation | 1 : 1 | Setiap pelatihan menghasilkan satu evaluasi |
| users → activity_logs | 1 : N | Setiap aktivitas user tercatat |
