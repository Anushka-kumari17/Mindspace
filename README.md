# 🧠 MindSpace — AI-Powered Mental Wellness Platform

## 🌐 Live Demo

🔗 [Visit MindSpace](https://mindspace-e8oo.vercel.app/)

> The live frontend is deployed on Vercel.

---

## 📌 About the Project

MindSpace is a full-stack mental wellness platform designed to provide students and professionals with a supportive digital space for managing their emotional well-being.

The platform allows users to maintain personal journals, track their moods, receive personalised recommendations, interact with a supportive chat assistant, complete self-assessments, book counselling sessions, and participate in gamified wellness activities.

MindSpace uses a React frontend, Node.js and Express backend, and Supabase for database management and authentication.

---

## ✨ Key Features

- 🔐 User authentication and authorization
- 📝 Personal journal with emotion analysis
- 😊 Mood tracking with weekly and monthly trends
- 🤖 Supportive chat assistant
- 📊 Self-assessments for stress, anxiety, burnout, and sleep
- 🎵 Personalised music recommendations
- 📚 Book recommendations
- 💭 Motivational quotes and positive content
- 🎯 Wellness activities
- 👨‍⚕️ Counselling session booking
- 🔔 Notifications and user preferences
- 🏆 Gamification with streaks, points, and badges
- 🔍 Search functionality
- 👨‍💻 Admin dashboard
- 🚨 High-risk language detection and supportive messaging

---

## 🛠️ Technologies Used

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- Recharts

### Backend

- Node.js
- Express.js
- REST APIs

### Database and Authentication

- Supabase
- PostgreSQL
- Supabase Authentication

### Deployment

- Vercel
- Render
- Supabase

---

# 📂 Project Structure

```text
mindspace/
├── backend/          Node.js + Express + Supabase API
│   ├── config/       Supabase client
│   ├── sql/          Database schema
│   ├── routes/       REST API endpoints
│   ├── middleware/   Authentication middleware
│   ├── utils/        AI analysis logic
│   └── server.js
│
└── frontend/         React (Vite) application
    └── src/
        ├── pages/       Application pages
        ├── components/  Reusable components
        ├── context/     Authentication context
        └── services/    API services
