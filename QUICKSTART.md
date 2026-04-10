# ⚡ Quick Start (5 minutes)

## TL;DR - Get Running Fast

### 1️⃣ **MongoDB Setup (1 min)**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create free cluster
- Create user with password
- Copy connection string
- Whitelist all IPs for dev

### 2️⃣ **Backend (.env setup)**
```bash
cd backend
cp .env.example .env  # Or create .env file manually
# Add to .env:
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/task_manager
JWT_SECRET=your-secret-key-here
```

### 3️⃣ **Start Backend**
```bash
cd backend
npm install  # First time only
npm run dev
# Should show: "MongoDB connected" and "Server running on 5000"
```

### 4️⃣ **Start Frontend** (new terminal)
```bash
cd frontend
npm install  # First time only
npm run dev
# Opens: http://localhost:5173
```

### 5️⃣ **Test It**
1. Register → Login
2. Create task with due time = 1 minute from now
3. Wait for alarm 🔔
4. Enjoy!

---

## 📁 What You Got

### ✅ Backend Features
- ✓ User authentication (JWT)
- ✓ MongoDB database
- ✓ Task CRUD API
- ✓ Protected routes

### ✅ Frontend Features
- ✓ React with Hooks
- ✓ Responsive design (Tailwind)
- ✓ Dark mode
- ✓ Real-time task updates
- ✓ Search & filter

### ✅ Alarm System (The Star! 🌟)
- ✓ Checks every second
- ✓ Plays looping sound 🔔
- ✓ Shows red toast notification
- ✓ Highlights overdue tasks
- ✓ Stop/Snooze/Complete options
- ✓ Works on background tabs

---

## 🎯 File Structure

```
Task_Manager/
├── backend/          # Express + MongoDB API
│   ├── models/       # User & Task schemas
│   ├── routes/       # API endpoints
│   ├── controllers/  # Business logic
│   └── server.js     # Main server
│
├── frontend/         # React + Vite
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── context/      # State management
│   │   ├── hooks/        # useAuth, useAlarm
│   │   └── App.jsx       # Main app
│   └── public/           # Static files
│
├── README.md         # Full documentation
├── SETUP.md          # Detailed setup guide
└── QUICKSTART.md     # This file!
```

---

## 🔥 The Alarm System Explained

### How It Works
1. **Every 1 second**, checks all tasks
2. **Compares:** current time >= task due time?
3. **If yes:**
   - 🔊 Plays alarm.mp3 on loop
   - 🔔 Shows red toast notification
   - 🎨 Highlights task red on dashboard
4. **User can:**
   - Stop alarm
   - Snooze 5 minutes
   - Mark task complete (stops alarm)

### Audio
- Uses `/public/alarm.mp3` if available
- Falls back to Web Audio API beep

### Code Location
- **Logic:** `frontend/src/hooks/useAlarm.js`
- **UI:** `frontend/src/components/AlarmNotification.jsx`
- **Context:** `frontend/src/context/TaskContext.jsx`

---

## 🔧 Configuration

### Backend (.env)
```env
MONGO_URI=              # MongoDB connection string
JWT_SECRET=             # Secret for signing tokens
PORT=5000               # Server port
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📱 API Endpoints

### Public
- `POST /api/auth/register` - Sign up
- `POST /api/auth/login` - Sign in

### Protected (need token)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/complete` - Mark complete
- `PATCH /api/tasks/:id/snooze` - Snooze alarm

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB won't connect | Check credentials in .env |
| Port 5000 in use | Change PORT or kill process |
| Frontend blank | Check console (F12), ensure backend running |
| Alarm won't play | Check browser audio permissions, add alarm.mp3 |
| Tasks won't load | Log out/in, clear localStorage |

---

## 🚀 What's Next?

### To Customize
1. Edit `frontend/tailwind.config.js` for colors
2. Change alarm duration in `useAlarm.js`
3. Modify email validation in `User.js`

### To Deploy
1. Backend: Push to Heroku/Railway
2. Frontend: Push to Vercel/Netlify
3. Database: Already on MongoDB Atlas!

### To Extend
- Add categories/tags
- Recurring tasks
- Task notes
- Sharing with team
- Mobile app

---

## 💡 Key Files

### Must Know
- `backend/server.js` - Express app
- `backend/models/` - Database schemas
- `frontend/src/hooks/useAlarm.js` - **Alarm logic**
- `frontend/src/App.jsx` - Main routes

### Useful
- `backend/.env` - Backend config
- `frontend/.env` - Frontend config
- `frontend/src/components/Dashboard.jsx` - Main UI
- `frontend/tailwind.config.js` - Styling

---

## 🎓 Learning Path

1. **Start Here:** Run the app and test features
2. **Explore:** Look at backend API in Postman
3. **Understand:** Read `useAlarm.js` hook
4. **Customize:** Change colors, texts, durations
5. **Extend:** Add your own features!

---

## 📚 Full Documentation

- **README.md** - Complete overview
- **SETUP.md** - Step-by-step setup with images
- **Code comments** - Throughout the project

---

## ✨ You're All Set!

Your Task Manager is ready to use with:
- ✅ Full authentication
- ✅ Task management
- ✅ **Loud alarm notifications**
- ✅ Dark mode
- ✅ Responsive design
- ✅ Real-time updates

**Happy task managing!** 🚀
