

# 🌟 AI Resume & Job Matcher

A professional-grade, full-stack AI application designed to bridge the gap between candidates and recruiters. This tool uses **Nvidia Nemotron-3** to perform deep semantic analysis of resumes against job descriptions, providing match scoring, gap identification, and an intelligent RAG-based career coach.

---

## 📁 Folder Structure

```
ai-resume-matcher/
├── backend/
│   ├── main.py                  # FastAPI entry point & CORS config
│   ├── requirements.txt         # Python dependencies (FastAPI, LangChain, etc.)
│   ├── .env                     # API keys (NVIDIA_API_KEY)
│   ├── routes/
│   │   ├── resume.py            # PDF ingestion & processing logic
│   │   ├── analyze.py           # Weighted scoring & skill gap analysis
│   │   └── chat.py              # RAG-based conversational AI
│   └── utils/
│       ├── pdf_extractor.py     # Resilient PyPDF2/Regex parsing
│       └── llm_client.py        # Nvidia Nemotron-3 integration logic
│
└── frontend/
    ├── src/
    │   ├── api.js               # Service layer for FastAPI communication
    │   └── components/
    │       ├── ResumeUpload.jsx # Drag-and-drop interface
    │       ├── MatchResults.jsx # Dynamic visualization of match % 
    │       └── Chatbot.jsx      # Context-aware RAG assistant
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI / LLM** | **Nvidia Nemotron-3 (via NVIDIA NIM/API)** |
| **Architecture** | **RAG (Retrieval-Augmented Generation)** |
| **Backend** | Python, FastAPI, Uvicorn |
| **Frontend** | React 18, Tailwind CSS, Vite |
| **Data Extraction** | PyPDF2 + Regex Cleaning |

---

## 🚀 Setup & Run

### 1. Backend Configuration
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Add your NVIDIA API Key to .env
echo "NVIDIA_API_KEY=your_key_here" > .env

# Run the server
uvicorn main:app --reload
```

### 2. Frontend Configuration
```bash
cd frontend
npm install
npm run dev
```

---

## 🎯 Key Features

* **Semantic Matching Engine**: Goes beyond simple keyword matching to understand the *context* of your experience relative to job requirements.
* **RAG-Based Career Coach**: A chatbot that doesn't just give generic advice; it uses your specific resume and the target job description as a "knowledge base" to provide tailored interview prep.
* **Skill Gap Visualization**: Identifies missing technical and soft skills, providing actionable feedback on what to learn next.
* **High Performance**: Powered by **FastAPI** for asynchronous request handling and **Vite** for a lightning-fast frontend experience.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/upload-resume` | Extracts and cleans text from PDF resumes. |
| `POST` | `/api/analyze-job` | Runs the comparison engine using Nemotron-3. |
| `POST` | `/api/chat` | Contextual RAG chat for interview coaching. |

---

## ⚠️ Requirements
- **Nvidia API Key** required for Nemotron-3 inference.
- Resumes must be text-based PDFs for optimal parsing accuracy.
- Context-window is optimized for single-session RAG (no external Vector DB required for individual analysis).
