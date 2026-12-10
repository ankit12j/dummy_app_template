# Dummy App Template

A minimal FastAPI + React/TypeScript/Vite playground. Data is in-memory; there is no database.

## Run locally

Frontend:

```bash
npm install
npm test
npm run dev
```

Backend (in a second terminal):

```bash
python -m venv .venv
# macOS/Linux:
source .venv/bin/activate
# Windows PowerShell:
# .venv\\Scripts\\Activate.ps1
pip install -r requirements-dev.txt
uvicorn app:app --reload --port 8000
pytest tests/
```

Build the frontend, then serve the built files through FastAPI:

```bash
npm run build
uvicorn app:app --reload --port 8000
```

Open http://localhost:8000. The Vite dev server is available at http://localhost:5173.

## File layout

```text
.
├── app.py
├── app.yaml
├── requirements.txt
├── requirements-dev.txt
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── .gitignore
├── README.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── context/AppContext.tsx
│   ├── services/api.ts
│   ├── utils/formulas.ts
│   └── __tests__/formulas.test.ts
└── tests/
    └── test_api.py
```
Git Demo Line


## New Feature
Inventory Management

## Pull Request Practice
This change will be submitted through a GitHub Pull Request.