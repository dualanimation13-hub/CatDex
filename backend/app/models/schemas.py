from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class CatCardBase(BaseModel):
    name: str
    rarity: str
    hp: int
    speed: int
    intelligence: int
    charisma: int
    energy: int
    ability: str
    description: str
    image_path: str

class CatCardCreate(CatCardBase):
    pass

class CatCardSchema(CatCardBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True
