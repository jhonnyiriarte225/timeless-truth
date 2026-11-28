# 🎯 Timeless Truth - Quick Start Guide

Your Progressive Web App is ready! Here's everything you need to know:

## 📁 Project Location
```
/Users/jhonny/Documents/Notes/timeless-truth/
```

## 🚀 Quick Start (3 steps)

### Step 1: Open Terminal
```bash
cd /Users/jhonny/Documents/Notes/timeless-truth
```

### Step 2: Start Server (Choose One)

**Easiest - Python 3:**
```bash
python3 -m http.server 8000
```

**Or use Node.js:**
```bash
npx http-server
```

### Step 3: Open in Browser
Navigate to: **http://localhost:8000**

---

## ✨ What You Get

### Core Features
- 📖 **Read devotionals** - Display daily devotional content
- ➕ **Add devotionals** - Create new entries with day, title, quote, content
- 🌙 **Dark mode** - Toggle between light/dark themes (saves preference)
- ⬅️ **Navigation** - Previous/Next buttons + dropdown day selector
- 📱 **Responsive** - Works on mobile, tablet, desktop

### PWA Features
- 💾 **Offline mode** - Works completely without internet after first visit
- 📲 **Installable** - Add to home screen on any device
- 🔄 **Service Worker** - Automatic caching and offline support
- 💾 **Local storage** - All data saved locally on your device

---

## 📋 File Structure

```
timeless-truth/
├── 📄 index.html          → Main app structure
├── 🎨 styles.css          → Styling + dark mode
├── ⚙️  app.js              → App logic & state management
├── 🔄 sw.js               → Service Worker (offline)
├── 📋 manifest.json       → PWA configuration
├── 📖 README.md           → Full documentation
└── 🚀 start-server.sh     → Quick server startup
```

---

## 🎮 Using the App

### View Devotionals
1. Use **← Previous** and **Next →** buttons to navigate
2. Use the **dropdown** to jump to any day
3. Read the quote and devotional content

### Add a New Devotional
1. Click **+ Add Devotional** button
2. Enter:
   - **Day Number** (e.g., 5)
   - **Title** (e.g., "The Prodigal's Journey")
   - **Bible Quote** (e.g., "Luke 15:11-24 (NKJV)")
   - **Content** (the full devotional text)
3. Click **Save**

### Toggle Dark Mode
- Click the **🌙** (moon) icon in the top-right
- Your preference saves automatically

---

## 📱 Install as an App

### Chrome/Edge (Desktop/Android)
1. Visit http://localhost:8000
2. Click the **Install** button in the address bar
3. App installs as a standalone application

### Safari (iOS)
1. Visit http://localhost:8000
2. Tap **Share** → **Add to Home Screen**
3. App appears on your home screen

### After Installation
- Opens like a native app (no browser chrome)
- Works offline
- Can share and launch from home screen

---

## 🌐 Deploy Online

To share your PWA online (optional):

### Free Options:
- **GitHub Pages** - Push to repo → enable Pages
- **Netlify** - Connect GitHub repo → auto-deploy
- **Vercel** - Connect GitHub repo → auto-deploy

**Note:** Service Worker requires HTTPS. GitHub Pages, Netlify, and Vercel all provide free HTTPS.

---

## 💡 Tips & Tricks

### Keyboard Navigation
- Use **arrow keys** (after focusing on Previous/Next button)
- Use **Tab** to cycle through controls

### Data Management
- **Export data** (paste in browser console):
  ```javascript
  console.log(JSON.stringify(JSON.parse(localStorage.getItem('devotionals')), null, 2))
  ```
- **Clear all data** (paste in browser console):
  ```javascript
  localStorage.clear()
  ```

### Sample Devotional (Included)
- Day 4: "The Father Who Welcomed His Wandering Son" is included as a template
- Shows the format for creating your own devotionals

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| **App won't install** | Make sure you're on HTTPS or localhost:8000 |
| **Dark mode not saving** | Clear browser storage and try again |
| **Offline not working** | Service Worker needs HTTPS or localhost |
| **Can't see changes** | Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows) |

---

## 📞 Support

For issues or questions, check:
1. **README.md** - Full documentation
2. Browser **Console** (F12) for error messages
3. Service Worker status: DevTools → Application → Service Workers

---

## 🎉 You're Ready!

Your devotional PWA is complete with:
- ✅ Offline support
- ✅ Dark mode
- ✅ Local data storage
- ✅ Installable on any device
- ✅ Template ready to add your devotionals

**Happy reading! 📖✨**

---

*Made with ❤️ as a Progressive Web App*
