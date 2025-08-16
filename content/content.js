
// Wait for page to load completely
function waitForPageLoad() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMentor);
  } else {
    initializeMentor();
  }
}

// Main initialization function
function initializeMentor() {
  console.log('Coding Mentor is loading...');
  
  const isLeetCode = window.location.hostname.includes('leetcode.com');
  const isGFG = window.location.hostname.includes('geeksforgeeks.org');
  
  if (isLeetCode || isGFG) {
    console.log('Detected coding website!');
    addAskAIButton();
  }
}

// Fixed function to add the "Ask AI" button
function addAskAIButton() {
  console.log('Adding Ask AI button...');

  // Remove existing button first to avoid hierarchy errors
  const existingButton = document.getElementById('coding-mentor-btn');
  if (existingButton) {
    existingButton.remove();
    console.log('Removed existing Ask AI button');
  }

  // Create new button
  const askAIButton = document.createElement('button');
  askAIButton.id = 'coding-mentor-btn';
  askAIButton.innerHTML = '🤖 Ask AI';
  askAIButton.title = 'Get AI guidance for this problem';

  // Add click handler
  askAIButton.addEventListener('click', handleAskAI);

  // Safely append to body
  document.body.appendChild(askAIButton);
  console.log('Ask AI button added successfully!');
}

// Handle when Ask AI button is clicked
async function handleAskAI() {
  try {
    console.log('Ask AI button clicked! Checking API key...');
    const data = await chrome.storage.sync.get('geminiApiKey');
    
    if (!data.geminiApiKey) {
      alert('Please set your API key first!');
      return;
    }
    
    showChatInterface();
  } catch (error) {
    console.error('Storage error:', error);
  }
}

// 🔥 FIXED: Complete HTML structure
function showChatInterface() {
  console.log('Opening the AI chat interface...');
  
  // Check if already loaded
  if (document.getElementById('coding-mentor-chat')) {
    document.getElementById('coding-mentor-chat').style.display = 'flex';
    return;
  }
  
  // Create chat modal container
  const chatModal = document.createElement('div');
  chatModal.id = 'coding-mentor-chat';
  
  // 🔥 FIXED: Add the complete HTML structure
  chatModal.innerHTML = `
    <div class="chat-overlay">
      <div class="chat-container">
        <div class="chat-header">
          <h3>🤖 AI Coding Mentor</h3>
          <button class="close-chat-btn">&times;</button>
        </div>
        
        <div class="chat-messages" id="chat-messages">
          <div class="message ai-message">
            <div class="message-content">
              <strong>AI Mentor:</strong> Hi! I can see you're working on a coding problem. 
              I'm here to provide hints and guide your thinking. Ask me about:
              <br>• Approach and strategy
              <br>• Key concepts to understand  
              <br>• Common patterns or techniques
              <br>• How to break down the problem
              <br><br>What would you like help with?
            </div>
          </div>
        </div>
        
        <div class="chat-input-container">
          <input type="text" class="chat-input" placeholder="Ask about the problem, approach, or concepts..." id="chat-input">
          <button class="send-btn" id="send-btn">Send</button>
        </div>
      </div>
    </div>
  `;
  
  // Append to body
  document.body.appendChild(chatModal);
  
  // Set up event listeners
  setupChatEventListeners();
  
  // Focus on input
  document.getElementById('chat-input').focus();
}

// Set up event listeners
function setupChatEventListeners() {
  console.log('Setting up chat event listeners...');
  
  const closeBtn = document.querySelector('.close-chat-btn');
  const sendBtn = document.getElementById('send-btn');
  const chatInput = document.getElementById('chat-input');
  const chatOverlay = document.querySelector('.chat-overlay');
  
  // Close button
  closeBtn.addEventListener('click', closeChatInterface);
  
  // Close when clicking outside
  chatOverlay.addEventListener('click', (event) => {
    if (event.target === chatOverlay) {
      closeChatInterface();
    }
  });
  
  // Send button
  sendBtn.addEventListener('click', sendMessage);
  
  // Enter key to send
  chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
}

// Close chat interface
function closeChatInterface() {
  const chatModal = document.getElementById('coding-mentor-chat');
  if (chatModal) {
    chatModal.style.display = 'none';
  }
}

// Send message function
async function sendMessage() {
  const chatInput = document.getElementById('chat-input');
  const message = chatInput.value.trim();
  
  if (!message) {
    return;
  }
  
  // Add user message to chat
  addMessageToChat('user', message);
  
  // Clear input
  chatInput.value = '';
  
  // Show "AI is thinking" message
  addMessageToChat('ai', 'Let me analyze this problem... 🤔', true);
  
    (async () => {
      try {
        // Extract problem text
        const problemText = extractProblemText();
        console.log('📋 Extracted text preview:', problemText.slice(0, 200));
      
        // Get AI response
        const aiResponse = await getGeminiResponse(message, problemText);
      
        // Remove thinking message and show AI response
        removeThinkingMessage();
        addMessageToChat('ai', aiResponse);
      
      } catch (error) {
        console.error('Error getting AI response:', error);
        removeThinkingMessage();
        addMessageToChat('ai', '❌ Sorry, I encountered an error. Please try again.');
      }
    })();
}

// 🔥 FIXED: Complete message template
function addMessageToChat(sender, message, isThinking = false) {
  const messageContainer = document.getElementById('chat-messages');
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}-message${isThinking ? ' thinking-message' : ''}`;
  
  // Format AI responses for better readability
  const formattedMessage = (sender === 'ai' && !isThinking) ? formatAIResponse(message) : message;

  // 🔥 FIXED: Complete HTML template
  messageDiv.innerHTML = `
    <div class="message-content">
      <strong>${sender === 'user' ? 'You' : 'AI Mentor'}:</strong> ${formattedMessage}
    </div>
  `;
  
  messageContainer.appendChild(messageDiv);
  
  // Auto-scroll to bottom
  messageContainer.scrollTop = messageContainer.scrollHeight;
}

// Remove thinking message
function removeThinkingMessage() {
  const thinkingMessage = document.querySelector('.thinking-message');
  if (thinkingMessage) {
    thinkingMessage.remove();
  }
}

// 🔥 FIXED: Enhanced problem extraction with debug
function extractProblemText() {
  let problemText = '';
  
  try {
    console.log('🔍 Starting problem text extraction...');
    console.log('Current URL:', window.location.href);
    
    if (window.location.hostname.includes('leetcode.com')) {
      console.log('📍 Detected LeetCode');
      
      // Try multiple selectors for LeetCode
      const selectors = [
        '[data-track-load="description_content"]',
        '.content__u3I1',
        '.elfjS',
        '.question-content',
        '.description__24sA',
        '.css-1jqueqk',
        '.question-description',
        '.problem-content'
      ];
      
      for (const selector of selectors) {
        const problemDiv = document.querySelector(selector);
        console.log(`Trying selector: ${selector}`);
        
        if (problemDiv) {
          // 🔥 FIXED: Variable name consistency
          const text = problemDiv.textContent || problemDiv.innerText;
          console.log(`✅ Found text! Length: ${text.length}`);
          
          if (text.trim().length > 50) {
            problemText = text.trim();
            console.log('🎉 Successfully extracted from LeetCode!');
            break;
          }
        }
      }
      
    } else if (window.location.hostname.includes('geeksforgeeks.org')) {
      // 🔥 FIXED: Spelling of geeksforgeeks
      console.log('📍 Detected GeeksforGeeks');
      
      const selectors = [
        '.problems_problem_content__Xm_eO',
        '.content',
        '.problem-statement',
        '.problem-description',
        '.entry-content'
      ];
      
      for (const selector of selectors) {
        const problemDiv = document.querySelector(selector);
        if (problemDiv) {
          const text = problemDiv.textContent || problemDiv.innerText;
          if (text.trim().length > 50) {
            problemText = text.trim();
            break;
          }
        }
      }
    }
    
    // Fallback: get page content
    if (!problemText) {
      console.log('⚠️ Using fallback extraction...');
      const bodyText = document.body.innerText;
      const words = bodyText.split(' ');
      problemText = words.slice(0, 500).join(' '); // First 500 words
    }
    
    // Clean and limit text
    problemText = problemText.slice(0, 2000);
    console.log('📊 Final text length:', problemText.length);
    console.log('📄 Text preview:', problemText.slice(0, 300));
    
  } catch (error) {
    console.error('Error extracting problem text:', error);
    problemText = 'Unable to extract problem text. Please describe the problem you need help with.';
  }
  
  return problemText || 'No problem text found. Please describe what you need help with.';
}

// Gemini AI integration
async function getGeminiResponse(userMessage, problemText) {
  try {
    console.log('🤖 Calling Gemini API...');
    
    // Get API key from storage
    const data = await chrome.storage.sync.get('geminiApiKey');
    const apiKey = data.geminiApiKey;
    
    if (!apiKey) {
      throw new Error('No API key found');
    }
    
    // Create the AI prompt
    const prompt = `You are a coding interview mentor. Help with this problem:

PROBLEM: ${problemText.slice(0, 1500)}

RESPONSE FORMAT RULES:
• Use bullet points and numbered lists
• Break down complex concepts into steps
• Use line breaks for readability
• Structure your response clearly

CONTENT GUIDELINES:
• Give hints and guidance for learning
• Provide code snippets when specifically asked
• Ask follow-up questions to guide thinking
• Be encouraging and educational
• Keep responses under 200 words

USER QUESTION: ${userMessage}

Remember: Format your response with clear structure using bullet points, numbers, and line breaks.`;

    console.log('📝 Sending prompt to Gemini...');

    // Make API call to Gemini
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      })
    });
    
    console.log('📡 Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', errorText);
      throw new Error(`API request failed: ${response.status} - ${errorText}`);
    }
    
    const result = await response.json();
    console.log('✅ Gemini response received:', result);
    
    // Extract the AI response
      if (result.candidates && result.candidates[0] && result.candidates[0].content && result.candidates[0].content.parts && result.candidates[0].content.parts[0] && result.candidates[0].content.parts[0].text) {
        return result.candidates[0].content.parts[0].text;
    } else {
      console.error('❌ Invalid response format:', result);
      throw new Error('Invalid response format from Gemini API');
    }
    
  } catch (error) {
    console.error('🚨 Gemini API Error:', error);
    
    // User-friendly error messages
    if (error.message.includes('API key')) {
      return "🔑 Please check your API key in the extension popup.";
    } else if (error.message.includes('403')) {
      return "🚫 API key invalid or expired. Please check your Gemini API key.";
    } else if (error.message.includes('429')) {
      return "⏰ Rate limit exceeded. Please wait a moment and try again.";
    } else if (error.message.includes('400')) {
      return "❌ Invalid request. Please try rephrasing your question.";
    } else {
      return `🤖 Connection error: ${error.message}. Please try again.`;
    }
  }
}

// Format AI response with markdown/code/list support for chat display
function formatAIResponse(aiText) {
  let formatted = aiText
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>') // code blocks
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // bold
    .replace(/\*(.*?)\*/g, '<em>$1</em>') // italics
    .replace(/^- (.*)$/gm, '<li>$1</li>') // bullet points
    .replace(/\n/g, '<br>'); // line breaks

  // Wrap list items in <ul> if any
  if (formatted.includes('<li>')) {
    formatted = formatted.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');
  }
  return formatted;
}



// Start the extension
waitForPageLoad();
