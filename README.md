// CertificationPracticeApp - React + Firebase (MVP)
// --------------------------------------------------
// Contents: a single-page React app scaffold using Firebase Auth + Firestore.
// Features implemented:
// - Email/password auth (signup / login)
// - Dashboard listing certifications and their exams (free + premium)
// - Exam player (30 qcm per exam) with immediate scoring
// - Last score, Taken/Not Taken, Passed (>=80%), labels: score, passed, premium, free
// - Simple premium "unlock" flow (mocked: admin unlock or purchase placeholder)
// - Data model seed example
//
// How to use:
// 1) Create Firebase project, enable Email/Password auth, create Firestore database (test mode OK for dev)
// 2) Copy .env.example -> .env.local and fill REACT_APP_FIREBASE_* values
// 3) npm install
// 4) npm run dev (or npm start) — this scaffold assumes Vite, but it works with CRA with minor fixes
//
// File tree (all files included below):
// package.json
// vite.config.js
// .env.example
// src/main.jsx
// src/index.css (Tailwind base set up minimal)
// src/App.jsx
// src/firebase.js
// src/data/seedExams.json
// src/pages/Login.jsx
// src/pages/Register.jsx
// src/pages/Dashboard.jsx
// src/pages/CertificationPage.jsx
// src/pages/ExamPlayer.jsx
// src/components/Nav.jsx
// src/components/ExamCard.jsx
// src/utils/scoring.js
// src/styles/tailwind.css (minimal placeholder)
// public/index.html
