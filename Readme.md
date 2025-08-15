# Coding Mentor - Chrome Extension

AI-powered coding guidance for LeetCode and GeeksforGeeks problems.

## Current Status

✅ Basic extension structure  
✅ API key configuration popup  
✅ Content script detection  
🚧 Ask AI button (in development)  
🚧 AI chat interface (planned)  

## Files Structure

- `manifest.json` - Extension configuration
- `popup.html` - API key setup interface
- `popup.css` - Popup styling
- `popup.js` - Popup functionality
- `content.js` - Runs on coding websites
- `content.css` - Button styling (empty for now)

## Installation

1. Load in Chrome: `chrome://extensions/` → Developer mode → Load unpacked
2. Click extension icon to set Gemini API key
3. Visit LeetCode or GeeksforGeeks problems

## Next Steps

- Implement Ask AI button UI
- Add AI chat interface
- Integrate Gemini API
