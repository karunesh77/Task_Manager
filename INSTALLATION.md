# 🔧 Installation Guide

## Prerequisites
Before you start, make sure you have:
- ✅ Node.js v14 or higher ([Download](https://nodejs.org))
- ✅ npm (comes with Node.js)
- ✅ MongoDB Atlas account (free tier) ([Sign up](https://www.mongodb.com/cloud/atlas))
- ✅ A code editor (VS Code recommended)

Verify installation:
```bash
node --version    # Should show v14.0.0 or higher
npm --version     # Should show 6.0.0 or higher
```

---

## Part 1: MongoDB Atlas Setup ⚙️

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Start Free"
3. Create an account with email and password
4. Verify your email

### Step 2: Create a Cluster
1. Click "Create" on the home page
2. Select "Free" tier (M0 Sandbox)
3. Choose your region closest to you
4. Name: `task-manager` (or any name)
5. Click "Create Cluster"
6. **Wait 3-5 minutes** for cluster to be created

### Step 3: Create Database User
1. Go to **Security** → **Database Access**
2. Click "Add New Database User"
3. Choose "Password" authentication method
4. **Username:** `admin`
5. **Password:** Create a strong password (e.g., `MyPassword123!@`)
   - Save this password somewhere safe!
6. **Database User Privileges:** Select "Built-in Role"
7. Choose **"Admin"** role for development
8. Click "Add User"

### Step 4: Whitelist Your IP
1. Go to **Security** → **Network Access**
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (allows 0.0.0.0/0)
4. For production: Add specific IP
5. Click "Confirm"

### Step 5: Get Connection String
1. Go to **Databases** and click "Connect"
2. Select "Drivers"
3. Choose **"Node.js"** from the dropdown
4. Select version **4.1 or later**
5. Copy the connection string
6. It looks like:
```
mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/task_manager?retryWrites=true&w=majority
```
7. Replace `password` with your actual password
8. **Keep this string safe!** You'll need it in the next section

---

## Part 2: Backend Installation 🚀

### Step 1: Open Terminal/Command Prompt
- Windows: `Win + R`, type `cmd`, press Enter
- Mac: `Cmd + Space`, type `terminal`, press Enter
- Linux: `Ctrl + Alt + T`

### Step 2: Navigate to Backend Folder
```bash
cd path/to/Task_Manager/backend
```

Example:
```bash
cd C:\Users\YourName\Task_Manager\backend
```

### Step 3: Install Dependencies
```bash
npm install
```

This installs:
- express (web framework)
- mongoose (database)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- dotenv (environment variables)
- cors (cross-origin support)

**Takes 2-5 minutes. Watch for any warnings.**

### Step 4: Create .env File
Create a new file named `.env` in the `backend/` folder:

**Mac/Linux:**
```bash
touch .env
```

**Windows (use an editor):**
1. Right-click in `backend/` folder
2. Select "New" → "Text Document"
3. Rename to `.env`
4. Edit it

### Step 5: Add Environment Variables
Copy this into your `.env` file:

```env
MONGO_URI=mongodb+srv://admin:MyPassword123!@cluster0.xxxxx.mongodb.net/task_manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_change_this_12345
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Important:** 
- Replace `MyPassword123!` with your actual MongoDB password
- Replace `cluster0.xxxxx` with your cluster information
- Use a random string for `JWT_SECRET`

### Step 6: Start Backend Server
```bash
npm run dev
```

**Expected output:**
```
MongoDB connected
Server is running on port 5000
```

**Keep this terminal open!** Don't close it.

---

## Part 3: Frontend Installation 🎨

### Step 1: Open NEW Terminal/Command Prompt
Keep the backend terminal running in the background!

### Step 2: Navigate to Frontend Folder
```bash
cd path/to/Task_Manager/frontend
```

Example:
```bash
cd C:\Users\YourName\Task_Manager\frontend
```

### Step 3: Install Dependencies
```bash
npm install
```

This installs:
- react
- vite (build tool)
- tailwindcss (styling)
- axios (HTTP client)
- date-fns (date formatting)
- react-hot-toast (notifications)

**Takes 2-5 minutes.**

### Step 4: Create .env File
Create a new file named `.env` in the `frontend/` folder (same as backend)

Add this line:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Add Alarm Sound (Optional)

The app can work without this, but it's better with an actual alarm sound.

**Option A: Quick Fallback**
- Skip this step
- App will use a programmatic beep

**Option B: Real Alarm Sound**
1. Download an alarm sound:
   - Search "free alarm sound" on Google
   - Download from freesound.org
   - File should be .mp3 format
   - 2-5 seconds long is ideal

2. Save as `frontend/public/alarm.mp3`

3. Check the file exists:
   - Windows: `frontend\public\alarm.mp3` should exist
   - Mac: `frontend/public/alarm.mp3` should exist

### Step 6: Start Frontend Server
```bash
npm run dev
```

**Expected output:**
```
  VITE v4.4.9  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## Part 4: Verify Everything Works ✅

### Step 1: Open Browser
Go to: `http://localhost:5173`

You should see:
- Task Manager login page
- "Register" and "Login" links

### Step 2: Create Account
1. Click "Register" (or "Get Started")
2. Fill in form:
   - **Name:** Your name
   - **Email:** your@email.com
   - **Password:** Strong password (min 6 chars)
3. Click "Register"

You should be automatically logged in.

### Step 3: Create Test Task
1. Click "✨ Create New Task"
2. Fill in:
   - **Title:** "Test Alarm Sound"
   - **Description:** "Testing the alarm"
   - **Priority:** High
   - **Due Date & Time:** Set to **1 minute from now**
3. Click "Save Task"

### Step 4: Wait for Alarm
1. Watch your task appear on dashboard
2. Wait until due time passes
3. You should see:
   - 🔔 Alarm sound (if alarm.mp3 added)
   - Red toast notification in top-right
   - Red highlighting on the task

### Step 5: Test Features

**Stop Alarm:**
- Click "Stop Alarm" button in notification

**Mark Complete:**
- Click checkbox on task
- Task is crossed out
- Alarm stops

**Create More Tasks:**
- Click "✨ Create New Task" again
- Add tasks with different due times

**Dark Mode:**
- Click 🌙 in header
- Theme changes

---

## 📊 Multiple Terminals Setup

Keep both running at the same time:

### Terminal 1 (Backend)
```bash
cd backend
npm run dev
```
Output: `Server is running on port 5000`

### Terminal 2 (Frontend)
```bash
cd frontend
npm run dev
```
Output: `Local: http://localhost:5173`

---

## 🆘 Troubleshooting

### Backend Won't Start

**Error:** "Cannot find module 'express'"
- **Fix:** Run `npm install` in backend folder

**Error:** "ECONNREFUSED" or "Cannot connect to MongoDB"
- **Fix:**
  1. Check .env file exists in backend/
  2. Check MONGO_URI spelling
  3. Verify MongoDB username/password
  4. Check MongoDB cluster is active
  5. Verify IP is whitelisted

**Error:** "Port 5000 already in use"
- **Fix:**
  1. Change PORT in .env to 5001
  2. Or: Kill process on port 5000

### Frontend Won't Start

**Error:** "Cannot find module 'react'"
- **Fix:** Run `npm install` in frontend folder

**Error:** "VITE_API_URL is not defined"
- **Fix:**
  1. Create .env file in frontend/
  2. Add `VITE_API_URL=http://localhost:5000/api`
  3. Restart frontend server

**Error:** Blank page, nothing loads
- **Fix:**
  1. Open DevTools (F12)
  2. Check Console tab for errors
  3. Verify backend is running on 5000
  4. Check network requests

### Alarm Doesn't Play

**No sound at all:**
- Option A: Browser blocking autoplay
  - Click anywhere on page first
  - Check browser audio permissions
- Option B: No alarm.mp3 file
  - Add file to public/alarm.mp3
  - Or keep web audio fallback

**Error in Console:**
- Check DevTools (F12) → Console
- Copy error message
- Google the error

### Tasks Won't Load

**Error:** "401 Unauthorized"
- **Fix:**
  1. Log out (click Logout)
  2. Log back in
  3. Or: Clear localStorage in DevTools

**Error:** "Cannot GET /api/tasks"
- **Fix:**
  1. Backend not running
  2. Port is wrong (should be 5000)
  3. Check FRONTEND_URL in backend .env

---

## 🎯 Success Checklist

- [ ] Node.js and npm installed
- [ ] MongoDB Atlas account created
- [ ] Cluster created and running
- [ ] Database user created with password
- [ ] IP whitelisted
- [ ] Connection string copied
- [ ] Backend folder set up with .env
- [ ] `npm install` ran in backend
- [ ] Backend server running on port 5000
- [ ] Frontend folder set up with .env
- [ ] `npm install` ran in frontend
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can register/login
- [ ] Can create tasks
- [ ] Alarm triggers when due time reached

---

## 🚀 Next Steps

Once everything is working:

1. **Explore the code** - Read comments in files
2. **Test more features** - Create multiple tasks
3. **Customize** - Change colors, alarm duration
4. **Deploy** - Host on Heroku, Vercel, etc.

---

## 📞 Quick Reference

| Command | What it does |
|---------|--------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `Ctrl + C` | Stop server |

| File | What it does |
|------|--------------|
| `.env` | Environment variables (SECRET!) |
| `server.js` | Backend main file |
| `App.jsx` | Frontend main file |
| `package.json` | Project dependencies |

---

## ✨ You're Ready!

Your Task Manager is now installed and running with:
- ✅ Full-stack application
- ✅ User authentication
- ✅ Task management
- ✅ **Alarm notifications**
- ✅ Dark mode
- ✅ Responsive design

**Happy coding!** 🎉
