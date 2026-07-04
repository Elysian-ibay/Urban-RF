-- UrbanRF — Schema MySQL (DDL saja). Untuk MySQL 8+ / MariaDB 10.5+.
-- Jalankan setelah: CREATE DATABASE urbanrf; USE urbanrf;

-- Semua tipe lain (VARCHAR, INTEGER, NUMERIC, BOOLEAN, TEXT, TIMESTAMP) portabel.
-- =============================================================================

-- ---------- users ----------
CREATE TABLE users (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(120)  NOT NULL,
    username      VARCHAR(60)   NOT NULL UNIQUE,
    email         VARCHAR(160)  NOT NULL UNIQUE,
    password_hash VARCHAR(255)  NOT NULL,
    role          VARCHAR(20)   NOT NULL DEFAULT 'peneliti',   -- admin | peneliti
    avatar        TEXT,
    active        BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_login    TIMESTAMP
);

-- ---------- criteria (fitur / kriteria penilaian) ----------
CREATE TABLE criteria (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    code        VARCHAR(60)   NOT NULL UNIQUE,   -- mis. aspirasi_urbanisasi
    name        VARCHAR(120)  NOT NULL,
    description TEXT,
    weight      NUMERIC(6,4)  NOT NULL DEFAULT 0  -- importance
);

-- ---------- respondents ----------
CREATE TABLE respondents (
    id                    INT AUTO_INCREMENT PRIMARY KEY,
    nama                  VARCHAR(120) NOT NULL,
    jenis_kelamin         VARCHAR(15)  NOT NULL,
    usia                  INTEGER      NOT NULL,
    pendidikan            VARCHAR(30)  NOT NULL,
    pendapatan            VARCHAR(20)  NOT NULL,
    pekerjaan             VARCHAR(60),
    daerah_asal           VARCHAR(80),
    aspirasi_urbanisasi   INTEGER      NOT NULL DEFAULT 3,
    kesempatan_kerja_desa INTEGER      NOT NULL DEFAULT 3,
    persepsi_peluang_kota INTEGER      NOT NULL DEFAULT 3,
    mobilitas_sosial      INTEGER      NOT NULL DEFAULT 3,
    jaringan_sosial       INTEGER      NOT NULL DEFAULT 3,
    dukungan_lingkungan   INTEGER      NOT NULL DEFAULT 3,
    kepemilikan_aset      INTEGER      NOT NULL DEFAULT 3,
    status_urbanisasi     INTEGER      NOT NULL DEFAULT 0,  -- 0,1,2 (label target)
    dataset               VARCHAR(10)  NOT NULL DEFAULT 'training', -- training | testing
    foto                  TEXT,
    created_by            INTEGER,
    created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_resp_user FOREIGN KEY (created_by) REFERENCES users (id)
);

-- ---------- questionnaires (jawaban responden per kriteria) ----------
CREATE TABLE questionnaires (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    respondent_id INTEGER NOT NULL,
    criteria_id   INTEGER NOT NULL,
    value         INTEGER NOT NULL,   -- skala 1..5
    CONSTRAINT fk_q_resp     FOREIGN KEY (respondent_id) REFERENCES respondents (id) ON DELETE CASCADE,
    CONSTRAINT fk_q_criteria FOREIGN KEY (criteria_id)   REFERENCES criteria (id)
);

-- ---------- model_training ----------
CREATE TABLE model_training (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    n_estimators      INTEGER      NOT NULL DEFAULT 100,
    max_depth         INTEGER      NOT NULL DEFAULT 10,
    min_samples_split INTEGER      NOT NULL DEFAULT 2,
    criterion         VARCHAR(20)  NOT NULL DEFAULT 'gini',
    bootstrap         BOOLEAN      NOT NULL DEFAULT TRUE,
    split_ratio       INTEGER      NOT NULL DEFAULT 70,
    training_time     VARCHAR(20),
    accuracy          NUMERIC(6,4),
    trained_by        INTEGER,
    trained_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_train_user FOREIGN KEY (trained_by) REFERENCES users (id)
);

-- ---------- model_evaluation ----------
CREATE TABLE model_evaluation (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    training_id      INTEGER,
    accuracy         NUMERIC(6,4) NOT NULL,
    precision_score  NUMERIC(6,4) NOT NULL,
    recall_score     NUMERIC(6,4) NOT NULL,
    f1_score         NUMERIC(6,4) NOT NULL,
    roc_auc          NUMERIC(6,4),
    confusion_matrix TEXT,          -- JSON: {"labels":[...],"matrix":[[...]]}
    created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_eval_train FOREIGN KEY (training_id) REFERENCES model_training (id) ON DELETE SET NULL
);

-- ---------- predictions ----------
CREATE TABLE predictions (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    respondent_id   INTEGER,
    nama            VARCHAR(120),
    input_features  TEXT,           -- JSON fitur input
    predicted       INTEGER      NOT NULL,
    predicted_label VARCHAR(40)  NOT NULL,
    confidence      NUMERIC(6,4) NOT NULL,
    prob_0          NUMERIC(6,4),
    prob_1          NUMERIC(6,4),
    prob_2          NUMERIC(6,4),
    created_by      INTEGER,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pred_resp FOREIGN KEY (respondent_id) REFERENCES respondents (id) ON DELETE SET NULL,
    CONSTRAINT fk_pred_user FOREIGN KEY (created_by)    REFERENCES users (id)
);

-- ---------- system_settings ----------
CREATE TABLE system_settings (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    setting_key   VARCHAR(80) NOT NULL UNIQUE,
    setting_value TEXT,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ---------- activity_logs ----------
CREATE TABLE activity_logs (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INTEGER,
    action      VARCHAR(60)  NOT NULL,
    description VARCHAR(255) NOT NULL,
    icon        VARCHAR(40),
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_log_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
);

-- ---------- Index bantu ----------
CREATE INDEX idx_resp_status  ON respondents (status_urbanisasi);
CREATE INDEX idx_resp_dataset ON respondents (dataset);
CREATE INDEX idx_pred_created ON predictions (created_at);
CREATE INDEX idx_log_created  ON activity_logs (created_at);
