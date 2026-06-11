# AI Chatbot

A simple browser-based chatbot powered by a local LLM via [Ollama](https://ollama.com). No API keys, no cloud costs — everything runs on your machine.

Built with Python (FastAPI) for the backend and plain HTML/CSS/JS for the frontend.

---

## Prerequisites

- **Python 3.9+** — [python.org](https://python.org)
- **Ollama** — [ollama.com](https://ollama.com) (free, runs locally)

---

## 1. Set up Ollama

**Install Ollama** from [ollama.com/download](https://ollama.com/download), then:

```bash
# Start the Ollama server (keep this running in a separate terminal)
ollama serve

# Pull a model (first run downloads the model — ~2-4 GB)
ollama pull llama3.2
```

Other models you can try: `mistral`, `gemma3`, `phi3`, `llama3.1`

---

## 2. Set up the app

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/ai_chatbot.git
cd ai_chatbot

# Create and activate a virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

---

## 3. Run the app

```bash
python main.py
```

Then open your browser and go to: **http://localhost:8000**

---

## Usage

- Type a message and press **Enter** (or click **Send**)
- Use **Shift+Enter** to add a new line without sending
- Select a different model from the dropdown in the header (must be pulled first via `ollama pull <model-name>`)

---

## Project Structure

```
ai_chatbot/
├── main.py            # FastAPI server
├── ollama_client.py   # Streams responses from Ollama
├── requirements.txt
├── static/
│   ├── index.html     # Chat UI
│   ├── style.css      # Styles
│   └── app.js         # Frontend logic
└── README.md
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| "Ollama is not running" error | Run `ollama serve` in a separate terminal |
| Model not found | Run `ollama pull <model-name>` first |
| Slow first response | The model loads into memory on first use — wait ~10s |
| Port 8000 already in use | Change the port in `main.py`: `port=8001` |
