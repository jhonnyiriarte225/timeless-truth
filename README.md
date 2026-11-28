# Timeless Truth PWA

A Progressive Web App for reading and managing daily devotionals with offline support.

## Features

✅ **Progressive Web App** - Works offline and can be installed as an app
✅ **Dark Mode** - Toggle between light and dark themes
✅ **Local Storage** - All data is saved locally in your browser
✅ **Responsive Design** - Works on mobile, tablet, and desktop
✅ **Add Devotionals** - Create and manage multiple devotional entries
✅ **Navigation** - Easy day-to-day navigation

## Setup

### Local Development

1. **Navigate to the project folder:**
   ```bash
   cd /Users/jhonny/Documents/Notes/timeless-truth
   ```

2. **Start a local server** (choose one):
   
   **Option A: Python 3**
   ```bash
   python3 -m http.server 8000
   ```
   
   **Option B: Python 2**
   ```bash
   python -m SimpleHTTPServer 8000
   ```
   
   **Option C: Node.js (with http-server)**
   ```bash
   npx http-server
   ```
   
   **Option D: PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser:**
   - Navigate to `http://localhost:8000`

## Using the App

### View Devotionals
- Use **Previous/Next buttons** to navigate between days
- Use the **dropdown** to jump to a specific day
- Press **Previous/Next buttons** on keyboard for quick navigation

### Add or Edit Devotionals
1. Click the **+ Add Devotional** button
2. Fill in:
   - **Day Number** (or update existing day)
   - **Title** (e.g., "The Father Who Welcomed His Wandering Son")
   - **Bible Quote** (the scripture reference)
   - **Content** (the main devotional text)
3. Click **Save**

### Toggle Dark Mode
- Click the moon/sun icon in the top-right corner
- Your preference is automatically saved

## Install as App

### On Chrome/Edge (Desktop)
1. Open the app in your browser (`http://localhost:8000`)
2. Click the **Install** icon in the address bar (or menu → "Install app")
3. The app will be installed as a standalone application

### On Android
1. Open in Chrome
2. Tap the menu (three dots) → **Install app**
3. The app appears on your home screen

### On iOS
1. Open in Safari
2. Tap the **Share** button → **Add to Home Screen**
3. The app appears on your home screen

## Offline Mode

Once installed or cached:
- The app works **completely offline**
- All your devotionals are stored **locally on your device**
- No internet connection needed after first visit

## File Structure

```
timeless-truth/
├── index.html          # Main HTML structure
├── styles.css          # Styling & dark mode
├── app.js              # Application logic
├── sw.js               # Service Worker (offline support)
├── manifest.json       # PWA configuration
└── README.md           # This file
```

## Browser Support

- ✅ Chrome 51+
- ✅ Firefox 50+
- ✅ Edge 17+
- ✅ Safari 15+ (iOS 15+)
- ✅ Opera 38+

## Deployment

To deploy this PWA:

1. **GitHub Pages** (free)
   - Push to a GitHub repo
   - Enable Pages in settings
   - Your app will be live at `https://yourusername.github.io/timeless-truth`

2. **Netlify** (free)
   - Connect your GitHub repo
   - Auto-deploys on push

3. **Vercel** (free)
   - Connect your GitHub repo
   - Auto-deploys on push

4. **Any web hosting**
   - Upload all files via FTP/SFTP
   - Ensure HTTPS is enabled (required for Service Worker)

## Tips

- **Data Backup**: Export your devotionals by opening browser console and running:
  ```javascript
  console.log(JSON.stringify(JSON.parse(localStorage.getItem('devotionals')), null, 2))
  ```

- **Clear Data**: Clear all devotionals and reset by opening console:
  ```javascript
  localStorage.clear()
  ```

- **Service Worker Updates**: If you modify `sw.js`, versions will increment. Clear browser cache to see changes.

## Troubleshooting

**App won't install?**
- Make sure you're using HTTPS or localhost
- Check that manifest.json is being served correctly

**Dark mode not saving?**
- Clear browser storage and try again
- Check if localStorage is enabled in your browser

**Offline not working?**
- Service Worker needs HTTPS or localhost to work
- Check browser console for errors

## License

Free to use and modify for personal use.

---

**Enjoy your devotional reading!** 📖✨
