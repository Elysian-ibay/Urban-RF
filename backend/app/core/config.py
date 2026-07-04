"""Konfigurasi aplikasi (dibaca dari .env via pydantic-settings)."""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    APP_NAME: str = "UrbanRF API"
    DEBUG: bool = True

    DATABASE_URL: str = "sqlite:///./urbanrf.db"

    SECRET_KEY: str = "ganti-dengan-kunci-rahasia-yang-aman"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    CORS_ORIGINS: str = "http://localhost:5173,http://localhost:4173"

    MODEL_PATH: str = "./app/ml/urbanrf_model.joblib"

    @property
    def cors_list(self) -> list[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]


settings = Settings()
