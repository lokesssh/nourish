# 🍽 Nourish – PWA Setup Guide

A fully installable Progressive Web App (PWA) for personalised weekly meal planning.

---

## What Makes This a PWA?

| Feature | File | What it does |
|---|---|---|
| Web App Manifest | `public/manifest.json` | Defines app name, icons, colors, display mode |
| Service Worker | `public/sw.js` | Offline support, background caching |
| HTTPS | Required at deploy | PWAs only install over secure origins |
| Install Prompt | `index.html` | Native "Add to Home Screen" banner |
| Offline Bar | `index.html` | Shows when network is lost |
| Icons (8 sizes) | `public/icons/` | Required for all devices |

---

## Quick Start (Local Dev)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → Opens at http://localhost:3000

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

> ⚠️ Service workers and install prompts only work on `localhost` or **HTTPS**.  
> Use `npm run preview` (not `npm run dev`) to test full PWA behaviour locally.

---

## Generate App Icons

The project includes a script to auto-generate all 8 required icon sizes.

```bash
# Install the canvas dependency (only needed for icon generation)
npm install canvas --save-dev

# Generate icons
node scripts/generate-icons.js
# → Saves icons to public/icons/icon-{size}.png
```

**Alternatively**, use an online tool:
- [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator)
- [Maskable.app](https://maskable.app/editor) — ensure icons are "maskable" for Android

Place all generated `.png` files in `public/icons/`.

---

## Deployment (Pick One)

### Option A — Vercel (Recommended, Free)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow the prompts — it auto-detects Vite
# Your app gets a free HTTPS URL instantly
```

### Option B — Netlify

```bash
# Build first
npm run build

# Drag & drop the `dist/` folder at netlify.com/drop
# Or use Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod --dir dist
```

### Option C — GitHub Pages

```bash
# Install gh-pages
npm install gh-pages --save-dev

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run build
npm run deploy
```

Add to `vite.config.js`:
```js
export default defineConfig({
  base: "/your-repo-name/",  // ← add this
  plugins: [react()],
})
```

### Option D — Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # set public dir to "dist"
npm run build
firebase deploy
```

---

## Testing PWA Installation

### On Android (Chrome)
1. Open your HTTPS URL in Chrome
2. Tap the **⋮ menu → Add to Home Screen**
3. Or wait for the install banner to appear automatically

### On iOS (Safari)
1. Open your HTTPS URL in Safari
2. Tap **Share → Add to Home Screen**
> Note: iOS doesn't support the `beforeinstallprompt` event, so no automatic banner — users must do it manually via Safari's share sheet.

### On Desktop (Chrome/Edge)
1. Visit the HTTPS URL
2. Look for the **install icon** (⊕) in the address bar
3. Or wait for the banner

---

## Verify PWA Score

Run **Lighthouse** in Chrome DevTools:
1. Open DevTools → Lighthouse tab
2. Select "Progressive Web App"
3. Click "Analyze page load"

You should score **90+** with this setup.

---

## Project Structure

```
nourish-pwa/
├── public/
│   ├── manifest.json        ← PWA manifest
│   ├── sw.js               ← Service worker
│   └── icons/
│       ├── icon-72.png
│       ├── icon-96.png
│       ├── icon-128.png
│       ├── icon-144.png
│       ├── icon-152.png
│       ├── icon-192.png     ← Minimum required
│       ├── icon-384.png
│       └── icon-512.png     ← Required for install
├── src/
│   ├── main.jsx             ← React entry point
│   └── App.jsx              ← Full meal planner app
├── scripts/
│   └── generate-icons.js   ← Icon generator
├── index.html               ← PWA meta tags + SW registration
├── vite.config.js
├── package.json
└── README.md
```

---

## Offline Behaviour

The service worker uses three strategies:

| Request type | Strategy | Behaviour |
|---|---|---|
| App shell (HTML/JS/CSS) | Stale-while-revalidate | Loads instantly from cache, updates in background |
| Google Fonts | Cache-first | Cached after first load, works offline |
| Anthropic API (AI Suggest) | Network only | Gracefully fails offline (button is still shown) |
| Everything else | Network-first | Falls back to cache if offline |

Your **meal plan data lives in React state** — add `localStorage` persistence to save it across sessions:

```js
// In App.jsx, replace:
const [plan, setPlan] = useState({});

// With:
const [plan, setPlan] = useState(() => {
  try { return JSON.parse(localStorage.getItem("nourish-plan") || "{}"); }
  catch { return {}; }
});

// And add this effect:
useEffect(() => {
  localStorage.setItem("nourish-plan", JSON.stringify(plan));
}, [plan]);
```

---

## Adding Push Notifications (Optional)

```js
// In your app, request permission:
const requestNotifications = async () => {
  const permission = await Notification.requestPermission();
  if (permission === "granted") {
    const reg = await navigator.serviceWorker.ready;
    // Subscribe to push server here
    console.log("Notifications enabled!");
  }
};
```

The service worker already handles `push` and `notificationclick` events.

---

## Converting to Android APK (Bonus)

Once deployed as a PWA, you can wrap it in an APK using **TWA (Trusted Web Activity)**:

```bash
# Install Bubblewrap CLI
npm install -g @bubblewrap/cli

# Init (point to your manifest.json URL)
bubblewrap init --manifest https://your-app.vercel.app/manifest.json

# Build APK (requires Android SDK / Java)
bubblewrap build
```

Or use **PWABuilder** (no code needed):
1. Go to [pwabuilder.com](https://pwabuilder.com)
2. Enter your deployed PWA URL
3. Click **Package for Stores → Android**
4. Download the APK

---

## Tech Stack

- **React 18** + **Vite 5** — fast build tooling
- **Vanilla CSS** — no extra dependencies
- **Fraunces + Manrope** — Google Fonts
- **Anthropic Claude API** — AI meal suggestions
- **Service Worker API** — offline caching
- **Web App Manifest** — installability
