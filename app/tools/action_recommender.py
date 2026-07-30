from langchain_core.tools import tool
from app.llm.openai import get_llm

llm = get_llm()


@tool
def recommend_actions(intents: str):
    """
    Recommend support/business actions.
    """

    prompt = f"""
Given these customer intents:

{intents}


Suggest:

1. Support action
2. Priority
3. Reason
"""

    response = llm.invoke(prompt)

    return response.content