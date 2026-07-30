from langchain_core.tools import tool
from app.llm.openai import get_llm


llm = get_llm()


@tool
def analyze_comments(comments: str):
    """
    Analyze customer comments and extract problems.
    """

    prompt = f"""
Analyze these customer comments.

Comments:
{comments}

Identify:
- main problem
- customer emotion
- severity

Return structured insights.
"""

    response = llm.invoke(prompt)

    return response.content