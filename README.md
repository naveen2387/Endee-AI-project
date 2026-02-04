# BrainVault 🧠 — Neural Knowledge Hub

**BrainVault** is an enterprise-ready "Second Brain" and RAG (Retrieval-Augmented Generation) engine built on top of the **Endee Vector Database**. It transforms unstructured data into an intelligent, queryable semantic memory using state-of-the-art vector embeddings and LLM grounding.

---

## 🌟 Key Features

Designed to showcase the performance and flexibility of the **Endee SDK**, BrainVault implements a professional-grade intelligence pipeline:

- **Endee-Powered Retrieval**: Sub-millisecond semantic search using Endee's high-density `INT8D` quantization and cosine similarity.
- **Auto-Intelligence Mapping**: Every ingested document is automatically analyzed to extract **TL;DR Summaries** and **Key Themes**, stored as searchable metadata in Endee.
- **Proactive Suggestion Engine**: Dynamically infers smart follow-up questions from your specific document content to guide research.
- **Cyber-Dashboard UX**: A futuristic, glassmorphism-inspired interface with live **Engine Telemetry** and real-time resonance tracking.
- **Semantic Sync**: Seamlessly handles PDF, Markdown, and TXT files with robust chunking and embedding logic.

---

## 🛠 Tech Stack

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Vector DB** | [Endee](https://github.com/EndeeLabs/endee) | High-performance vector storage & retrieval |
| **Logic** | **Python (FastAPI)** | High-concurrency backend API |
| **UI/UX** | **React 18 + Vite** | Premium, reactive dashboard interface |
| **Intelligence** | **Llama-3.3-70B** | Grounded answer generation (via Groq) |
| **Embeddings** | **all-MiniLM-L6-v2** | Mapping text to 384-dimensional space |
| **Styling** | **Tailwind CSS** | Modern, custom-designed aesthetic |
| **Animations** | **Framer Motion** | Micro-interactions and smooth transitions |

---

## 🏗 Project Structure

```text
BrainVault/
├── backend/
│   ├── main.py            # FastAPI endpoints & system stats
│   ├── rag_engine.py      # Core RAG logic & Endee integration
│   ├── requirements.txt   # Backend dependencies
│   └── Dockerfile         # Python environment container
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Neural Dashboard logic
│   │   └── index.css      # Custom mesh & glassmorphism styles
│   ├── index.html         # Premium typography config
│   └── Dockerfile         # Multi-stage Node/Nginx build
├── docker-compose.yml     # Full-stack orchestration (Frontend, Backend, Endee)
└── .env                   # Centralized configuration
```

---

## 🚀 Deployment Guide

BrainVault is fully containerized for a "zero-config" setup.

### 1. Prerequisites
- [Docker & Docker Compose](https://www.docker.com/)
- [Groq API Key](https://console.groq.com/) (Used as `OPENAI_API_KEY`)

### 2. Configuration
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_groq_api_key_HERE
ENDEE_URL=http://endee:8080/api/v1
NDD_AUTH_TOKEN=brainvault123
```

### 3. Launch
Deploy the entire cluster with one command:
```bash
docker-compose up -d --build
```
The application will be live at: **[http://localhost](http://localhost)**

---

## 📖 Usage Implementation (RAG Lifecycle)

1. **Ingestion**: Upload documents via the **"Ingest Stream"** button. The system chunks data, extracts intelligence, and stores vectors in **Endee**.
2. **Analysis**: View the automatically extracted **Keywords** and **Summaries** in the left "Archive" panel.
3. **Retrieval**: Use **"Cognitive Link"** to chat with your data or **"Vector Scan"** to see raw semantic resonance scores.
4. **Suggestions**: Click the AI-generated question buttons to dive deeper into your document's unique insights.

---

## � Endee Telemetry & Diagnostics
The dashboard features a live Telemetry HUD pulling data directly from the **Endee Engine**:
- **Dimensionality**: visualizes the 384-dimension vector flux.
- **Resonance Scale**: Measures match accuracy (Cosine Similarity).
- **Indexing Load**: Monitors memory consumption and quantization status.

---

## � Security & Optimization
- **Quantization**: Uses Endee's `INT8D` precision for memory efficiency without accuracy loss.
- **Data Isolation**: All processing is handled within your secure Docker environment.
- **No Hallucination**: LLM is strictly grounded via system prompts to only use retrieved context.

---

## 🤝 Contribution to Endee Labs
This project is built to serve as a **Referential Architecture** for the Endee community, demonstrating how to bridge high-performance vector search with modern UX and AI logic.

**Built by Developers, for the Future of Knowledge.**
