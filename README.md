# Salary Management Assessment

A full-stack salary management tool built for an HR manager persona.

## What is included

- Backend: FastAPI + SQLite
- Frontend: React + Vite + MUI
- Seed script: generates 10,000 employees using `first_names.txt` and `last_names.txt`
- Tests: FastAPI + pytest for core CRUD and insights
- Planning artifacts: `planning.md`, `ai-prompts.md`

## Getting started

### Backend

1. Navigate to `backend`
2. Create a virtual environment and install dependencies:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```
3. Seed the database:
   ```powershell
   python seed.py
   ```
4. Run the backend:
   ```powershell
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

### Frontend

1. Navigate to `frontend`
2. Install packages:
   ```powershell
   npm install
   ```
3. Run the frontend:
   ```powershell
   npm run dev -- --host 127.0.0.1
   ```
4. Open `http://127.0.0.1:5173`

### Tests

From `backend`:
```powershell
pytest
```
