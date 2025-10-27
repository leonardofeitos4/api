from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text
from datetime import datetime
from database import Base

class Indicator(Base):
    __tablename__ = "indicators"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    value = Column(String, nullable=False)
    unit = Column(String)
    change = Column(String)
    positive = Column(Boolean, default=True)
    source = Column(String)
    color = Column(String, default="bg-blue-500")
    category = Column(String, nullable=False)
    description = Column(Text)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=True)