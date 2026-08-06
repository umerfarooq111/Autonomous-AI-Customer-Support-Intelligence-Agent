# AI-Powered Customer Intelligence Agent 🤖📈

An autonomous AI assistant that helps businesses analyze customer comments from social media posts. The agent reads the comments, clusters them into group intents, and extracts key feedback patterns automatically.

---

## 💡 What is this project? (In Simple Words)

When a business publishes a social media post, customers leave comments in different languages (English, Urdu, or Roman Urdu like *"payment hold ho gayi"*). Reading all these comments manually is slow and difficult.

This AI agent solves this problem in **two simple steps**:
1. **Dynamic Training (Startup)**: When you start the program, the AI studies a file called `TrainingData.json` containing historical customer complaints. It automatically learns common terminology, mapping colloquial phrases (e.g. *"bnd account"* or *"paise hold"*) to fintech concepts.
2. **Post Analysis**: The program then asks you for a social media post URL (e.g., Facebook). It scrapes all comments/replies and uses its learned knowledge to dynamically group similar issues into structured intents.

---

## ✨ Features

* **Instant Startup Training**: Automatically processes historical training data at boot-up so it is always up-to-date with domain vocabulary.
* **Smart Intent Matching**: Group comments together based on their actual meaning, even if users write them in different languages (Urdu, Roman Urdu, English).
* **Automatic Platform Routing**: Identifies the platform (Facebook, Instagram, X/Twitter, TikTok) from the URL and calls the appropriate scraper.
* **Failsafe Mock Data**: If you don't have scrapers configured, it falls back to a simulated mock comment dataset automatically so you can test the system immediately.
* **Validated Outputs**: Ensures the final result is a validated, clean JSON report conforming to a Pydantic schema model.

---

## 🏗️ Architecture & Workflow

```mermaid
graph TD
    A[Launch App] --> B[Load TrainingData.json]
    B -->|Query LLM + trainprompt.py| C[Learn Domain Taxonomy]
    C --> D[Prompt User for URL]
    D -->|detect_platform| E[Scrape Comments using Apify]
    E -->|Analyze using analyzecomment.py| F[Group Comments by Semantic Intents]
    F --> G[Output CustomerInsightReport JSON]
```

---

## ⚙️ Configuration (.env Setup)

To configure the project, create a `.env` file in the root directory:

```properties
# AI Model API Keys (Provide at least one)
GEMINI_API_KEY="your-gemini-api-key-here"
OPENAI_API_KEY="your-openai-api-key-here" # (Optional: switches agent to OpenAI if provided)

# Apify Scrapper API Token (Optional)
APIFY_API_TOKEN="your-apify-api-token-here" # (Optional: falls back to mock comments if omitted)
```

---

## 🚀 How to Run

1. **Install dependencies**:
   ```bash
   uv sync
   ```

2. **Run the interactive CLI**:
   ```bash
   uv run python -m app.main
   ```

Upon launching, the CLI will output:
```text
[Step 1/2] Training Phase: Learning customer behavior & complaint patterns...
 -> Loading training dataset from C:\...\TrainingData.json...
 -> Querying LLM to extract domain knowledge from TrainingData.json...
 -> Training completed successfully! Injecting domain knowledge...
 -> Agent is now trained and fully loaded.

[Step 2/2] Analysis Phase: Ready for social media URL.
Type 'q' to quit.
============================================================

Enter social media post URL: 
```

Provide a social media link (or type anything to trigger the simulated mock-comments fallback) to see the final report:
```json
=== Final Customer Intelligence Report ===
{
  "intents": [
    {
      "intent": "Promotional Cashback Delays"
    },
    {
      "intent": "Account Block & Suspensions"
    }
  ]
}
```

---

## 🗂️ Project Structure

```text
├── app/
│   ├── agent/
│   │   ├── trainprompt.py     # System instructions for training / domain extraction
│   │   ├── analyzecomment.py  # System instructions for comment analysis (contains static domain knowledge)
│   │   ├── deep_agent.py      # DeepAgent graph initialization & configuration
│   │   └── data.json          # Mock comments dataset for local fallback testing
│   ├── llm/
│   │   ├── __init__.py        # LLM module initialization
│   │   └── openai.py          # LLM client builder (Gemini <-> OpenAI)
│   ├── schemas/
│   │   ├── models.py          # Intermediate data schemas
│   │   └── output.py          # Pydantic schema model (CustomerInsightReport)
│   ├── tools/
│   │   └── scrapper.py        # Apify scraper wrapper & mock comment fallback logic
│   └── main.py                # Main CLI entrypoint
├── TrainingData.json          # Dataset of historical posts, comments, and replies
├── pyproject.toml             # Project dependency configuration
├── uv.lock                    # Dependency lockfile
└── README.md                  # Main documentation file
```

---

## 🛡️ License

This project is licensed under the MIT License.