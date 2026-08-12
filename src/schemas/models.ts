export interface CommentAnalysis {
  comment: string;
  problem: string;
  emotion: string;
  severity: string;
}

export interface IntentGroup {
  intent: string;
  description: string;
  comments: string[];
}

export interface ActionRecommendation {
  action: string;
  reason: string;
  priority: string;
}
