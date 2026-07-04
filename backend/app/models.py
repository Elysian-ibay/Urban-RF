"""Model ORM SQLAlchemy — selaras dengan database/schema.sql."""
from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, Numeric, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base

# 7 fitur skala 1..5 yang dipakai model Random Forest
FEATURE_COLUMNS = [
    "aspirasi_urbanisasi", "kesempatan_kerja_desa", "persepsi_peluang_kota",
    "mobilitas_sosial", "jaringan_sosial", "dukungan_lingkungan", "kepemilikan_aset",
]

CLASS_LABELS = {0: "Tidak Urbanisasi", 1: "Urbanisasi Menetap", 2: "Urbanisasi Fleksibel"}


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    username: Mapped[str] = mapped_column(String(60), unique=True, index=True)
    email: Mapped[str] = mapped_column(String(160), unique=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(20), default="peneliti")
    avatar: Mapped[str | None] = mapped_column(Text, nullable=True)
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    last_login: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)


class Criteria(Base):
    __tablename__ = "criteria"
    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str] = mapped_column(String(60), unique=True)
    name: Mapped[str] = mapped_column(String(120))
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    weight: Mapped[float] = mapped_column(Numeric(6, 4), default=0)


class Respondent(Base):
    __tablename__ = "respondents"
    id: Mapped[int] = mapped_column(primary_key=True)
    nama: Mapped[str] = mapped_column(String(120))
    jenis_kelamin: Mapped[str] = mapped_column(String(15))
    usia: Mapped[int] = mapped_column(Integer)
    pendidikan: Mapped[str] = mapped_column(String(30))
    pendapatan: Mapped[str] = mapped_column(String(20))
    pekerjaan: Mapped[str | None] = mapped_column(String(60), nullable=True)
    daerah_asal: Mapped[str | None] = mapped_column(String(80), nullable=True)
    aspirasi_urbanisasi: Mapped[int] = mapped_column(Integer, default=3)
    kesempatan_kerja_desa: Mapped[int] = mapped_column(Integer, default=3)
    persepsi_peluang_kota: Mapped[int] = mapped_column(Integer, default=3)
    mobilitas_sosial: Mapped[int] = mapped_column(Integer, default=3)
    jaringan_sosial: Mapped[int] = mapped_column(Integer, default=3)
    dukungan_lingkungan: Mapped[int] = mapped_column(Integer, default=3)
    kepemilikan_aset: Mapped[int] = mapped_column(Integer, default=3)
    status_urbanisasi: Mapped[int] = mapped_column(Integer, default=0)
    dataset: Mapped[str] = mapped_column(String(10), default="training")
    foto: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    @property
    def status_label(self) -> str:
        return CLASS_LABELS.get(self.status_urbanisasi, "-")


class Prediction(Base):
    __tablename__ = "predictions"
    id: Mapped[int] = mapped_column(primary_key=True)
    respondent_id: Mapped[int | None] = mapped_column(ForeignKey("respondents.id"), nullable=True)
    nama: Mapped[str | None] = mapped_column(String(120), nullable=True)
    input_features: Mapped[str | None] = mapped_column(Text, nullable=True)
    predicted: Mapped[int] = mapped_column(Integer)
    predicted_label: Mapped[str] = mapped_column(String(40))
    confidence: Mapped[float] = mapped_column(Numeric(6, 4))
    prob_0: Mapped[float | None] = mapped_column(Numeric(6, 4), nullable=True)
    prob_1: Mapped[float | None] = mapped_column(Numeric(6, 4), nullable=True)
    prob_2: Mapped[float | None] = mapped_column(Numeric(6, 4), nullable=True)
    created_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())


class ModelTraining(Base):
    __tablename__ = "model_training"
    id: Mapped[int] = mapped_column(primary_key=True)
    n_estimators: Mapped[int] = mapped_column(Integer, default=100)
    max_depth: Mapped[int] = mapped_column(Integer, default=10)
    min_samples_split: Mapped[int] = mapped_column(Integer, default=2)
    criterion: Mapped[str] = mapped_column(String(20), default="gini")
    bootstrap: Mapped[bool] = mapped_column(Boolean, default=True)
    split_ratio: Mapped[int] = mapped_column(Integer, default=70)
    training_time: Mapped[str | None] = mapped_column(String(20), nullable=True)
    accuracy: Mapped[float | None] = mapped_column(Numeric(6, 4), nullable=True)
    trained_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    trained_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())


class ModelEvaluation(Base):
    __tablename__ = "model_evaluation"
    id: Mapped[int] = mapped_column(primary_key=True)
    training_id: Mapped[int | None] = mapped_column(ForeignKey("model_training.id"), nullable=True)
    accuracy: Mapped[float] = mapped_column(Numeric(6, 4))
    precision_score: Mapped[float] = mapped_column(Numeric(6, 4))
    recall_score: Mapped[float] = mapped_column(Numeric(6, 4))
    f1_score: Mapped[float] = mapped_column(Numeric(6, 4))
    roc_auc: Mapped[float | None] = mapped_column(Numeric(6, 4), nullable=True)
    confusion_matrix: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())


class SystemSetting(Base):
    __tablename__ = "system_settings"
    id: Mapped[int] = mapped_column(primary_key=True)
    setting_key: Mapped[str] = mapped_column(String(80), unique=True)
    setting_value: Mapped[str | None] = mapped_column(Text, nullable=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())


class ActivityLog(Base):
    __tablename__ = "activity_logs"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    action: Mapped[str] = mapped_column(String(60))
    description: Mapped[str] = mapped_column(String(255))
    icon: Mapped[str | None] = mapped_column(String(40), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
