from pydantic import BaseModel
from typing import List


class CommentDetail(BaseModel):
    text: str
    author: str


class IntentInsight(BaseModel):
    intent: str
    description: str
    comment_count: int
    confidence_score: float
    sentiment: str
    severity: str
    suggested_action: str
    reason: str
    comments: List[CommentDetail]


class ExecutiveSummary(BaseModel):
    total_comments_analyzed: int
    total_replies_analyzed: int
    overall_sentiment: str
    total_intents_discovered: int
    most_frequent_intent: str
    highest_priority_issue: str
    emerging_issues: List[str]
    customer_health_assessment: str


class CustomerInsightReport(BaseModel):
    platform: str
    total_comments: int
    executive_summary: ExecutiveSummary
    intents: List[IntentInsight]