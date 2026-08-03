# Autonomous AI Customer Intelligence Agent 🤖📈

[![Python Version](https://img.shields.io/badge/python-3.11%2B-blue.svg)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Agent Framework: DeepAgent](https://img.shields.io/badge/Agent-DeepAgent-orange.svg)](https://github.com/)

An autonomous AI-powered system designed to analyze customer feedback from social media posts and generate structured customer intelligence reports. Powered by `DeepAgent`, the agent acts as an autonomous planning and reasoning engine: it dynamically routes and scrapes comments from social media URLs, performs cognitive analysis of feedback, groups complaints into emergent customer intents, suggests prioritized business actions, and outputs typed JSON results.

---

## ✨ Features

* **True Autonomous Planning**: The main agent model does all the planning, reasoning, analysis, and synthesis natively, rather than routing tasks to separate sub-LLM tools.
* **Multi-Platform Scraper Integration**: Uses Apify's scraping services to fetch comments from Facebook, Instagram, X (Twitter), and TikTok posts.
* **Dynamic Intent Discovery**: Groups complaints based on customer language and semantics without relying on rigid, pre-defined categories.
* **Intelligent Action Recommender**: Recommends prioritized support and engineering actions with detailed business reasoning.
* **Flexible LLM Backend**: Supports both Google Gemini (`gemini-3.5-flash`) and OpenAI (`gpt-4o-mini`) chat models, automatically selecting OpenAI if credentials are found.
* **Typed Structured Outputs**: Guarantees output conforms to a strict Pydantic schema (`CustomerInsightReport`), ready for database persistence or frontend ingestion.
* **Production-Grade Error Handling**: Includes a fast-failing scraper wrapper (`max_retries=1`) and a high-fidelity simulator that serves realistic mock data if scraping services fail or credentials are missing.

---

## 🏗️ Architecture & Workflow

The agent uses a simplified tool suite focused on data retrieval. All cognitive processing is performed by the agent's core model:

```mermaid
graph TD
    A[Social Media URL] --> B[detect_platform]
    B --> C[extract_comments]
    C -->|Fetch Comments / Mock Fallback| D[Deep Agent Core Model]
    D -->|Reasoning & Planning Loop| E[CustomerInsightReport JSON]
```

1. **Routing**: Analyzes the input URL to determine the platform (`detect_platform`).
2. **Extraction**: Invokes Apify to gather user replies (`extract_comments`). Falls back to mock comments on network/API failure.
3. **Cognitive Analysis (Agent Core)**:
   - Computes emotion, core issue, and severity for each comment.
   - Groups comments into dynamic categories representing distinct customer needs.
   - Outlines prioritized mitigation steps and justifications.
4. **Structured Synthesis**: Returns the validated typed Pydantic class (`CustomerInsightReport`).

---

## 🚀 Getting Started

### Prerequisites

* Python **3.11** or higher
* [uv](https://github.com/astral-sh/uv) (recommended Python package manager)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/Autonomous-AI-Customer-Support-Intelligence-Agent.git
   cd Autonomous-AI-Customer-Support-Intelligence-Agent
   ```

2. **Sync dependencies**:
   Using `uv`, run:
   ```bash
   uv sync
   ```
   This will automatically create a virtual environment (`.venv`) and install all required libraries (including `deepagents`, `langchain-google-genai`, `langchain-openai`, and `apify-client`).

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```properties
   # AI Model API Keys (Provide at least one)
   GEMINI_API_KEY="your-gemini-api-key-here"
   OPENAI_API_KEY="your-openai-api-key-here" # (Optional: switches agent to OpenAI if provided)

   # Apify Scrapper API Token
   APIFY_API_TOKEN="your-apify-api-token-here" # (Optional: falls back to mock comments if omitted)
   ```

---

## 💻 Usage

To run the agent using the virtual environment:

```bash
uv run python -m app.main
```
*(Or on Windows PowerShell: `.venv\Scripts\python -m app.main`)*

The entrypoint [app/main.py](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/app/main.py) passes a target social media URL to the agent and prints the resulting JSON:

```json
=== Final Customer Intelligence Report ===
{
  "platform": "facebook",
  "total_comments": 6,
  "overall_sentiment": "Negative",
  "intents": [
    {
      "intent": "App Access Blockage",
      "description": "Users are completely prevented from accessing the application due to critical issues occurring during the login process...",
      "comment_count": 2,
      "confidence_score": 0.95,
      "sentiment": "Negative",
      "severity": "High",
      "suggested_action": "1. Immediate Customer Outreach... 2. Critical Engineering Escalation...",
      "reason": "Users are completely blocked from accessing the core functionality...",
      "comments": [
        "The app keeps crashing on the login screen since the last update!",
        "Cannot log in, it says incorrect password but password reset link is not arriving."
      ]
    }
  ]
}
```

---

## 🗂️ Project Structure

```text
├── app/
│   ├── agent/
│   │   ├── deep_agent.py      # DeepAgent graph initialization & configuration
│   │   └── prompts.py         # System instructions for customer support analysis
│   ├── llm/
│   │   └── openai.py          # Unified LLM provider switcher (Gemini <-> OpenAI)
│   ├── schemas/
│   │   ├── models.py          # Intermediate data models (Comment, Intent, Action)
│   │   └── output.py          # Output report Pydantic schemas
│   └── tools/
│   │   └── scrapper.py        # Apify comment extraction & platform routing
│   └── main.py                # Main module execution entrypoint
├── pyproject.toml             # Python project dependencies
├── uv.lock                    # Dependency lockfile
└── README.md                  # Project documentation
```

---

## 🛡️ License

This project is licensed under the MIT License - see the LICENSE file for details.
