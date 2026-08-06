# Autonomous AI Customer Intelligence Agent 🤖📈

[![Python Version](https://img.shields.io/badge/python-3.11%2B-blue.svg)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Agent Framework: DeepAgent](https://img.shields.io/badge/Agent-DeepAgent-orange.svg)](https://github.com/)

An autonomous AI-powered system designed to analyze customer feedback from social media posts and generate structured customer intelligence reports. Powered by `DeepAgent`, the agent acts as an autonomous planning and reasoning engine using two production-ready system prompts:

1. **`trainprompt.py`**: A prompt enabling the agent to analyze `TrainingData.json`, study customer behavior, identify recurring issues, discover semantic patterns, map multilingual terminology, and construct domain knowledge.
2. **`analyzecomment.py`**: A prompt enabling the agent to analyze customer comments and replies from a social media post, leverage the learned domain knowledge, dynamically discover customer intents, assess sentiment/severity, and recommend actionable business responses.

---

## ✨ Features

* **True Autonomous Planning**: The main agent model performs all routing, tool calls, classification, and reporting natively rather than relying on narrow sub-agents.
* **Consolidated Two-Prompt Architecture**:
  - `trainprompt.py` provides the instructions for extracting domain insights from historical feedback.
  - `analyzecomment.py` hosts the system prompt for online analysis, with the historical domain knowledge learned from the training data embedded directly as static context.
* **Multi-Platform Scraper Integration**: Employs Apify's scraping actors to fetch comments and replies from Facebook, Instagram, X (Twitter), and TikTok posts.
* **Dynamic Intent Discovery**: Groups complaints based on user goals and semantics rather than rigid, pre-defined categories. Creates new intents on-the-fly for unseen issues.
* **Intelligent Action Recommender**: Recommends prioritized business and technical actions (REPLY, DM_REPLY, ESCALATE, HIDE) with clear reasoning.
* **Strict Typed Structured Outputs**: Guarantees response validation conforms to an enhanced Pydantic schema (`CustomerInsightReport`), including executive summaries, overall health assessments, and confidence scores.

---

## 🏗️ Architecture & Workflow

```mermaid
graph TD
    A[Social Media URL] -->|detect_platform| B[extract_comments]
    B -->|Fetch Comments / Mock Fallback| C[Deep Agent Core Model + analyzecomment.py]
    C -->|Reasoning & Planning Loop| D[CustomerInsightReport JSON]
```

1. **Scraping & Routing**: The user inputs a URL. The system detects the platform and scrapes the comments and replies.
2. **Cognitive Analysis (Agent Core)**:
   - The analysis agent runs using the prompt in `analyzecomment.py`.
   - Comments and replies are evaluated and grouped into intents, referencing the static domain knowledge block.
3. **Structured Synthesis**: Returns the validated typed Pydantic class (`CustomerInsightReport`).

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
   ```bash
   uv sync
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```properties
   # AI Model API Keys (Provide at least one)
   GEMINI_API_KEY="your-gemini-api-key-here"
   OPENAI_API_KEY="your-openai-api-key-here" # (Optional: switches agent to OpenAI if provided)

   # Apify Scraper API Token (Optional)
   APIFY_API_TOKEN="your-apify-api-token-here" # (Optional: falls back to mock comments if omitted)
   ```

---

## 💻 Usage

### Run the Customer Intelligence Agent

Launch the interactive CLI:

```bash
uv run python -m app.main
```

Upon launching, the agent automatically executes in two steps:
1. **Training Phase**: Reads `TrainingData.json`, sends it to the LLM with `TRAIN_SYSTEM_PROMPT` to analyze customer complaint patterns, and compiles a dynamic domain knowledge base.
2. **Analysis Phase**: Prompts the user for a social media URL, scrapes the post comments, leverages the dynamically learned domain knowledge, and prints the structured report.

The terminal will show progress during startup:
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

Enter a post URL (e.g. Facebook) when prompted. The agent will output the structured report:

```json
=== Final Customer Intelligence Report ===
{
  "platform": "facebook",
  "total_comments": 15,
  "executive_summary": {
    "total_comments_analyzed": 15,
    "total_replies_analyzed": 4,
    "overall_sentiment": "Negative",
    "total_intents_discovered": 2,
    "most_frequent_intent": "Promotional Cashback Delays",
    "highest_priority_issue": "Account Suspension & Block Issues",
    "emerging_issues": [],
    "customer_health_assessment": "Low brand trust due to delayed cashbacks and account blocks. Users are expressing high frustration in comments."
  },
  "intents": [
    {
      "intent": "Promotional Cashback Delays",
      "description": "Users complain about not receiving cashback rewards on online orders made via partner campaigns (e.g., LAAM, Zarr).",
      "comment_count": 9,
      "confidence_score": 0.95,
      "sentiment": "Negative",
      "severity": "Medium",
      "suggested_action": "REPLY: Inform customers that cashback is posted within 3 working days per campaign T&Cs.",
      "reason": "Most customers are within the 3-day window; clear communication will prevent further support inquiries.",
      "comments": [
        {
          "text": "Cashback not received yet for LAAM order",
          "author": "Amna Sehar"
        }
      ]
    },
    {
      "intent": "Account Suspension & Block Issues",
      "description": "Users are complaining that their mobile wallet accounts have been blocked, preventing them from accessing funds.",
      "comment_count": 6,
      "confidence_score": 0.98,
      "sentiment": "Negative",
      "severity": "Critical",
      "suggested_action": "DM_REPLY: Request CNIC and justification docs to escalate to Compliance.",
      "reason": "Direct financial impact and access blockages require private details for manual unblocking.",
      "comments": [
        {
          "text": "Mera account block para hai justification de di hai open kardo",
          "author": "Muhammad Ijaz"
        }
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
│   │   ├── trainprompt.py     # System instructions for training / domain extraction
│   │   ├── analyzecomment.py  # System instructions for dynamic comment analysis (contains static domain knowledge)
│   │   ├── deep_agent.py      # DeepAgent graph initialization & configuration
│   │   └── data.json          # High-fidelity mock comment dataset for fallback testing
│   ├── llm/
│   │   └── openai.py          # Unified LLM provider switcher (Gemini <-> Groq <-> OpenAI)
│   ├── schemas/
│   │   ├── models.py          # Intermediate Pydantic data schemas
│   │   └── output.py          # Enriched output report Pydantic schemas (CustomerInsightReport)
│   ├── tools/
│   │   └── scrapper.py        # Apify scraper wrapper & mock comment fallback logic
│   └── main.py                # CLI execution entrypoint
├── TrainingData.json          # Historical dataset of posts, comments, and replies
├── pyproject.toml             # Project configuration and dependency manifests
├── uv.lock                    # Dependency lockfile
└── README.md                  # Detailed project documentation
```

---

## 🛡️ License

This project is licensed under the MIT License - see the LICENSE file for details.