import os
import json
from langchain_core.messages import SystemMessage, HumanMessage
from app.agent.deep_agent import create_agent, agent as fallback_agent
from app.agent.trainprompt import TRAIN_SYSTEM_PROMPT
from app.agent.analyzecomment import ANALYZE_SYSTEM_PROMPT
from app.llm.openai import get_llm


def main():
    print("=" * 60)
    print("AI Customer Intelligence Agent")
    print("=" * 60)

    # 1. Startup Training Phase
    print("\n[Step 1/2] Training Phase: Learning customer behavior & complaint patterns...")
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    training_data_path = os.path.join(base_dir, "TrainingData.json")

    agent = fallback_agent

    if os.path.exists(training_data_path):
        try:
            print(f" -> Loading training dataset from {training_data_path}...")
            with open(training_data_path, "r", encoding="utf-8") as f:
                training_data = json.load(f)

            print(" -> Querying LLM to extract domain knowledge from TrainingData.json...")
            llm = get_llm()
            messages = [
                SystemMessage(content=TRAIN_SYSTEM_PROMPT),
                HumanMessage(content=f"Here is the TrainingData.json dataset:\n\n{json.dumps(training_data, indent=2)}")
            ]
            response = llm.invoke(messages)
            domain_knowledge = response.content

            print(" -> Training completed successfully! Injecting domain knowledge...")
            dynamic_prompt = ANALYZE_SYSTEM_PROMPT.replace("{domain_knowledge}", domain_knowledge)
            agent = create_agent(dynamic_prompt)
            print(" -> Agent is now trained and fully loaded.")

        except Exception as e:
            print(f" WARNING: Dynamic training failed ({e}). Falling back to pre-compiled domain knowledge...")
    else:
        print(" WARNING: TrainingData.json not found! Falling back to pre-compiled domain knowledge...")

    # 2. Analysis Phase
    print("\n[Step 2/2] Analysis Phase: Ready for social media URL.")
    print("Type 'q' to quit.")
    print("=" * 60)

    while True:
        url = input("\nEnter social media post URL: ").strip()

        if url.lower() in {"q", "quit", "exit"}:
            print("\nExiting AI Customer Intelligence Agent...")
            break

        if not url:
            print("Error: URL cannot be empty.")
            continue

        print("\nProcessing... please wait (this might take a few moments)...")
        try:
            result = agent.invoke(
                {
                    "messages": [
                        {
                            "role": "user",
                            "content": f""" Analyze this social media post: {url}

Find customer issues and recommend actions.
""",
                        }
                    ]
                }
            )

            if result.get("structured_response"):
                print("\n=== Final Customer Intelligence Report ===")
                print(result["structured_response"].model_dump_json(indent=2))
            else:
                print("\n=== Conversation History ===")
                for msg in result.get("messages", []):
                    print(f"{msg.__class__.__name__}: {msg.content}")

        except Exception as e:
            print(f"\nError: {e}")
            print("Please try another URL.")


if __name__ == "__main__":
    main()