# 📱 PWA (Progressive Web App) Guide

Your Task Manager is now a **PWA** - works like a native app on mobile! 🚀

---

## ✨ What is PWA?

A Progressive Web App (PWA) is a web app that:
- ✅ Works **offline** - Even without internet
- ✅ Installs like an **app** - Home screen icon
- ✅ Fast loading - Caches data automatically
- ✅ Push notifications - Get alerts even when closed
- ✅ Works on **all devices** - Mobile, tablet, desktop

---

## 📲 How to Install on Mobile

### **Android (Chrome/Edge)**

1. **Open browser** - Chrome, Edge, or Samsung Internet
2. **Go to your app:**
   ```
   http://192.168.x.x:5173
   ```
3. **Look for install prompt:**
   - You'll see a **popup at the bottom right** saying "Install Task Manager"
   - Or tap menu (3 dots) → "Install app"
4. **Tap "Install"** 
5. **App appears on home screen!** 📱

### **iPhone/iPad (Safari)**

1. **Open Safari**
2. **Go to app URL:**
   ```
   http://192.168.x.x:5173
   ```
3. **Tap share button** (arrow up from bottom)
4. **Select "Add to Home Screen"**
5. **Confirm and add** ✓
6. **App installed!** 🎉

### **Desktop (Chrome/Edge)**

1. **Open Chrome/Edge**
2. **Go to:**
   ```
   http://localhost:5173
   ```
3. **Click install icon** (address bar right side)
4. **Confirm install**
5. **App runs in window mode!**

---

## 🌐 How to Access Everywhere

### **From Home/Office Network:**
```
http://192.168.1.100:5173
(Replace IP with your computer's IP)
```

### **From Anywhere (Deploy):**

**Option 1: Vercel (Recommended)**
```bash
cd frontend
npm run build
# Push to GitHub
# Connect to Vercel.com
# Auto-deploys!
```

Then access from anywhere:
```
https://task-manager-abc.vercel.app
```

**Option 2: Netlify**
```bash
npm run build
# Drag & drop dist/ folder to Netlify
```

**Option 3: Your Own Server**
- Deploy to cloud (AWS, DigitalOcean, etc.)
- Point custom domain
- HTTPS required for PWA!

---

## ⚙️ Features of This PWA

### **Offline Support**
- ✅ App loads even **without internet**
- ✅ Cached data available offline
- ✅ Syncs when connection restored

### **Notifications**
- ✅ Alarm triggers on home screen
- ✅ Works even when app is **closed**
- ✅ Push notifications support

### **Installation**
- ✅ One-tap install from browser
- ✅ App icon on home screen
- ✅ Standalone mode (full screen)

### **Auto-Updates**
- ✅ App updates automatically in background
- ✅ No manual app store updates needed
- ✅ Always latest version

### **Performance**
- ✅ Fast load times (cached)
- ✅ Optimized assets
- ✅ Minimal data usage

---

## 🔧 PWA Setup Files

Created/Modified:
- `vite.config.js` - PWA configuration
- `src/main.jsx` - Service worker registration
- `src/components/PWAInstallPrompt.jsx` - Install prompt UI
- `src/sw.js` - Service worker logic

---

## 🚀 Build for Production PWA

### Step 1: Build
```bash
npm run build
```

### Step 2: Test offline
```bash
npm run preview
```

Open and test with DevTools offline mode!

### Step 3: Deploy
```bash
# Vercel
vercel

# Or manual push to Netlify, GitHub Pages, etc.
```

---

## 📱 Install Prompt Customization

The install prompt shows:
- App icon
- App name: "Task Manager Pro"
- Description: "Manage tasks with real-time alarms..."
- Install button

**To customize:**
- Edit `vite.config.js` → manifest section
- Change name, description, colors, icons

---

## 🔍 Check PWA Status

### In Browser DevTools:

**Chrome/Edge:**
1. Press `F12` to open DevTools
2. Go to **Application** tab
3. Look for **Service Workers** section
4. Check **Manifest** for PWA details

**Firefox:**
1. Press `F12`
2. Go to **Storage** tab
3. Look for **Service Workers**

---

## 💾 What Gets Cached?

Automatically cached:
- ✅ HTML, CSS, JavaScript files
- ✅ Images and fonts
- ✅ API responses (5 min cache)
- ✅ Static assets

**Cache update strategy:**
- Static files: 24 hours
- API calls: 5 minutes
- Images: 24 hours

---

## 🌐 Mobile Network Access

If on same WiFi:

### Find Computer IP:

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```

### Access from mobile:
```
http://192.168.1.100:5173
```

---

## ❌ Troubleshooting

### **Install prompt not showing?**
- ✓ Must be on HTTPS (except localhost)
- ✓ App must meet PWA criteria
- ✓ Clear browser cache and reload

### **Offline doesn't work?**
- ✓ Service worker takes time to register
- ✓ Reload page after first load
- ✓ Check DevTools → Application → Service Workers

### **Push notifications not working?**
- ✓ Grant notification permission
- ✓ Check browser settings
- ✓ iOS has limited notification support

### **App won't update?**
- ✓ Service worker caches old version
- ✓ Do a hard refresh: Ctrl+Shift+R
- ✓ Or clear cache in DevTools

---

## 🎯 Deployment Checklist

- [ ] Build project: `npm run build`
- [ ] Test locally: `npm run preview`
- [ ] Test offline mode
- [ ] Check manifest in DevTools
- [ ] Verify service worker registered
- [ ] Deploy to hosting
- [ ] Ensure HTTPS enabled
- [ ] Test install prompt
- [ ] Test on mobile device
- [ ] Verify notifications work

---

## 📚 Learn More

- [PWA Docs](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Vite PWA Plugin](https://vite-plugin-pwa.netlify.app/)

---

## 🎉 You're All Set!

Your Task Manager is now a **full PWA**!

✅ Install on mobile  
✅ Works offline  
✅ Push notifications  
✅ Auto-updates  

Enjoy! 🚀
