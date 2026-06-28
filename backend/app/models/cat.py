from sqlalchemy import Column, String, Integer, DateTime
from sqlalchemy.sql import func
from database import Base
import uuid

class CatCard(Base):
    __tablename__ = "cat_cards"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    rarity = Column(String, nullable=False)
    hp = Column(Integer, nullable=False)
    speed = Column(Integer, nullable=False)
    intelligence = Column(Integer, nullable=False)
    charisma = Column(Integer, nullable=False)
    energy = Column(Integer, nullable=False)
    ability = Column(String, nullable=False)
    description = Column(String, nullable=False)
    image_path = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
