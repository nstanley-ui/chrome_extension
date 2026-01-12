# Mojo Extension - Quick Start Guide

## ⚡ Get Up and Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd mojo-extension
npm install
```

### Step 2: Build the Extension
```bash
npm run build
```

### Step 3: Load in Chrome
1. Open Chrome and navigate to: `chrome://extensions/`
2. Toggle **"Developer mode"** ON (top right corner)
3. Click **"Load unpacked"**
4. Select the `dist/` folder from the `mojo-extension` directory
5. Pin the extension by clicking the puzzle icon and pinning "Mojo"

### Step 4: Open the Side Panel
1. Click the Mojo icon in your Chrome toolbar
2. The side panel opens on the right side
3. It stays open as you browse! 🎉

## 🧪 Test the Features

### Test 1: Context Detection
1. Visit `https://linkedin.com` → Status shows **"Active Monitoring"** with LinkedIn badge
2. Visit `https://marketo.com` → Badge changes to Marketo
3. Visit `https://google.com` → Status shows **"Idle"**

### Test 2: UTM Builder
1. Enter URL: `https://example.com/product`
2. Campaign Name: `Q1_2026_Test`
3. Click "Generate Verified UTMs"
4. ✅ See green "Ready for Launch" badge
5. Try adding spaces: `https://example .com/product`
6. ⚠️ See red validation error

### Test 3: Campaign Matcher
1. Click "Check Marketo" button
2. Watch the 2-second loading animation
3. See success message with Campaign ID [12345]

## 🔄 Development Workflow

### Live Development
```bash
npm run watch
```
Keep this running, make changes to code, then:
1. Go to `chrome://extensions/`
2. Click the refresh icon on your extension
3. Refresh the side panel

### Production Build
```bash
npm run build
```

## 🎨 Customize

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'mojo-green': '#10b981',  // Change these!
  'mojo-red': '#ef4444',
  'mojo-blue': '#3b82f6',
}
```

### Add New Platforms
Edit `src/background/background.js`:
```javascript
if (domain.includes('hubspot.com')) {
  platform = 'hubspot';
}
```

### Modify UTM Defaults
Edit `src/sidepanel/components/UTMBuilder.jsx`:
```javascript
medium: 'cpc',  // Change default medium here
```

## 🐛 Common Issues

**Extension not loading?**
- Run `npm run build` first
- Load the `dist/` folder, not the source folder

**Side panel not opening?**
- Click the extension icon in toolbar
- Check for errors in `chrome://extensions/` (click "service worker")

**Context not detecting?**
- Open browser console (F12) on the webpage
- Look for "Mojo Content Script Loaded"

**Styles look weird?**
- Clear extension cache
- Rebuild: `npm run build`
- Reload extension

## 📚 Next Steps

- [ ] Replace mock Marketo API with real integration
- [ ] Add your custom validation rules
- [ ] Connect to your Salesforce instance
- [ ] Customize the color scheme
- [ ] Add your company logo to the icons

## 🆘 Need Help?

Check the full README.md for detailed documentation and troubleshooting.

---

Happy building! 🚀
