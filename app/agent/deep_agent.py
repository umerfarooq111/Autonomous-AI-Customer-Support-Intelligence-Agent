from deepagents import create_deep_agent
from app.llm.openai import get_llm
from app.agent.analyzecomment import SYSTEM_PROMPT
from app.schemas.output import CustomerInsightReport
from app.tools.scrapper import (
    detect_platform,
    extract_comments
)


tools = [
    # Extraction & Routing
    detect_platform,
    extract_comments
]


agent = create_deep_agent(
    model=get_llm(),
    tools=tools,
    system_prompt=SYSTEM_PROMPT,
    response_format=CustomerInsightReport
)


def create_agent(system_prompt: str):
    return create_deep_agent(
        model=get_llm(),
        tools=tools,
        system_prompt=system_prompt,
        response_format=CustomerInsightReport
    )