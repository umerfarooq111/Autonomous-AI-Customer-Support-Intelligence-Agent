from app.agent.deep_agent import agent


def main():

    result = agent.invoke(
        {
            "messages":[
                {
                    "role":"user",
                    "content":
                    """
Analyze this social media post:

https://facebook.com/company/post_id

Find customer issues and recommend actions.
"""
                }
            ]
        }
    )


    if "structured_response" in result and result["structured_response"]:
        print("\n=== Final Customer Intelligence Report ===")
        print(result["structured_response"].model_dump_json(indent=2))
    else:
        print("\n=== Conversation History ===")
        for msg in result.get("messages", []):
            print(f"{msg.__class__.__name__}: {msg.content}")



if __name__ == "__main__":
    main()