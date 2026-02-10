# Hackathon 2 Phase 2: Todo Full Stack Web Application

This is a full-stack Todo application with:
- Frontend: Next.js application in the `frontend/` directory
- Backend: FastAPI application in the `backend/` directory

## Project Structure
```
├── backend/          # FastAPI backend with JWT authentication
├── frontend/         # Next.js frontend with Tailwind CSS
├── specs/            # Specification files
├── history/          # Prompt history records
├── .specify/         # SpecKit Plus configuration
├── vercel.json       # Vercel deployment configuration (deploys frontend)
└── README.md
```

## Local Development

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

## Deployment
- The frontend Next.js app is deployed to Vercel using the configuration in `vercel.json`
- The backend API needs to be deployed separately (to a service that supports Python/FastAPI)




