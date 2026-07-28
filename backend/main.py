from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models
#changes made by me
from dotenv import load_dotenv
import os

load_dotenv()


# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Healthcare NLP Assistant")

from routers import auth, nlp, ocr, chat, training

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(nlp.router)
app.include_router(ocr.router)
app.include_router(chat.router)
app.include_router(training.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Healthcare NLP Assistant API"}
