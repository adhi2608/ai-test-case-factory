from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Test Case Factory API",
    description="Prototype API for generating and evaluating coding test cases.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-test-case-factory"}

@app.get("/")
def root():
    return {"message": "AI Test Case Factory API", "docs": "/docs"}
