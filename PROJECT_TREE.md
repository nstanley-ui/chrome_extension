# Mojo Extension - Project Tree Structure

```
mojo-extension/
│
├── 📋 Configuration Files
│   ├── manifest.json              # Chrome Extension Manifest V3 configuration
│   ├── package.json               # Node.js dependencies and scripts
│   ├── vite.config.js            # Vite build configuration
│   ├── tailwind.config.js        # Tailwind CSS customization
│   ├── postcss.config.js         # PostCSS configuration
│   └── .gitignore                # Git exclusions
│
├── 📝 Documentation
│   ├── README.md                 # Comprehensive documentation
│   ├── QUICKSTART.md             # Quick setup guide
│   └── FILE_STRUCTURE.md         # Detailed file documentation
│
├── 🎨 Public Assets
│   └── public/
│       └── icons/
│           ├── icon16.png        # Toolbar icon (16×16)
│           ├── icon16.svg        # Source SVG
│           ├── icon32.png        # Extension management (32×32)
│           ├── icon32.svg        # Source SVG
│           ├── icon48.png        # Extension details (48×48)
│           ├── icon48.svg        # Source SVG
│           ├── icon128.png       # Web Store listing (128×128)
│           └── icon128.svg       # Source SVG
│
├── 💻 Source Code
│   └── src/
│       │
│       ├── background/           # 🔌 Background Service Worker
│       │   └── background.js     # Extension lifecycle management
│       │                         # - Opens side panel
│       │                         # - Handles messages
│       │                         # - Stores context
│       │                         # - Mock API calls
│       │
│       ├── content/              # 🌍 Content Scripts
│       │   └── content.js        # Page detection and monitoring
│       │                         # - Detects platform (LinkedIn/Marketo/etc)
│       │                         # - Sends context to background
│       │                         # - Monitors URL changes
│       │
│       ├── sidepanel/            # 🎛️ React UI Application
│       │   ├── main.jsx          # React entry point
│       │   ├── App.jsx           # Main application component
│       │   │                     # - Manages global state
│       │   │                     # - Polls for context updates
│       │   │                     # - Orchestrates child components
│       │   │
│       │   └── components/       # 🧩 React Components
│       │       ├── StatusIndicator.jsx
│       │       │                 # 📊 Status Dashboard
│       │       │                 # - Shows Active/Idle status
│       │       │                 # - Platform-specific badges
│       │       │                 # - Quick stats grid
│       │       │
│       │       ├── UTMBuilder.jsx
│       │       │                 # 🔗 UTM Link Generator
│       │       │                 # - URL input and validation
│       │       │                 # - UTM parameter form
│       │       │                 # - Real-time validation feedback
│       │       │                 # - Copy/test generated URLs
│       │       │
│       │       └── CampaignMatcher.jsx
│       │                         # ✅ Campaign Verification
│       │                         # - Mock Marketo API call
│       │                         # - 2-second loading state
│       │                         # - Campaign details display
│       │                         # - Naming convention check
│       │
│       └── styles/               # 🎨 Global Styles
│           └── index.css         # Tailwind directives + custom styles
│                                 # - Component classes
│                                 # - Brand colors
│                                 # - Utility classes
│
├── 🔧 Development Utilities
│   ├── create-icons.js           # Icon generator script
│   └── index.html                # Side panel HTML entry point
│
└── 📦 Build Output (Generated - not in repo)
    └── dist/                     # Production build folder
        ├── index.html            # Compiled side panel
        ├── background.js         # Compiled service worker
        ├── content.js            # Compiled content script
        ├── manifest.json         # Copied manifest
        ├── assets/               # CSS and JS bundles
        └── icons/                # Copied icons
```

## Quick Reference

### 🔥 Core Files You'll Edit Most Often

1. **Adding Features to Side Panel**
   - `src/sidepanel/components/*.jsx`

2. **Changing Platform Detection**
   - `src/background/background.js`
   - `src/content/content.js`

3. **Styling & Colors**
   - `tailwind.config.js`
   - `src/styles/index.css`

4. **Extension Configuration**
   - `manifest.json`

### 📊 File Count Summary

| Type                  | Count | Location                        |
|-----------------------|-------|---------------------------------|
| React Components      | 4     | src/sidepanel/                  |
| JavaScript Modules    | 3     | src/background/, src/content/   |
| Configuration Files   | 5     | Root directory                  |
| Documentation         | 3     | Root directory                  |
| Style Files           | 1     | src/styles/                     |
| Icons                 | 8     | public/icons/                   |
| **Total Source Files**| **24**| Excluding node_modules & dist   |

### 🎯 Entry Points

1. **Extension Load**: `manifest.json` → Chrome reads this first
2. **Background Worker**: `src/background/background.js` → Runs in background
3. **Content Script**: `src/content/content.js` → Runs on matched pages
4. **Side Panel UI**: `index.html` → Loads React app via `main.jsx`

### 🔄 Build Process

```
npm install
    ↓
Dependencies downloaded to node_modules/
    ↓
npm run build
    ↓
Vite processes all source files
    ↓
Output written to dist/
    ↓
Load dist/ folder in Chrome
```

### 📱 Chrome Extension Architecture

```
┌──────────────────────────────────────────────┐
│                                              │
│  Chrome Browser                              │
│  ┌────────────────────────────────────────┐ │
│  │                                        │ │
│  │  Background Service Worker             │ │
│  │  (background.js)                       │ │
│  │  - Persistent logic                    │ │
│  │  - Message handling                    │ │
│  │  - Storage management                  │ │
│  │                                        │ │
│  └──────────┬─────────────────┬───────────┘ │
│             │                 │              │
│             │                 │              │
│  ┌──────────▼────────┐   ┌────▼──────────┐  │
│  │                   │   │               │  │
│  │  Content Script   │   │  Side Panel   │  │
│  │  (content.js)     │   │  (React App)  │  │
│  │                   │   │               │  │
│  │  Runs on:         │   │  Components:  │  │
│  │  - LinkedIn       │   │  - Status     │  │
│  │  - Marketo        │   │  - UTM        │  │
│  │  - Salesforce     │   │  - Campaign   │  │
│  │                   │   │               │  │
│  └───────────────────┘   └───────────────┘  │
│                                              │
└──────────────────────────────────────────────┘
```

---

**Structure Version**: 1.0.0
**Last Updated**: January 2026
