from pydantic import BaseModel
from typing import List


class CommentAnalysis(BaseModel):
    comment: str
    problem: str
    emotion: str
    severity: str


class IntentGroup(BaseModel):
    intent: str
    description: str
    comments: List[str]


class ActionRecommendation(BaseModel):
    action: str
    reason: str
    priority: str