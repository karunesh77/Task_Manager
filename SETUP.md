# 📚 Complete Setup Guide

## Step 1: MongoDB Atlas Setup (5 minutes)

### 1.1 Create MongoDB Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Sign Up" and create a free account
3. Verify your email

### 1.2 Create a Cluster
1. Click "Create a Deployment"
2. Select "Free" tier
3. Choose your region (closest to you)
4. Click "Create Cluster"
5. Wait 3-5 minutes for cluster to be ready

### 1.3 Create Database User
1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Set username: `admin` (or your choice)
5. Set password: `YourStrongPassword123!` (save this!)
6. Click "Add User"

### 1.4 Whitelist IP Address
1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### 1.5 Get Connection String
1. Go to "Databases" and click "Connect"
2. Select "Drivers" → "Node.js"
3. Copy the connection string
4. Replace `<password>` with your password
5. Example: `mongodb+srv://admin:YourPassword@cluster0.xxxxx.mongodb.net/task_manager?retryWrites=true&w=majority`

---

## Step 2: Backend Setup (10 minutes)

### 2.1 Install Node.js
- Download from [nodejs.org](https://nodejs.org)
- Install LTS version
- Verify: `node --version` and `npm --version`

### 2.2 Navigate to Backend
```bash
cd Task_Manager/backend
```

### 2.3 Install Dependencies
```bash
npm install
```

### 2.4 Create .env File
Create a file named `.env` in the `backend/` folder:

```env
MONGO_URI=mongodb+srv://admin:YourPassword@cluster0.xxxxx.mongodb.net/task_manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_change_this_in_production_12345
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

⚠️ **Replace:**
- `admin` with your MongoDB username
- `YourPassword` with your MongoDB password
- `cluster0.xxxxx` with your cluster information
- `JWT_SECRET` with something random and long

### 2.5 Test Backend
```bash
npm run dev
```

You should see:
```
MongoDB connected
Server is running on port 5000
```

If there are errors:
- Check .env file (no spaces around =)
- Verify MongoDB credentials
- Check if port 5000 is available

Keep this terminal open!

---

## Step 3: Frontend Setup (10 minutes)

### 3.1 Open New Terminal Window
Keep backend running in the previous terminal

### 3.2 Navigate to Frontend
```bash
cd Task_Manager/frontend
```

### 3.3 Install Dependencies
```bash
npm install
```

### 3.4 Create .env File
Create a file named `.env` in the `frontend/` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3.5 Add Alarm Sound (Optional but Recommended)

**Option A: Use a web audio fallback**
- Leave as is, app will generate beep sound programmatically
- Works but not as satisfying

**Option B: Add real alarm sound**
1. Download an alarm sound from:
   - [Freesound.org](https://freesound.org) (search "alarm")
   - [Zapsplat.com](https://www.zapsplat.com) (search "alarm")
   - Any .mp3 file
2. Save it as `public/alarm.mp3`
3. Should be 2-5 seconds long for loop effect

### 3.6 Start Frontend
```bash
npm run dev
```

You should see:
```
  VITE v4.4.9  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

---

## Step 4: Test the Application (10 minutes)

### 4.1 Open Browser
Go to `http://localhost:5173/`

### 4.2 Create Account
1. Click "Register"
2. Fill in: Name, Email, Password
3. Click "Register"
4. You should be logged in automatically

### 4.3 Create a Task
1. Click "✨ Create New Task"
2. Fill in task details:
   - **Title:** "Test Alarm"
   - **Description:** "Testing the alarm system"
   - **Priority:** High
   - **Due Date & Time:** Set to 1 minute from now
3. Click "Save Task"

### 4.4 Wait for Alarm
1. Wait until the due time passes
2. You should hear a sound/beep 🔔
3. A red toast notification appears
4. Your task is highlighted in red
5. Click "Stop Alarm" to silence it

### 4.5 Test Other Features

**Mark Complete:**
- Click checkbox on task
- Task is grayed out
- Alarm stops

**Edit Task:**
- Click ✏️ button
- Modify details
- Click "Save Task"

**Delete Task:**
- Click 🗑️ button
- Confirm deletion

**Filter Tasks:**
- Click "Completed", "Pending", or "All"
- Only matching tasks shown

**Search:**
- Type in search box
- Tasks filtered in real-time

**Dark Mode:**
- Click 🌙 button in header
- Theme changes and persists

---

## Step 5: Create More Tasks (Testing)

### Task 1: Today's Work
- Title: "Complete project documentation"
- Priority: High
- Due: Today at 3 PM

### Task 2: Tomorrow's Review
- Title: "Review team feedback"
- Priority: Medium
- Due: Tomorrow at 10 AM

### Task 3: Next Week
- Title: "Plan next sprint"
- Priority: Low
- Due: Next Friday at 9 AM

---

## 🎯 Key Shortcuts

### Backend Terminal
- Stop: `Ctrl + C`
- Restart: Run `npm run dev` again

### Frontend Terminal
- Stop: `Ctrl + C`
- Restart: Run `npm run dev` again

### Browser
- Dark mode: Click 🌙
- Create task: Click "✨ Create New Task"
- Logout: Click "Logout" button

---

## 🆘 Common Issues & Fixes

### MongoDB Connection Error
```
Error: connect ENOTFOUND
```
**Fix:**
- Check MONGO_URI in .env
- Verify username and password
- Check IP whitelist in MongoDB Atlas
- Try copying connection string again

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Fix:**
- Change PORT in backend/.env to 5001
- Or kill process: `lsof -ti:5000 | xargs kill -9`

### CORS Error in Frontend
```
Access to XMLHttpRequest blocked by CORS policy
```
**Fix:**
- Check FRONTEND_URL in backend/.env
- Must match exactly: `http://localhost:5173`
- Restart backend after changing

### Alarm Not Playing
```
NotAllowedError: The operation is not allowed
```
**Fix:**
- Some browsers block audio autoplay
- Click anywhere on page first
- Allow audio in browser permissions
- Check browser console for errors

### Task Won't Load
```
401 Unauthorized
```
**Fix:**
- Clear localStorage: Open DevTools → Application → Storage → Clear All
- Log out and log back in
- Check JWT_SECRET in backend/.env

---

## 🚀 Next Steps

1. **Customize:**
   - Change colors in tailwind.config.js
   - Modify alarm sound duration
   - Add more features

2. **Deploy:**
   - Backend to Heroku/Railway
   - Frontend to Vercel/Netlify
   - Database already on cloud (MongoDB Atlas)

3. **Enhance:**
   - Add task categories
   - Implement recurring tasks
   - Add task notes/attachments
   - Export tasks to PDF
   - Share tasks with others

---

## 📞 Support

If something doesn't work:
1. Check console for errors (F12)
2. Verify all .env variables are correct
3. Restart both servers
4. Clear browser cache
5. Check backend is running on port 5000
6. Check frontend is running on port 5173

Enjoy your task manager! 🎉
