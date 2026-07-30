from langchain_core.tools import tool
from app.llm.openai import get_llm

llm = get_llm()


@tool
def discover_intents(comments: str) -> str:
    """
    Discover customer intents dynamically from comments.
    """

    prompt = f"""
Analyze these customer comments:

{comments}


Identify and group the complaints into distinct, dynamic intents. Do not use predefined labels.
For each intent, provide:
1. Intent name (e.g. "Billing Issue", "Login Failure")
2. Description
3. Severity
4. Count of comments

Return the list of discovered intents.
"""

    response = llm.invoke(prompt)

    return response.content
