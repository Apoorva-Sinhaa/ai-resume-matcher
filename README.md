# 🌟 AI Resume & Job Matcher

A full-stack AI-powered web app that analyzes your resume against a job description and provides match scoring, skill gap analysis, and a RAG-based career coaching chatbot.

---

## 📁 Folder Structure

```
ai-resume-matcher/
├── backend/
│   ├── main.py                  # FastAPI app entry point
│   ├── requirements.txt         # Python dependencies
│   ├── .env.example             # Copy to .env and add your API key
│   ├── routes/
│   │   ├── resume.py            # POST /api/upload-resume
│   │   ├── analyze.py           # POST /api/analyze-job
│   │   └── chat.py              # POST /api/chat
│   └── utils/
│       ├── pdf_extractor.py     # PyPDF2 text extraction
│       └── llm_client.py        # All OpenAI prompts & logic
│
└── frontend/
    ├── package.json
    ├── tailwind.config.js
    └── src/
        ├── App.js               # Main application
        ├── api.js               # Axios API service layer
        ├── index.css            # Global styles + Tailwind
        └── components/
            ├── ResumeUpload.jsx # Drag & drop PDF uploader
            ├── SkillTags.jsx    # Pastel skill tag display
            ├── MatchResults.jsx # Match %, missing skills, tips
            └── Chatbot.jsx      # RAG career assistant chat
```

---

## ⚙️ Prerequisites

- **Python 3.10+**
- **Node.js 18+** and npm
- **OpenAI API key** — [get one here](https://platform.openai.com/api-keys)

---

## 🚀 Setup & Run

### 1. Clone / unzip the project

```bash
cd ai-resume-matcher
```

---

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set your OpenAI API key
# Option A: Copy .env.example → .env and fill in your key
cp .env.example .env
# Then edit .env: OPENAI_API_KEY=sk-your-actual-key

# Option B: Export directly
export OPENAI_API_KEY=sk-your-actual-key   # macOS/Linux
set OPENAI_API_KEY=sk-your-actual-key      # Windows CMD

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```

Backend will be running at: **http://localhost:8000**  
API docs available at: **http://localhost:8000/docs**

---

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start development server
npm start
```

Frontend will open at: **http://localhost:3000**

---

## 🎯 How to Use

1. **Upload Resume** — Drag & drop or click to upload your PDF resume
2. **Paste Job Description** — Paste the full job posting text
3. **Click "Analyze Match"** — AI extracts skills, computes match %, lists gaps & suggestions
4. **Chat** — Ask your career coach questions like "What should I learn?" or "How do I tailor my resume?"

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload-resume` | Upload PDF → extract text + skills |
| POST | `/api/analyze-job` | Compare resume vs job description |
| POST | `/api/chat` | Multi-turn career assistant chat |

---

## 💡 Customization

- **Change model**: Edit `MODEL = "gpt-4o-mini"` in `backend/utils/llm_client.py`
- **Adjust prompts**: All 3 prompts are clearly labeled in `llm_client.py`
- **Change colors**: Edit `tailwind.config.js` color palette
- **Add more features**: Each route is modular and easy to extend

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS, Axios |
| Backend | Python, FastAPI, Uvicorn |
| AI/LLM | OpenAI GPT-4o-mini |
| PDF Parsing | PyPDF2 |
| State | React useState (no Redux needed) |

---

## ⚠️ Notes

- The app uses `gpt-4o-mini` by default — fast and cost-efficient (~$0.001 per analysis)
- PDF must be text-based (not scanned images) for text extraction to work
- All context (resume + job description) is sent with each chat message for RAG behavior
- No database needed — state lives in React during the session
