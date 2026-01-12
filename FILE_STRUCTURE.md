# 📁 Mojo Extension - Complete File Structure

## Project Overview
```
mojo-extension/
├── 📋 Configuration Files (Root)
├── 📝 Documentation
├── 🎨 Public Assets
├── 💻 Source Code
└── 🔧 Build Output (generated)
```

---

## 📋 Configuration Files

### `manifest.json` ⭐ Core Extension Configuration
**Purpose**: Chrome Extension manifest (Manifest V3)
**Key Settings**:
- Extension name, version, description
- Permissions: sidePanel, tabs, storage
- Background service worker configuration
- Content script injection rules
- Icon references

**Critical Sections**:
```json
{
  "manifest_version": 3,
  "permissions": ["sidePanel", "tabs", "storage"],
  "background": { "service_worker": "background.js" },
  "side_panel": { "default_path": "index.html" }
}
```

---

### `package.json` 📦 Node.js Dependencies
**Purpose**: Defines npm packages and scripts
**Key Dependencies**:
- `react` & `react-dom`: UI framework
- `lucide-react`: Icon library
- `tailwindcss`: Styling framework
- `vite`: Build tool

**Available Scripts**:
- `npm run dev`: Development server
- `npm run build`: Production build
- `npm run watch`: Continuous build mode

---

### `vite.config.js` ⚙️ Build Configuration
**Purpose**: Configures Vite bundler for Chrome Extension
**Key Features**:
- Multiple entry points (sidepanel, background, content)
- React plugin integration
- Custom output file naming
- Optimized bundling for extension structure

**Important**: Outputs go to `dist/` folder

---

### `tailwind.config.js` 🎨 Styling Configuration
**Purpose**: Tailwind CSS customization
**Custom Settings**:
- Mojo brand colors (green, red, blue, dark, light)
- Custom animations (pulse-slow)
- Content paths for purging unused CSS

**Brand Colors**:
```javascript
'mojo-green': '#10b981'   // Success states
'mojo-red': '#ef4444'     // Error states
'mojo-blue': '#3b82f6'    // Primary actions
```

---

### `postcss.config.js` 🔄 CSS Processing
**Purpose**: PostCSS configuration for Tailwind
**Plugins**:
- `tailwindcss`: Main styling engine
- `autoprefixer`: Browser compatibility

---

### `.gitignore` 🚫 Git Exclusions
**Purpose**: Excludes files from version control
**Ignores**:
- `node_modules/`: Dependencies
- `dist/`: Build output
- `.env`: Environment variables
- IDE and OS files

---

## 📝 Documentation

### `README.md` 📖 Main Documentation
**Purpose**: Comprehensive project documentation
**Sections**:
- Features overview
- Setup instructions
- Usage guide
- Tech stack details
- Troubleshooting
- Future enhancements

---

### `QUICKSTART.md` ⚡ Quick Setup Guide
**Purpose**: Get running in 5 minutes
**Sections**:
- Fast installation steps
- Feature testing guides
- Common issues
- Development workflow

---

## 🎨 Public Assets

### `public/icons/` 🖼️ Extension Icons
**Purpose**: Chrome extension icons in multiple sizes
**Files**:
- `icon16.png`: Toolbar icon (16×16)
- `icon32.png`: Extension management (32×32)
- `icon48.png`: Extension details (48×48)
- `icon128.png`: Chrome Web Store (128×128)
- `*.svg`: Source SVG versions

**Note**: PNG files are used in manifest.json

---

### `index.html` 🌐 Side Panel Entry Point
**Purpose**: HTML container for React app
**Key Elements**:
- Root div for React mounting
- Module script tag pointing to `main.jsx`
- Minimal markup (React takes over)

**Location**: Served from `dist/index.html` after build

---

## 💻 Source Code Structure

### `/src/background/` 🔌 Background Service Worker

#### `background.js` ⭐ Extension Brain
**Purpose**: Handles extension lifecycle and cross-component communication
**Responsibilities**:
- Opens side panel on icon click
- Listens for messages from content scripts and side panel
- Stores current page context in chrome.storage
- Mocks API calls (UTM validation, Marketo check)
- Tracks tab updates for context awareness

**Key Functions**:
```javascript
chrome.action.onClicked.addListener()     // Open side panel
chrome.runtime.onMessage.addListener()    // Handle messages
chrome.tabs.onUpdated.addListener()       // Track page changes
```

**Message Types Handled**:
- `PAGE_CONTEXT`: Store detected platform
- `VALIDATE_UTM`: Check URL validity
- `CHECK_MARKETO`: Mock Marketo API call

---

### `/src/content/` 🌍 Content Scripts

#### `content.js` 👁️ Page Detection
**Purpose**: Runs on LinkedIn, Marketo, Salesforce pages
**Responsibilities**:
- Detects current page platform
- Sends context to background script
- Monitors URL changes (for SPAs)
- Responds to context requests from side panel

**Injection Sites** (from manifest.json):
- linkedin.com/*
- marketo.com/*
- salesforce.com/*
- localhost/* (for testing)

**Key Logic**:
```javascript
if (domain.includes('linkedin.com')) platform = 'linkedin';
else if (domain.includes('marketo.com')) platform = 'marketo';
else platform = 'idle';
```

---

### `/src/sidepanel/` 🎛️ React UI Components

#### `main.jsx` 🚀 React Entry Point
**Purpose**: Initializes React application
**Responsibilities**:
- Renders App component into root div
- Imports global styles
- Sets up React Strict Mode

---

#### `App.jsx` 🏠 Main Application Component
**Purpose**: Root component orchestrating the UI
**State Management**:
- `context`: Current platform/page info
- Polls chrome.storage for context updates
- Listens for active tab changes

**Child Components**:
- StatusIndicator: Shows monitoring status
- UTMBuilder: Builds and validates UTM links
- CampaignMatcher: Checks Marketo campaigns

**Update Mechanism**:
- Polls every 2 seconds for active tab
- Listens to chrome.storage changes
- Updates UI based on current context

---

### `/src/sidepanel/components/` 🧩 React Components

#### `StatusIndicator.jsx` 📊 Status Dashboard
**Purpose**: Displays current monitoring status and platform
**Features**:
- Animated status badge (Active/Idle)
- Platform-specific icons and colors
- Quick stats grid (checks, errors, UTMs)
- Visual pulse animation when active

**Platform Detection**:
- LinkedIn: Blue badge with LinkedIn icon
- Marketo: Purple badge with Mail icon
- Salesforce: Sky blue with Cloud icon
- Idle: Gray badge with Pause icon

---

#### `UTMBuilder.jsx` 🔗 UTM Link Generator
**Purpose**: Build and validate UTM-tagged URLs
**Features**:
- Destination URL input
- UTM parameter form (source, medium, campaign, term, content)
- Auto-fills source based on current platform
- Real-time URL validation
- Copy and test buttons for generated URLs

**Validation Rules**:
- No spaces in URL
- No illegal characters (< > ")
- Must start with http:// or https://
- Must be valid URL format

**Visual Feedback**:
- ✅ Green "Ready for Launch" badge (valid)
- ⚠️ Red validation error (invalid)
- Generated URL with copy/test actions

---

#### `CampaignMatcher.jsx` ✅ Campaign Verification
**Purpose**: Verify campaigns exist in Marketo (mocked)
**Features**:
- "Check Marketo" button
- 2-second loading animation
- Mock API response with campaign details
- Success state with campaign ID and name
- Naming convention validation check

**Mock Response**:
```javascript
{
  success: true,
  campaignId: '12345',
  campaignName: 'Q1_2026_LinkedIn_Awareness',
  message: 'Campaign ID [12345] found...'
}
```

**UI States**:
- Idle: Button ready
- Loading: Animated spinner with progress bar
- Success: Green badge with campaign details
- Error: Red badge (for future real API integration)

---

### `/src/styles/` 🎨 Global Styles

#### `index.css` 🌈 Global Stylesheet
**Purpose**: Tailwind directives and custom component styles
**Sections**:

**1. Tailwind Directives**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**2. Base Styles**:
- Body styling
- Root container gradient background

**3. Custom Components** (via @layer):
- `.status-badge`: Status indicator styling
- `.btn-primary`: Primary button
- `.btn-success`: Success action button
- `.input-field`: Form input styling
- `.card`: Card container
- `.validation-error`: Error message box
- `.validation-success`: Success message box

---

## 🔧 Development Utilities

### `create-icons.js` 🖼️ Icon Generator
**Purpose**: Creates placeholder SVG icons
**Usage**: `node create-icons.js`
**Output**: Generates icon16.svg, icon32.svg, icon48.svg, icon128.svg
**Note**: PNG versions created separately for manifest

---

## 📦 Build Output (Generated)

### `dist/` folder 🎁 Production Build
**Purpose**: Compiled extension ready to load in Chrome
**Contents** (after `npm run build`):
- `index.html`: Built side panel HTML
- `background.js`: Compiled background script
- `content.js`: Compiled content script
- `assets/`: CSS and JS chunks
- `icons/`: Copied icon files
- `manifest.json`: Copied manifest

**Do NOT edit**: This folder is regenerated on each build

---

## 🔄 Data Flow Architecture

### Message Flow Diagram
```
┌─────────────────┐
│  Web Page       │
│  (LinkedIn/     │
│   Marketo)      │
└────────┬────────┘
         │
         │ 1. Page loads
         │
         ▼
┌─────────────────┐
│  content.js     │◄─── Detects platform
│                 │
└────────┬────────┘
         │
         │ 2. Sends PAGE_CONTEXT message
         │
         ▼
┌─────────────────┐
│  background.js  │◄─── Stores in chrome.storage
│                 │◄─── Handles API calls
└────────┬────────┘
         │
         │ 3. Storage change event
         │
         ▼
┌─────────────────┐
│  App.jsx        │◄─── Polls for updates
│  (Side Panel)   │◄─── Listens to storage
│                 │
└────────┬────────┘
         │
         │ 4. Updates state
         │
         ▼
┌─────────────────────────────────────┐
│  StatusIndicator │ UTMBuilder │     │
│  Shows active    │ Generates  │     │
│  platform        │ UTM links  │     │
└──────────────────────────────────────┘
```

---

## 🎯 Key Files for Common Tasks

### Want to add a new platform?
Edit these files:
1. `src/background/background.js` - Add detection logic
2. `src/content/content.js` - Add to detection function
3. `src/sidepanel/components/StatusIndicator.jsx` - Add platform config

### Want to change validation rules?
Edit: `src/sidepanel/components/UTMBuilder.jsx`
Function: `validateUrl()`

### Want to add real Marketo API?
Edit: `src/background/background.js`
Message type: `CHECK_MARKETO`

### Want to customize colors?
Edit: `tailwind.config.js`
Section: `theme.extend.colors`

### Want to add new UTM fields?
Edit: `src/sidepanel/components/UTMBuilder.jsx`
State: `utmParams` object

---

## 📊 File Statistics

- **Total Files**: 24 (excluding node_modules and dist)
- **JavaScript Files**: 6
- **React Components**: 4
- **Configuration Files**: 6
- **Documentation Files**: 2
- **Icon Files**: 8
- **CSS Files**: 1
- **HTML Files**: 1

---

## 🚀 Build Process Flow

```
1. npm install
   └─► Installs dependencies from package.json

2. npm run build
   └─► Vite reads vite.config.js
       └─► Compiles React (JSX → JS)
       └─► Processes Tailwind CSS
       └─► Bundles all files
       └─► Outputs to dist/

3. Load in Chrome
   └─► Chrome reads dist/manifest.json
       └─► Loads background.js
       └─► Injects content.js
       └─► Opens side panel (index.html)
           └─► Renders React app
```

---

**Last Updated**: January 2026
**Version**: 1.0.0
