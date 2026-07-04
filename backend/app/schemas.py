"""Skema Pydantic untuk request/response API."""
from datetime import datetime

from pydantic import BaseModel, ConfigDict


# ---------- Auth ----------
class LoginRequest(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    username: str
    email: str
    role: str
    avatar: str | None = None


class LoginResponse(BaseModel):
    token: str
    user: UserOut


# ---------- Respondent ----------
class RespondentBase(BaseModel):
    nama: str
    jenis_kelamin: str = "Laki-laki"
    usia: int = 20
    pendidikan: str = "SMA/SMK"
    pendapatan: str = "1 - 2 jt"
    pekerjaan: str | None = None
    daerah_asal: str | None = None
    aspirasi_urbanisasi: int = 3
    kesempatan_kerja_desa: int = 3
    persepsi_peluang_kota: int = 3
    mobilitas_sosial: int = 3
    jaringan_sosial: int = 3
    dukungan_lingkungan: int = 3
    kepemilikan_aset: int = 3
    status_urbanisasi: int = 0
    dataset: str = "training"
    foto: str | None = None


class RespondentCreate(RespondentBase):
    pass


class RespondentOut(RespondentBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    status_label: str | None = None
    created_at: datetime | None = None


class RespondentPage(BaseModel):
    items: list[RespondentOut]
    total: int
    page: int
    pageSize: int
    totalPages: int


# ---------- Prediction ----------
class PredictRequest(BaseModel):
    nama: str | None = "Anonim"
    aspirasi_urbanisasi: int = 3
    kesempatan_kerja_desa: int = 3
    persepsi_peluang_kota: int = 3
    mobilitas_sosial: int = 3
    jaringan_sosial: int = 3
    dukungan_lingkungan: int = 3
    kepemilikan_aset: int = 3
    usia: int | None = None
    pendidikan: str | None = None
    pendapatan: str | None = None


class PredictResponse(BaseModel):
    nama: str
    predicted: int
    predicted_label: str
    confidence: float
    probabilities: dict[str, float]
