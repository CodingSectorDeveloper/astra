# Astra — Local AI Study Assistant

Astra is a local AI assistant that runs on your laptop using Ollama + Qwen2.5. It can solve math problems, handle streaming chat, and extract LaTeX from images.

## 🚀 What Works

- **Math Problem Solving** (SymPy + sandboxed execution)
- **Streaming Chat** (responses appear word by word)
- **Session Memory** (conversations persist across page reloads)
- **LaTeX Rendering** (MathJax for beautiful formulas)
- **OCR for Math Images** (pix2tex with preprocessing)
- **Chat History** (sidebar with all sessions, delete, new chat)

## ❌ What Doesn't Work Well

- Complex chemistry problems (use with caution)
- JEE-level organic/inorganic chemistry
- Always verify answers manually

## 🛠️ Tech Stack

- **Backend:** FastAPI (Python)
- **LLM:** Qwen2.5 7B via Ollama
- **Database:** SQLite (sessions, messages)
- **Sandbox:** Isolated Python subprocess with SymPy
- **OCR:** pix2tex (LaTeX-OCR) with preprocessing
- **Frontend:** HTML, CSS, JavaScript with MathJax

## 📦 Requirements

- Python 3.11+
- Ollama installed and running
- 16GB RAM (minimum)
- 4GB GPU (optional, helps with speed)

## 🔧 Installation

# Clone the repo
git clone https://github.com/OmSaha009/astra.git
cd astra

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip freeze > requirements.txt

# Pull the LLM model
ollama pull qwen2.5:7b

# Run Astra
uvicorn main:app --reload
Open http://localhost:8000 in your browser.

🧠 How It Works

User types a math problem

LLM generates SymPy code

Sandbox executes the code

Result is returned with LaTeX formatting

For complex problems, the system falls back to LLM explanation.

📝 Why I Built This

I wanted a local AI assistant that doesn't send data to the cloud. It's also how I learned:

FastAPI and streaming

Sandboxed code execution

SQLite for persistence

LaTeX and MathJax

OCR for formula extraction

🤝 Contributing

This is a personal project, but feel free to open issues or fork it.

⚠️ Disclaimer

Astra is a learning project. It's not a replacement for a tutor or ChatGPT. Always verify answers manually.

- The 7B model running on my laptop is not smart enough for complex problems.
- Chemistry module? I abandoned it. It never worked reliably.
- OCR works for simple equations, fails for complex ones.
- The math solver gets basic problems right, but struggles with anything beyond JEE Main level.
- I built this to learn, not to replace a tutor or ChatGPT.

**You should not use this for actual exam preparation.** It will give wrong answers. It will hallucinate. It will fail when you need it most.

If you want a reliable study tool, use ChatGPT, Claude, or a real tutor. This is not that.

This project is not perfect in any way. I wanted it to be. However, I learned a lot while making this.
