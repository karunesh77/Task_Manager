# 🎯 Task Manager - Full Stack Application

A modern, full-stack task management application with loud alarm notifications, built with React, Node.js, and MongoDB.

## ✨ Features

### Core Features
- **User Authentication** - Secure JWT-based authentication
- **Create, Edit, Delete Tasks** - Full CRUD operations
- **Mark Tasks Complete** - Check off completed tasks
- **Priority Levels** - Low, Medium, High priority indicators
- **Due Date & Time** - Set specific due dates and times
- **Task Filtering** - Filter by All, Completed, or Pending
- **Search Tasks** - Real-time search across task titles and descriptions

### 🔥 Key Feature: Alarm Notifications
- **Loud Audio Alert** - Plays a looping alarm sound when task time is reached
- **Visual Notifications** - Toast notification shows overdue tasks with details
- **Task Highlighting** - Overdue tasks highlighted in red
- **Stop Alarm Button** - Manually stop the alarm sound
- **Mark Complete** - Completing a task stops the alarm
- **Snooze Option** - Snooze for 5 minutes to temporarily silence alarm
- **Background Tab Support** - Browser notifications work even on background tabs

### Extra Features
- **Dark Mode** - Toggle between light and dark themes (persistent)
- **Task Statistics** - View total, completed, and overdue task counts
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Updates** - Instant feedback on all operations

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **date-fns** - Date formatting

### Backend
- **Node.js & Express** - Server framework
- **MongoDB** - Database (Atlas cloud)
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin support

## 📋 Project Structure

```
Task_Manager/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with auth
│   │   └── Task.js          # Task schema
│   ├── routes/
│   │   ├── auth.js          # Authentication endpoints
│   │   └── tasks.js         # Task CRUD endpoints
│   ├── middleware/
│   │   └── auth.js          # JWT verification
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── server.js            # Express app
│   ├── package.json
│   └── .env                 # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── AlarmNotification.jsx
│   │   │   └── Auth/
│   │   │       ├── Login.jsx
│   │   │       └── Register.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── TaskContext.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useAlarm.js    # Core alarm system
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   │   └── alarm.mp3        # Alarm sound file
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── index.html
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account (free tier)

### 1. MongoDB Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free tier cluster
3. Create a database user with a strong password
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file and add:
# MONGO_URI=your_connection_string_here
# JWT_SECRET=your_secret_key_here
# PORT=5000
# FRONTEND_URL=http://localhost:5173

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Add alarm sound
# Download a .mp3 alarm sound and place it in public/alarm.mp3
# Or use the Web Audio API fallback (will generate a beep)

# Start frontend dev server
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📖 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)

### Tasks (All require JWT token)
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/complete` - Mark task complete
- `PATCH /api/tasks/:id/snooze` - Snooze task alarm

## 🔔 How the Alarm System Works

### Frontend Logic (useAlarm hook)
1. **Every second**, checks all user tasks
2. **Compares** current time with task due time
3. **Triggers alarm** if: `dueTime <= currentTime && !completed && !snoozed`
4. **Plays audio** - Loops continuously until stopped
5. **Shows notification** - Toast displays all overdue tasks
6. **Highlights tasks** - Red border on overdue tasks in dashboard

### Audio Setup
- Place `alarm.mp3` in `/frontend/public/` folder
- Or the app will use Web Audio API to generate a beep sound
- Audio loops automatically until user stops it

### Stop Alarm
- Click "Stop Alarm" button in toast notification
- Mark task as complete (also stops alarm)
- Snooze for 5 minutes
- Completing or snoozing also marks `notified=true` in DB

## 🎨 Customization

### Change Alarm Sound
1. Download a `.mp3` file
2. Save as `public/alarm.mp3`
3. Restart frontend dev server

### Customize Colors
Edit `frontend/tailwind.config.js` colors section

### Change Snooze Duration
Edit `frontend/src/hooks/useAlarm.js` - default is 5 minutes

### Adjust Check Interval
Edit the `setInterval(1000)` in `useAlarm.js` (currently checks every second)

## 🔐 Security Notes

- **JWT Tokens** stored in localStorage
- **Passwords** hashed with bcryptjs
- **API** protected with JWT middleware
- **Environment variables** for sensitive data
- **CORS** configured for frontend only

⚠️ **For Production:**
- Use `https://` only
- Implement refresh tokens
- Store JWT in httpOnly cookies
- Add rate limiting
- Use environment-based configuration

## 🧪 Testing the Alarm

1. **Login/Register** and create a task
2. **Set due time** to 1 minute from now
3. **Wait** or set time to current time
4. **Alarm triggers** when due time is reached
5. **Hear sound** and see notification toast
6. **Click "Stop"** to silence alarm

## 📱 Mobile Support

- Responsive design works on mobile
- Touch-friendly buttons
- Works in mobile browsers
- Browser notifications on supported devices
- Vibration feedback when alarm triggers (if supported)

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection string
- Verify JWT_SECRET is set
- Ensure port 5000 is not in use
- Check Node.js version compatibility

### Frontend won't load
- Clear browser cache
- Check VITE_API_URL in .env
- Ensure backend is running
- Check browser console for errors

### Alarm won't play
- Check if alarm.mp3 exists in public/
- Check browser volume settings
- Check browser console for audio errors
- Allow autoplay in browser settings
- Try refreshing the page

### Tasks not loading
- Check JWT token in localStorage
- Verify user is logged in
- Check backend is running
- Check network requests in browser DevTools

## 🚀 Deployment

### Backend (Heroku)
1. Create Heroku account
2. Deploy Express app
3. Set environment variables
4. Update FRONTEND_URL

### Frontend (Netlify/Vercel)
1. Build: `npm run build`
2. Deploy `dist/` folder
3. Set API_URL for production

## 📝 License

MIT License - Feel free to use this project!

## 🎉 Enjoy!

Your task manager is ready to use. Happy task managing! 🚀
