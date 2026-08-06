from pydantic import BaseModel
from typing import List


class IntentInsight(BaseModel):
    intent: str


class CustomerInsightReport(BaseModel):
    intents: List[IntentInsight]
