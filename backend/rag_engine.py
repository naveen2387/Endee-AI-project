import os
import json
from typing import List, Dict, Any
from sentence_transformers import SentenceTransformer
from pypdf import PdfReader
from openai import OpenAI
from dotenv import load_dotenv
from endee import Endee, Precision
import uuid

load_dotenv()

# Configuration
ENDEE_URL = os.getenv("ENDEE_URL", "http://endee:8080/api/v1")
NDD_AUTH_TOKEN = os.getenv("NDD_AUTH_TOKEN", "brainvault123")
COLLECTION_NAME = "brainvault_docs"

class SimpleEmbedder:
    def __init__(self):
        print("Loading embedding model...")
        self.model = SentenceTransformer('all-MiniLM-L6-v2')

    def embed(self, text: str) -> List[float]:
        return self.model.encode(text).tolist()

class DatabaseManager:
    def __init__(self):
        self.embedder = SimpleEmbedder()
        self.client = Endee(token=NDD_AUTH_TOKEN)
        self.client.set_base_url(ENDEE_URL)
        
        try:
            api_key = os.getenv("OPENAI_API_KEY")
            self.llm_client = OpenAI(api_key=api_key, base_url="https://api.groq.com/openai/v1") if api_key else None
        except:
            self.llm_client = None
            
        self.ensure_collection()

    def ensure_collection(self):
        try:
            response = self.client.list_indexes()
            index_names = [idx.get('name') for idx in response.get('indexes', []) if isinstance(idx, dict)]
            
            if COLLECTION_NAME not in index_names:
                self.client.create_index(
                    name=COLLECTION_NAME,
                    dimension=384,
                    space_type="cosine",
                    precision=Precision.INT8D
                )
            self.index = self.client.get_index(COLLECTION_NAME)
        except Exception as e:
            print(f"Index Init Error: {e}")
            self.index = None

    def _extract_doc_intelligence(self, text: str) -> Dict[str, Any]:
        """Uses LLM to extract metadata tags and suggested questions for Endee."""
        if not self.llm_client:
            return {"keywords": ["No AI Key"], "summary": "N/A", "suggestions": []}
        
        try:
            prompt = f"""Analyze this text and return ONLY a JSON object with:
            1. "keywords": (list of 5 strings)
            2. "summary": (one short sentence)
            3. "suggestions": (list of 3 questions to ask about this text)
            
            Text sample: {text[:2000]}"""
            
            response = self.llm_client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[{"role": "user", "content": prompt}],
                response_format={ "type": "json_object" }
            )
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Meta Extraction Error: {e}")
            return {"keywords": ["Error"], "summary": "Failed to analyze.", "suggestions": []}

    def ingest_document(self, file_path: str) -> Dict[str, Any]:
        text = ""
        if file_path.lower().endswith('.pdf'):
            reader = PdfReader(file_path)
            for page in reader.pages: text += page.extract_text() + "\n"
        else:
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f: text = f.read()
        
        if not text.strip(): return {"chunks": 0, "meta": {}}

        # Extract Intelligence (First 2000 chars)
        doc_meta = self._extract_doc_intelligence(text)
        
        # Chunking
        raw_chunks = [c.strip() for c in text.split("\n\n") if len(c.strip()) > 30]
        if not raw_chunks: raw_chunks = [text[i:i+1000] for i in range(0, len(text), 1000)]
        
        upsert_data = []
        for chunk in raw_chunks:
            vector = self.embedder.embed(chunk)
            upsert_data.append({
                "id": str(uuid.uuid4()),
                "vector": vector,
                "meta": {
                    "text": chunk,
                    "source": os.path.basename(file_path),
                    "keywords": ",".join(doc_meta.get("keywords", [])),
                    "summary": doc_meta.get("summary", ""),
                    "suggestions": "|".join(doc_meta.get("suggestions", []))
                }
            })

        try:
            self.index.upsert(upsert_data)
            return {"chunks": len(raw_chunks), "intelligence": doc_meta}
        except Exception as e:
            print(f"Upsert Error: {e}")
            return {"chunks": 0, "meta": {}}

    def semantic_search(self, query: str, top_k: int = 5):
        query_vec = self.embedder.embed(query)
        try:
            results = self.index.query(vector=query_vec, top_k=top_k)
            return [{
                "text": res.get('meta', {}).get('text', ''),
                "source": res.get('meta', {}).get('source', ''),
                "score": res.get('score', 0)
            } for res in results]
        except: return []

    def search_and_answer(self, query: str):
        query_vec = self.embedder.embed(query)
        results = self.index.query(vector=query_vec, top_k=5)
        
        context_texts = [res.get('meta', {}).get('text', '') for res in results]
        sources = list(set([res.get('meta', {}).get('source', '') for res in results]))
        context_block = "\n---\n".join(context_texts)

        if not context_block:
             return {"answer": "No relevant data in vault.", "sources": []}

        response = self.llm_client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are BrainVault AI. Answer using only the context."},
                {"role": "user", "content": f"Context:\n{context_block}\n\nQuestion: {query}"}
            ]
        )
        return {"answer": response.choices[0].message.content, "sources": sources}
