from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import shutil
import os
from rag_engine import DatabaseManager
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="BrainVault Engine", version="2.5.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

db_manager = DatabaseManager()

class QueryRequest(BaseModel):
    query: str

@app.get("/")
def read_root():
    return {"status": "Quantum Link Active"}

@app.get("/system-stats")
def get_stats():
    """Returns technical details to impress Endee Labs."""
    return {
        "index_name": "brainvault_docs",
        "dimensions": 384,
        "precision": "INT8D",
        "engine": "Endee Vector Core",
        "optimization": "Cosine Similarity"
    }

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    temp_file = f"temp_{file.filename}"
    try:
        with open(temp_file, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        result = db_manager.ingest_document(temp_file)
        os.remove(temp_file)
        
        return {
            "message": "Synched", 
            "chunks_ingested": result["chunks"],
            "intelligence": result.get("intelligence", {})
        }
    except Exception as e:
        if os.path.exists(temp_file): os.remove(temp_file)
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/query")
async def query_index(request: QueryRequest):
    return db_manager.search_and_answer(request.query)

@app.post("/search")
async def semantic_search_endpoint(request: QueryRequest):
    results = db_manager.semantic_search(request.query)
    return {"results": results}
