from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
import models, schemas
from dependencies import get_current_user

router = APIRouter(prefix="/nlp", tags=["nlp"])

try:
    import spacy
    nlp_model = spacy.load("en_core_sci_sm")
except (ImportError, OSError):
    nlp_model = None

@router.post("/extract", response_model=schemas.ClinicalInputResponse)
def extract_entities(
    data: schemas.ClinicalInputCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    symptoms = []
    diseases = []
    duration = "Unknown"

    if nlp_model:
        doc = nlp_model(data.raw_text)
        for ent in doc.ents:
            text = ent.text.lower()
            if ent.label_ == "ENTITY":
                if "fever" in text or "headache" in text or "pain" in text:
                    symptoms.append(ent.text)
                elif "day" in text or "week" in text or "month" in text:
                    duration = ent.text
                else:
                    diseases.append(ent.text)
    else:
        # Fallback naive logic if model not loaded
        text_lower = data.raw_text.lower()
        if "fever" in text_lower: symptoms.append("fever")
        if "headache" in text_lower: symptoms.append("headache")
        if "2 days" in text_lower: duration = "2 days"

    symptoms_str = ", ".join(symptoms)
    diseases_str = ", ".join(diseases)
    
    db_input = models.ClinicalInput(
        user_id=current_user.id,
        raw_text=data.raw_text,
        extracted_symptoms=symptoms_str,
        extracted_diseases=diseases_str,
        duration=duration
    )
    db.add(db_input)
    db.commit()
    db.refresh(db_input)
    return db_input
