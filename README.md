# Password Strength Analyzer

A web application that evaluates password strength in real-time using entropy analysis, checks against known breached password databases (Have I Been Pwned API), and provides improvement suggestions.

## Features

- **Real-time strength scoring** — Composite score using entropy and zxcvbn pattern analysis
- **Breach database lookup** — Checks Have I Been Pwned using k-anonymity (your password is never sent externally)
- **Entropy calculation** — Shannon entropy measurement of password randomness
- **Improvement suggestions** — Actionable tips to make your password stronger
- **No password storage** — Passwords are never logged, stored, or transmitted to third parties

## Tech Stack

- **Frontend:** React + TypeScript (Vite)
- **Backend:** Python (Flask)
- **Analysis:** zxcvbn, Shannon entropy
- **Breach checking:** Have I Been Pwned API with k-anonymity

## Getting Started

### Backend

```bash
cd backend
pip install -r requirements.txt
flask --app app run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server proxies `/api` requests to the Flask backend on port 5000.

## Running Tests

```bash
# Backend
cd backend
python -m pytest -v

# Frontend
cd frontend
npm test
```

## License

MIT
