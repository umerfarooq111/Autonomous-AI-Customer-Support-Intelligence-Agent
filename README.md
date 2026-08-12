# AI-Powered Customer Intelligence Agent 🤖📈

An autonomous AI assistant built on NestJS that helps businesses analyze customer comments from social media posts. The agent reads the comments, clusters them into group intents, and extracts key feedback patterns automatically.

---

## 💡 What is this project? (In Simple Words)

When a business publishes a social media post, customers leave comments in different languages (English, Urdu, or Roman Urdu like *"payment hold ho gayi"*). Reading all these comments manually is slow and difficult.

This AI agent solves this problem in **two simple steps**:
1. **Dynamic Training (Startup)**: When you start the program, NestJS loads a file called [TrainingData.json](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/TrainingData.json) containing historical customer complaints. It queries the LLM to learn domain-specific terminology, mapping colloquial phrases (e.g. *"bnd account"*, *"paise hold"*, *"receive nh hue"*) to fintech concepts. This dynamically trained knowledge is injected into the system prompt.
2. **Post Analysis**: The program starts an interactive CLI prompting you for a social media post URL (e.g. Facebook). It detects the platform, scrapes the comments (using Apify if APIFY_API_TOKEN is provided), and runs an autonomous LangChain agent loop to group customer complaints into Zod-validated, structured intents.

---

## ✨ Features

* **NestJS Architecture**: Built on NestJS, providing a clean dependency injection framework and standalone context execution.
* **Instant Startup Training**: Automatically processes historical training data at boot-up so it is always up-to-date with domain vocabulary.
* **Smart Intent Matching**: Groups comments together based on their actual meaning, even if users write them in different languages (Urdu, Roman Urdu, English).
* **Automatic Platform Routing**: Identifies the platform (Facebook, Instagram, X/Twitter, TikTok) from the URL and calls the appropriate scraper.
* **Failsafe Flow**: If Apify scraper tokens are missing or the scraping fails, the agent handles it gracefully.
* **Validated Outputs**: Ensures the final result is a validated, clean JSON report conforming to a Zod schema.

---

## 🏗️ Architecture & Workflow

```mermaid
graph TD
    A[Launch App: main.ts] --> B[Load TrainingData.json]
    B -->|Query LLM + training.service.ts| C[Learn Domain Taxonomy]
    C --> D[Prompt User for URL in app.service.ts]
    D -->|detectPlatform in scraper.service.ts| E[Identify Platform]
    E -->|extractComments in scraper.service.ts| F[Scrape Comments via Apify Client]
    F -->|Agent Loop in agent.service.ts| G[Analyze & Group Comments by Semantic Intents]
    G -->|withStructuredOutput| H[Output CustomerInsightReport JSON]
```

---

## ⚙️ Configuration (.env Setup)

To configure the project, create a `.env` file in the root directory:

```properties
# AI Model API Keys (Provide at least one)
GEMINI_API_KEY="your-gemini-api-key-here"
OPENAI_API_KEY="your-openai-api-key-here" # (Optional: switches agent to OpenAI if provided)

# Apify Scrapper API Token (Optional)
APIFY_API_TOKEN="your-apify-api-token-here" # (Optional: falls back to mock comments/errors if omitted)
```

---

## 🚀 How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the interactive CLI**:
   ```bash
   npm run start
   ```
   Or in development mode:
   ```bash
   npm run start:dev
   ```

Upon launching, the CLI will output:
```text
============================================================
AI Customer Intelligence Agent
============================================================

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

* [src/main.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/main.ts): Bootstraps the standalone NestJS context.
* [src/app.module.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/app.module.ts): Application root module registering the sub-modules.
* [src/app.service.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/app.service.ts): Main runner service managing the startup training phase and interactive CLI loop.
* [src/llm/llm.service.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/llm/llm.service.ts): Providers/factory service for OpenAI (`ChatOpenAI`) or Gemini (`ChatGoogleGenerativeAI`) setup.
* [src/training/training.service.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/training/training.service.ts): Feeds historical training data to the LLM to learn domain-specific customer patterns.
* [src/training/trainprompt.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/training/trainprompt.ts): Prompts for domain-specific knowledge extraction.
* [src/scraper/scraper.service.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/scraper/scraper.service.ts): Platform detector and wrapper for Apify facebook comment scraper.
* [src/agent/agent.service.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/agent/agent.service.ts): LangChain agent orchestrator using tools (`detect_platform` and `extract_comments`) and output structure formatting.
* [src/agent/analyzecomment.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/agent/analyzecomment.ts): Analytical prompts and fallback pre-compiled domain knowledge.
* [src/schemas/models.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/schemas/models.ts): Interfaces for comment analytics.
* [src/schemas/output.ts](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/src/schemas/output.ts): Zod schema matching the required structured output schema.
* [TrainingData.json](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/TrainingData.json): JSON dataset of historical customer complaint logs.
* [package.json](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/package.json): Defines dependencies, scripts, and package metadata.
* [tsconfig.json](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/tsconfig.json): TypeScript configuration file.
* [nest-cli.json](file:///c:/Users/umer5/Documents/ProjectsBikter/CustomerSupportAssistant/nest-cli.json): NestJS CLI configuration details.

---

## 🛡️ License

This project is licensed under the MIT License.