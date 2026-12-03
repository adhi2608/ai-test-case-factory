# AI Test Case Factory

An AI-assisted prototype for generating test cases from programming problem statements and evaluating submitted Python solutions.

> Initial scaffold: confirm the official Coding Task Factory challenge requirements before finalizing the feature scope.

## Planned workflow
1. Enter a programming problem statement.
2. Generate candidate normal, boundary, and edge test cases with an AI model.
3. Review and edit generated cases.
4. Run a Python solution against selected cases in a properly isolated sandbox.
5. Review pass/fail results and an evaluation summary.

## Structure
- `backend/` — FastAPI service and test-generation modules.
- `frontend/` — React user interface.

## Backend setup
Requires Python 3.11+.

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API docs: http://127.0.0.1:8000/docs

## Frontend setup
Requires Node.js 20+.

```bash
cd frontend
npm install
npm run dev
```

## Safety
Do not execute untrusted code directly in the API process. Integrate a hardened external sandbox with CPU, memory, time, filesystem, and network limits before enabling code execution.

AI integration and code execution are intentionally placeholders until the official requirements and safe execution environment are confirmed. Never commit API keys; use environment variables.
