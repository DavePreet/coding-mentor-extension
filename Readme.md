# 🤖 AI Coding Mentor - Chrome Extension

An intelligent Chrome extension that provides AI-powered guidance for coding interview problems on LeetCode and GeeksforGeeks. Get hints, explanations, and step-by-step approaches without spoiling the solution!

## ✨ Features

- **Smart Problem Detection** - Automatically detects coding problems on LeetCode and GeeksforGeeks
- **AI-Powered Guidance** - Uses Google Gemini AI to provide contextual hints and explanations
- **Interactive Chat Interface** - Clean, responsive chat UI for seamless interaction
- **Intelligent Formatting** - Well-structured responses with bullet points and code blocks
- **Educational Focus** - Provides learning guidance rather than direct solutions
- **Secure API Management** - Safe storage of API keys using Chrome's secure storage

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Chrome APIs**: Storage API, Content Scripts, Extension APIs
- **AI Integration**: Google Gemini API
- **Architecture**: Chrome Extension Manifest V3

## 🚀 Installation

### From Source (Development)

1. **Clone the repository**
	```sh
	git clone https://github.com/DavePreet/coding-mentor-extension.git
	cd coding-mentor-extension
	```

2. **Get a Gemini API Key**
	- Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
	- Sign in and generate a free API key

3. **Load the extension**
	- Open Chrome and go to `chrome://extensions/`
	- Enable "Developer mode" in the top right
	- Click "Load unpacked" and select the project folder

4. **Configure API Key**
	- Click the extension icon in Chrome toolbar
	- Enter your Gemini API key
	- Click "Save API Key"

## 📖 Usage

1. **Navigate** to any LeetCode or GeeksforGeeks problem page
2. **Click** the "🤖 Ask AI" button that appears in the top-right corner
3. **Chat** with the AI mentor about:
	- Problem approach and strategy
	- Key concepts and algorithms
	- Complexity analysis
	- Debugging help
	- Code examples (when requested)

### Example Questions
	- "What approach should I use for this problem?"
	- "Can you explain the optimal time complexity?"
	- "What data structure would be most helpful?"
	- "Give me a hint about the algorithm"

## 🏗️ Architecture

The extension consists of:
- **Popup Interface** (`popup/`) - API key configuration and settings
- **Content Scripts** (`content/`) - Problem detection and chat interface injection
- **Manifest** - Extension configuration and permissions

### Key Technical Features

- **Problem Text Extraction**: Dynamic selector detection with fallback strategies
- **AI Integration**: Optimized prompting with error handling
- **Response Formatting**: Real-time markdown-like formatting for readability
- **User Interface**: Responsive modal design with smooth animations

## 🔧 Development

### Prerequisites
- Chrome Browser (latest version)
- Google Gemini API key
- Basic knowledge of JavaScript and Chrome Extensions

### Local Development


Clone the repository
```sh
- git clone https://github.com/DavePreet/coding-mentor-extension.git
- cd coding-mentor-extension
```

Load in Chrome
1. Go to `chrome://extensions/`
2. Enable Developer Mode
3. Click "Load Unpacked"
4. Select the project folder


### File Structure
- `manifest.json` - Extension configuration and permissions
- `popup/` - Extension popup interface for API key management
- `content/` - Content scripts that inject chat interface on coding websites.

## 🙏 Acknowledgments

- Google Gemini AI for intelligent responses
- LeetCode and GeeksforGeeks for coding problems
- Chrome Extension community for documentation

---


