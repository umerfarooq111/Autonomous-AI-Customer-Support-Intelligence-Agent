from pydantic import BaseModel
from typing import List


class IntentInsight(BaseModel):
    intent: str
    description: str
    comment_count: int
    confidence_score: float
    sentiment: str
    severity: str
    suggested_action: str
    reason: str
    comments: List[str]



class CustomerInsightReport(BaseModel):
    platform: str
    total_comments: int
    overall_sentiment: str
    intents: List[IntentInsight]