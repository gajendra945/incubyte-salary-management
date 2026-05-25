# Planning and Architecture

## Goal
Build a minimal salary management application that supports employee CRUD and salary insights for an HR manager.

## Architecture
- Backend: FastAPI with SQLite for a lightweight relational store.
- Frontend: React with Vite and Material UI for a responsive user experience.
- Seed: A performant generator using bulk insert for 10,000 employees.

## Key decisions
- Use FastAPI because it provides clean endpoints, pydantic validation, and straightforward testing.
- Use SQLite to keep the deployment simple and self-contained.
- Use MUI to accelerate UI development and provide a usable HR dashboard quickly.
- Keep API endpoints RESTful and simple so insights are easy to consume from the UI.
