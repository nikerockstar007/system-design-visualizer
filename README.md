# 🚀 System Design Visualizer

Generate interactive system design diagrams from simple prompts like "Design Uber" or "Design Netflix".

This project combines AI + full-stack engineering to transform ideas into scalable architecture visuals.

---

## ✨ Features

- 🧠 AI-powered system design generation  
- 📊 Interactive architecture diagrams  
- 💾 Save and manage designs (Supabase DB)  
- ⚡ Real-time rendering  
- 🎨 Clean, modern UI  

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Flow

### Backend
- Node.js
- Express
- OpenAI API

### Database
- Supabase (PostgreSQL)

---

## 📸 Demo

Example prompt: **Design Uber**

Generated architecture includes:
- API Gateway
- Ride Matching Service
- User & Driver Database
- Payment Service
- Redis Cache

---

## ⚙️ Setup Instructions

### 1. Clone the repo
git clone https://github.com/nikerockstar007/system-design-visualizer.git
cd system-design-visualizer

---

### 2. Install dependencies

Frontend:
npm install

Backend:
cd server
npm install

---

### 3. Environment Variables

Create `.env` in root:

OPENAI_API_KEY=your_openai_key
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key

---

### 4. Run the app

Start backend:
npm run server

Start frontend:
npm run dev

---

## 🌐 Deployment

- Frontend → Vercel  
- Backend → Render  
- Database → Supabase  

---

## 🚧 Future Improvements

- 🔐 Google Login (Auth)
- 📁 Shareable design links
- 📤 Export diagrams (PNG/PDF)
- 📊 Version history
- 🤖 Better AI suggestions

---

## 👨‍💻 Author

Nikhil Vishnu Chowdary  
Master’s in Information Systems (UMBC)  
Full-stack + AI Enthusiast  

---

## ⭐ Contribute

Feel free to fork and improve 🚀