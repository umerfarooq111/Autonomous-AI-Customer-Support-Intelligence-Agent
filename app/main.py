from app.agent.deep_agent import agent


def main():
    print("=" * 60)
    print("AI Customer Intelligence Agent")
    print("Enter a social media post URL to analyze.")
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