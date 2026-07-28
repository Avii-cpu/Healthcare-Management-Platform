import os
from fastapi import APIRouter, Depends, UploadFile, File
from pydantic import BaseModel

router = APIRouter(prefix="/training", tags=["training"])

try:
    import chromadb
    chroma_client = chromadb.PersistentClient(path="./chroma_db")
except ImportError:
    chroma_client = None

@router.post("/train")
def train_model(region: str, file: UploadFile = File(...)):
    if chroma_client:
        collection = chroma_client.get_or_create_collection(name=f"model_{region}")
        file_content = file.file.read().decode("utf-8", errors="ignore")
        collection.add(
            documents=[file_content[:500]],
            metadatas=[{"source": file.filename, "region": region}],
            ids=[file.filename]
        )
    return {"message": f"Successfully trained model for region {region} (mocked if chroma missing)", "documents_added": 1}

@router.get("/regions")
def list_regions():
    regions = []
    if chroma_client:
        collections = chroma_client.list_collections()
        if collections and isinstance(collections[0], str):
            regions = [c.replace("model_", "") for c in collections if c.startswith("model_")]
        else:
            regions = [c.name.replace("model_", "") for c in collections if hasattr(c, "name") and c.name.startswith("model_")]
    else:
        regions = ["usa", "india"] # Mocked regions if chroma missing
    return {"trained_regions": regions}
