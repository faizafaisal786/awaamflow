from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from orchestrator import orchestrator
from schemas import OrchestrationResponse
import uvicorn
from loguru import logger

app = FastAPI(
    title="AwaamFlow | Multi-Agent Command Center",
    description="Event-Driven Orchestration Engine for Micro-Enterprise Logistics",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class OrchestrationRequest(BaseModel):
    user_voice_string: str

@app.get("/")
def read_root():
    return {
        "status": "AwaamFlow 2.0 Engine Online",
        "engine": "Multi-Agent Neural Router",
        "version": "2.0.0"
    }

@app.post("/api/orchestrate", response_model=OrchestrationResponse)
async def orchestrate(request: OrchestrationRequest):
    try:
        logger.info(f"Orchestrating request: {request.user_voice_string}")
        result = await orchestrator.process_request(request.user_voice_string)
        return result
    except Exception as e:
        logger.error(f"Orchestration failure: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
