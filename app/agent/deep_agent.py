from deepagents import create_deep_agent

from app.llm.openai import get_llm
from app.agent.prompts import SYSTEM_PROMPT
from app.schemas.output import CustomerInsightReport

from app.tools.scrapper import (
    detect_platform,
    extract_comments
)
from app.tools.comment_analyzer import analyze_comments
from app.tools.intent_creator import discover_intents
from app.tools.action_recommender import recommend_actions
from app.tools.report import generate_report


tools = [
    # Extraction
    detect_platform,
    extract_comments,

    # Intelligence
    analyze_comments,
    discover_intents,
    recommend_actions,

    # Output
    generate_report
]


agent = create_deep_agent(
    model=get_llm(),
    tools=tools,
    system_prompt=SYSTEM_PROMPT,
    response_format=CustomerInsightReport
)