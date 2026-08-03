from pydantic import BaseModel
from typing import List


class CommentDetail(BaseModel):
    text: str
    author: str


class IntentInsight(BaseModel):
    intent: str
    description: str
    suggested_action: str
    reason: str
    comments: List[CommentDetail]



class CustomerInsightReport(BaseModel):
    platform: str
    total_comments: int
    overall_sentiment: str
    intents: List[IntentInsight]