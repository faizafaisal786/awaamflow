from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class AgentStep(BaseModel):
    agent_name: str
    action: str
    thought: str
    output: str
    status: str = "completed"

class OrchestrationResponse(BaseModel):
    processed_text: str
    job_category: str
    estimated_budget: float
    matched_worker: str
    accent_detected: str
    status: str
    confidence_score: float
    execution_steps: List[AgentStep]
    meta: Dict[str, Any]
