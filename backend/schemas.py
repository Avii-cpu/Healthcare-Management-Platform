from pydantic import BaseModel, EmailStr
from typing import Optional

class UserCreate(BaseModel):
    email: EmailStr
    full_name: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class ClinicalInputCreate(BaseModel):
    raw_text: str

class ClinicalInputResponse(BaseModel):
    id: int
    raw_text: str
    extracted_symptoms: str
    extracted_diseases: str
    duration: str

    class Config:
        from_attributes = True

class PrescriptionResponse(BaseModel):
    id: int
    image_url: str
    doctor_name: str
    medicines: str
    diagnosis: str

    class Config:
        from_attributes = True
