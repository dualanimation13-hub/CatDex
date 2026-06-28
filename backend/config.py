from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    mistral_api_key: str = ""
    locate_anything_url: str = "http://localhost:8080"
    postgres_user: str = "catdex_user"
    postgres_password: str = "catdex_password"
    postgres_db: str = "catdex"
    database_url: str = "postgresql://catdex_user:catdex_password@localhost:5432/catdex"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding='utf-8', extra='ignore')

settings = Settings()
