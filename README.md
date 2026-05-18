# AI-Based Employee Performance Analytics & Recommendation System

## Overview
This is a complete, production-ready MERN stack application designed to help HR managers and administrators securely manage employee profiles, track skill competencies, and utilize advanced generative AI models (via OpenRouter API) to generate insightful promotion recommendations, rank employees, and identify skill gaps.

## Features
- **Employee Management**: CRUD operations for employee profiles, tracking skills, department, and performance scores.
- **AI Analytics Engine**: Seamless integration with OpenRouter API (gpt-5.2 / gemini-2.5-flash) to evaluate employees and generate structured JSON insights.
- **Dynamic Dashboard**: Recharts-based data visualizations including pie charts for departments and bar charts for performance metrics.
- **Advanced Search & Filtering**: Real-time filtering by department, search by name, and sorting algorithms.
- **Security**: Robust JWT authentication and bcrypt password hashing.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Recharts, Axios, React Hot Toast
- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, OpenRouter API
- **Deployment Ready**: Configured for Render & GitHub.

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd employee-performance-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Configure `.env` in the `backend` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=supersecretjwtkey_12345
OPENROUTER_API_KEY=your_openrouter_api_key
NODE_ENV=development
```
Seed the database (Optional but recommended):
```bash
npm run seed
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```
Start the frontend server:
```bash
npm run dev
```
Access the application at `http://localhost:3000`.

---

## Deployment Guide (Render)

### Backend Deployment
1. Go to [Render](https://render.com) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Root Directory: `backend`
4. Build Command: `npm install`
5. Start Command: `node server.js`
6. Environment Variables: Add `MONGODB_URI`, `JWT_SECRET`, and `OPENROUTER_API_KEY`.

### Frontend Deployment
1. Go to Render and create a new **Static Site**.
2. Connect your GitHub repository.
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Publish Directory: `dist`
6. Add a rewrite rule for React Router:
   - Source: `/*`
   - Destination: `/index.html`
   - Action: `Rewrite`

---

## GitHub Initialization
To push this project to GitHub:
```bash
# In the root folder
git init
git add .
git commit -m "Initial commit: Complete MERN HR AI Application"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

*(Ensure you create a `.gitignore` in both frontend and backend ignoring `node_modules` and `.env`)*

---

## Troubleshooting
- **MongoDB Connection Fails**: Ensure your IP is whitelisted in MongoDB Atlas under Network Access.
- **AI Recommendation returns Mock Data**: This means your `OPENROUTER_API_KEY` is missing or invalid. Check your `.env` file.
- **CORS Errors**: Ensure the frontend port matches the CORS origin allowed in the backend (currently allowing all).
