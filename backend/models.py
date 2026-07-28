from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)

class ClinicalInput(Base):
    __tablename__ = "clinical_inputs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True) 
    raw_text = Column(Text)
    extracted_symptoms = Column(Text)
    extracted_diseases = Column(Text)
    duration = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    image_url = Column(String)
    doctor_name = Column(String)
    medicines = Column(Text)
    diagnosis = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
