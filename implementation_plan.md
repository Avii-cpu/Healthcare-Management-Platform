# Implementation Plan: AI Healthcare NLP Assistant

## Overview
This document outlines the architecture and implementation steps for building an MVP of an AI-powered Healthcare NLP Assistant using FastAPI, Next.js, PostgreSQL, SciSpaCy, Tesseract OCR, FAISS/Chroma, and the Gemini API.

## User Review Required
> [!IMPORTANT]
> - Do you have PostgreSQL installed locally, or should we use SQLite for the MVP to speed up development?
> - Do you have your Gemini API key ready?
> - Tesseract OCR and SciSpaCy require system-level dependencies. Tesseract needs to be installed on your Windows machine, and SciSpaCy requires specific model downloads. I will provide instructions for these.

## Proposed Architecture

### Backend (Python + FastAPI)
- **Framework:** FastAPI for high performance and easy asynchronous endpoints.
- **ORM:** SQLAlchemy with PostgreSQL.
- **Auth:** Passlib (bcrypt) + python-jose (JWT).
- **NLP:** 
  - `spacy` + `en_core_sci_sm` (SciSpaCy) for medical entity extraction.
  - `chromadb` for lightweight vector storage and region-specific embeddings.
- **OCR:** `pytesseract` (wrapper for Tesseract OCR).
- **LLM Agent:** `google-generativeai` for the mental health chatbot.

### Frontend (Next.js + TailwindCSS)
- **Framework:** Next.js (App Router) for modern React features.
- **Styling:** TailwindCSS for a modern medical UI (clean, blues/whites, trustworthy aesthetic).
- **State/Requests:** Context API / Zustand + Axios/Fetch.
- **Components:** Dashboard sidebar containing navigation to Text Analysis, OCR Upload, Chatbot, and Training Manager.

## Proposed Changes

### Core Project Structure
#### [NEW] backend/main.py
#### [NEW] backend/requirements.txt
#### [NEW] backend/database.py
#### [NEW] backend/models.py
#### [NEW] backend/routers/auth.py
#### [NEW] backend/routers/nlp.py
#### [NEW] backend/routers/ocr.py
#### [NEW] backend/routers/chat.py
#### [NEW] backend/routers/training.py
#### [NEW] frontend/package.json
#### [NEW] frontend/app/page.tsx
#### [NEW] frontend/app/dashboard/layout.tsx
#### [NEW] frontend/app/dashboard/page.tsx

## Verification Plan
### Automated Tests
- Basic API endpoint testing using FastAPI `TestClient`.
- Next.js build verification.

### Manual Verification
1. User registration and login flow.
2. Enter "I have fever and headache for 2 days" and verify structured extraction.
3. Upload a sample prescription image and verify extracted text.
4. Test the Gemini chatbot with mental health prompts and ensure it refuses to prescribe medication.
5. Create a region tag (e.g., `model_india`) and "train" embeddings.
