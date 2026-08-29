# Expense Tracker (MERN Stack)

A full-stack income/expense tracker with JWT auth, dashboard analytics (Pie/Bar/Line charts),
CRUD for income & expenses, and Excel export — matching the project from this tutorial:
https://youtu.be/PQnbtnsYUho

## Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS + Recharts + Axios + React Router
- **Backend:** Node.js + Express + MongoDB (Mongoose) + JWT + Multer + ExcelJS

## Project Structure
```
expense-tracker/
├── backend/
│   ├── config/db.js
│   ├── models/        (User, Income, Expense)
│   ├── controllers/   (auth, income, expense, dashboard)
│   ├── routes/
│   ├── middleware/    (JWT auth, image upload)
│   ├── uploads/        <- profile images stored here
│   └── server.js
└── frontend/
    └── src/
        ├── pages/       (Login, SignUp, Dashboard, Income, Expense)
        ├── components/  (Sidebar, Navbar, charts, forms, modal, etc.)
        ├── context/     (AuthContext)
        └── utils/       (axios instance, API paths, helpers)
```

## Setup Instructions

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Edit `.env` and fill in:
- `MONGO_URI` — get a free connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- `JWT_SECRET` — any long random string

Run the backend:
```bash
npm run dev
```
Server runs on `http://localhost:8000`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173`

## Features Implemented
- ✅ JWT-based Signup/Login
- ✅ Dashboard with Total Balance, Income, Expense summary cards
- ✅ Pie chart (financial overview), Bar charts (30/60-day trends), Line chart (income trend)
- ✅ Add / view / delete income entries with custom emoji icons
- ✅ Add / view / delete expense entries with custom emoji icons
- ✅ Export income & expense data to Excel (.xlsx)
- ✅ Profile image upload endpoint (Multer)
- ✅ Fully responsive sidebar-based layout

## Not Yet Implemented (planned next)
- 🔲 RAG-based natural language querying over financial data
- 🔲 Forgot Password with email recovery

## Notes
- The frontend axios instance points to `http://localhost:8000` by default — update
  `frontend/src/utils/axiosInstance.js` if your backend runs elsewhere.
- Uploaded profile images are served from `backend/uploads/` — make sure this folder exists
  (it's already created) and is writable.
