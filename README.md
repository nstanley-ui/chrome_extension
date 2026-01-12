# Mojo - Trust-First Marketing OS
## Chrome Extension POC

A Chrome Extension that acts as a marketing co-pilot for professionals who juggle LinkedIn Ads, Marketo, and Salesforce.

## 🚀 Features

### 1. **Green Light Side Panel**
- Persistent side panel (using Chrome's `sidePanel` API)
- Stays open while you work across tabs
- "Flight Check" dashboard UI

### 2. **Context Awareness**
- Automatically detects when you're on:
  - LinkedIn (linkedin.com)
  - Marketo (marketo.com)
  - Salesforce (salesforce.com)
- Shows "Status: Idle" on other pages
- Shows "Status: Active Monitoring" on relevant pages

### 3. **UTM Builder & Validator**
- Smart form that auto-fills UTM source based on current platform
- Real-time validation for:
  - Spaces in URLs
  - Illegal characters (< > ")
  - Proper URL format
- Green "Ready for Launch" badge for valid URLs
- Red warning for invalid URLs
- Copy and test generated URLs

### 4. **Campaign Match (Mocked)**
- "Check Marketo" button with 2-second loading state
- Simulates API response with campaign details
- Shows success message with campaign ID and naming convention check

## 📁 Project Structure

```
mojo-extension/
├── manifest.json              # Chrome Extension manifest (Manifest V3)
├── package.json               # Node dependencies
├── vite.config.js            # Vite build configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── index.html                # Side panel HTML entry point
├── public/
│   └── icons/                # Extension icons (16, 32, 48, 128)
└── src/
    ├── background/
    │   └── background.js     # Service worker for side panel logic
    ├── content/
    │   └── content.js        # Content script for page detection
    ├── sidepanel/
    │   ├── main.jsx          # React entry point
    │   ├── App.jsx           # Main App component
    │   └── components/
    │       ├── StatusIndicator.jsx    # Status display component
    │       ├── UTMBuilder.jsx         # UTM builder with validation
    │       └── CampaignMatcher.jsx    # Campaign matching component
    └── styles/
        └── index.css         # Global styles with Tailwind
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Chrome browser

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd mojo-extension
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the extension:**
   ```bash
   npm run build
   ```
   
   This will create a `dist/` folder with the compiled extension.

4. **Load the extension in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `dist/` folder from your project

5. **Pin the extension:**
   - Click the puzzle piece icon in Chrome toolbar
   - Find "Mojo - Trust-First Marketing OS"
   - Click the pin icon to keep it visible

## 🎯 Usage

### Opening the Side Panel
1. Click the Mojo icon in your Chrome toolbar
2. The side panel will open on the right side of your browser
3. It will stay open as you navigate between tabs

### Testing Context Awareness
1. Visit `https://linkedin.com` - Status should show "Active Monitoring" with LinkedIn badge
2. Visit `https://marketo.com` - Status should switch to Marketo
3. Visit any other site - Status should show "Idle"

### Building UTM Links
1. Enter a destination URL (e.g., `https://example.com/landing`)
2. Fill in UTM parameters (source auto-fills based on current platform)
3. Click "Generate Verified UTMs"
4. If URL is valid: Green "Ready for Launch" badge appears
5. If URL has errors: Red warning shows specific issue
6. Copy or test the generated URL

### Checking Campaign Match
1. Click the "Check Marketo" button
2. Watch the 2-second loading animation
3. See the success message with campaign details

## 🧪 Testing Locally

### Development Mode
For live development with hot reload:
```bash
npm run dev
```

Then load the `dist/` folder in Chrome as described above. Changes will be reflected after rebuilding.

### Watch Mode
For continuous rebuilding during development:
```bash
npm run watch
```

### Testing on Different Domains
Since LinkedIn and Marketo require authentication, you can test with:
- Any public LinkedIn page
- Localhost with query parameters to simulate different platforms
- Create a test HTML file with platform-specific URLs

## 📦 Building for Production

```bash
npm run build
```

The production-ready extension will be in the `dist/` folder.

## 🎨 Tech Stack

- **Manifest V3**: Latest Chrome Extension standard
- **React 18**: UI framework
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icon library

## 🔧 Key Files Explained

### `manifest.json`
- Defines extension metadata, permissions, and configuration
- Sets up side panel as default behavior
- Configures content scripts for page detection

### `background.js`
- Service worker that handles extension lifecycle
- Manages side panel opening/closing
- Processes messages from content scripts
- Handles mock API calls (Marketo check)

### `content.js`
- Runs on LinkedIn, Marketo, and Salesforce pages
- Detects current platform and sends context to background script
- Monitors URL changes for single-page apps

### `App.jsx`
- Main React component that orchestrates the UI
- Manages state for current context
- Polls for active tab changes

## 🚧 Future Enhancements

- [ ] Real Marketo API integration
- [ ] Campaign name validation rules engine
- [ ] Link click tracking
- [ ] Bulk UTM generation
- [ ] Salesforce campaign sync
- [ ] Error history log
- [ ] Export UTM templates

## 📝 Notes

- **Icons**: Add your own icon images (16x16, 32x32, 48x48, 128x128) to `public/icons/`
- **Mock Data**: The Marketo check uses hardcoded mock data. Replace with real API calls when ready.
- **Permissions**: The extension requests minimal permissions. Add more as needed for real integrations.

## 🐛 Troubleshooting

### Extension not loading
- Make sure you ran `npm run build`
- Check that you're loading the `dist/` folder, not the source folder
- Look for errors in `chrome://extensions/`

### Side panel not opening
- Click the extension icon in the toolbar
- Check the background service worker logs in `chrome://extensions/` (click "service worker")

### Context not detecting
- Check the console on the webpage (F12)
- Look for "Mojo Content Script Loaded" message
- Verify the URL matches the patterns in manifest.json

### Styles not appearing
- Clear the extension cache
- Rebuild with `npm run build`
- Reload the extension

## 👨‍💻 Development Tips

1. **Fast Iteration**: Use `npm run watch` and keep the extension loaded. Just refresh the extension after each build.
2. **Debugging**: Use Chrome DevTools on the side panel (right-click > Inspect)
3. **Background Logs**: View service worker logs in `chrome://extensions/`
4. **Storage**: Check extension storage in Chrome DevTools > Application > Storage

---

Built with ❤️ for Marketing Ops professionals who deserve better tools.
