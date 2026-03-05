export default {
  id: 'proj-11',
  module: 'projects',
  difficulty: 'advanced',
  title: 'Chat UI',
  description:
    'Build a chat interface with message bubbles, auto-scrolling, timestamps, and simulated bot responses.',
  theory: `<p>Chat interfaces are everywhere -- from customer support widgets to messaging apps to AI assistants. Building one teaches you essential DOM manipulation techniques: creating elements dynamically, managing scroll position, handling timed events, and working with <strong>template literals</strong> for flexible HTML generation.</p>
<p>A key UX feature of any chat is <strong>auto-scrolling</strong>. When a new message arrives, the chat should automatically scroll to the bottom so the user always sees the latest message. You achieve this with <code>element.scrollIntoView()</code> or by setting <code>container.scrollTop = container.scrollHeight</code>. Getting this right makes the difference between a polished and a frustrating chat experience.</p>
<p>To simulate a real chat, you will use <code>setTimeout()</code> to delay bot responses. This creates the illusion of the bot "thinking" before replying. The pattern is simple: when the user sends a message, start a timer, optionally show a "typing" indicator, then display the bot response when the timer fires. You will also use <strong>template literals</strong> (backtick strings) to build message HTML with embedded variables.</p>
<p>Design considerations for a good chat UI:</p>
<ul>
  <li>User messages align right, bot messages align left -- using <strong>flexbox</strong> with different alignment</li>
  <li>Messages have distinct visual styles (different background colors) for user vs. bot</li>
  <li>Timestamps show when each message was sent using <code>new Date().toLocaleTimeString()</code></li>
  <li>The input field clears and refocuses after sending, and Enter key submits the message</li>
</ul>`,
  instructions: [
    'In your JavaScript, define an array of bot responses (at least 6 different strings). The bot will randomly pick one when responding.',
    'Grab references to: the messages container (#messages), the message input (#msg-input), and the send button (#send-btn).',
    'Write a createMessage(text, sender) function that: creates a div with class "message" and an additional class for the sender ("user" or "bot"), sets its innerHTML to include the text and a timestamp, appends it to #messages, and scrolls to the bottom.',
    'For the timestamp, use new Date().toLocaleTimeString() to get the current time formatted as a string.',
    'Write a sendMessage() function that: reads and trims the input value, returns if empty, calls createMessage with the text and "user" as sender, clears the input, and triggers a bot response after a delay.',
    'Write a botReply() function that uses setTimeout (800-1500ms delay) to: optionally show a "typing..." indicator, then call createMessage with a random response from the array and "bot" as sender.',
    'Attach event listeners: #send-btn click calls sendMessage(), #msg-input keydown checks for Enter and calls sendMessage().',
    'Use scrollIntoView({ behavior: "smooth" }) on the last message after adding it to keep the chat scrolled to the bottom.',
  ],
  startingCode: {
    html: `<div class="chat-app">
  <div class="chat-header">
    <div class="header-avatar">B</div>
    <div>
      <div class="header-name">ChatBot</div>
      <div class="header-status">Online</div>
    </div>
  </div>
  <div id="messages" class="messages">
    <div class="message bot">
      <div class="msg-text">Hello! How can I help you today?</div>
      <div class="msg-time">Just now</div>
    </div>
  </div>
  <div class="input-row">
    <input type="text" id="msg-input" placeholder="Type a message...">
    <button id="send-btn">Send</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #e2e8f0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.chat-app {
  width: 100%;
  max-width: 420px;
  height: 600px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}

.chat-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: #3b82f6;
  color: #ffffff;
}

.header-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
}

.header-name {
  font-weight: 600;
  font-size: 1rem;
}

.header-status {
  font-size: 0.75rem;
  opacity: 0.8;
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: #f8fafc;
}

.input-row {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid #e2e8f0;
  background: #ffffff;
}

#msg-input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 20px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
}

#msg-input:focus {
  border-color: #3b82f6;
}

#send-btn {
  padding: 0.6rem 1.25rem;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#send-btn:hover {
  background: #2563eb;
}
`,
    js: `// Build the chat UI functionality\n`,
  },
  solution: {
    html: `<div class="chat-app">
  <div class="chat-header">
    <div class="header-avatar">B</div>
    <div>
      <div class="header-name">ChatBot</div>
      <div class="header-status">Online</div>
    </div>
  </div>
  <div id="messages" class="messages">
    <div class="message bot">
      <div class="msg-text">Hello! How can I help you today?</div>
      <div class="msg-time">Just now</div>
    </div>
  </div>
  <div class="input-row">
    <input type="text" id="msg-input" placeholder="Type a message...">
    <button id="send-btn">Send</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #e2e8f0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.chat-app {
  width: 100%;
  max-width: 420px;
  height: 600px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}

.chat-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: #3b82f6;
  color: #ffffff;
}

.header-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
}

.header-name {
  font-weight: 600;
  font-size: 1rem;
}

.header-status {
  font-size: 0.75rem;
  opacity: 0.8;
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: #f8fafc;
}

.message {
  max-width: 80%;
  display: flex;
  flex-direction: column;
}

.message.user {
  align-self: flex-end;
}

.message.bot {
  align-self: flex-start;
}

.msg-text {
  padding: 0.65rem 1rem;
  border-radius: 16px;
  font-size: 0.9rem;
  line-height: 1.5;
  word-wrap: break-word;
}

.message.user .msg-text {
  background: #3b82f6;
  color: #ffffff;
  border-bottom-right-radius: 4px;
}

.message.bot .msg-text {
  background: #e2e8f0;
  color: #1e293b;
  border-bottom-left-radius: 4px;
}

.msg-time {
  font-size: 0.7rem;
  color: #94a3b8;
  margin-top: 0.25rem;
  padding: 0 0.25rem;
}

.message.user .msg-time {
  text-align: right;
}

.typing-indicator .msg-text {
  font-style: italic;
  color: #64748b;
}

.input-row {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid #e2e8f0;
  background: #ffffff;
}

#msg-input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 20px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
}

#msg-input:focus {
  border-color: #3b82f6;
}

#send-btn {
  padding: 0.6rem 1.25rem;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#send-btn:hover {
  background: #2563eb;
}`,
    js: `var botResponses = [
  "That's interesting! Tell me more.",
  "I see what you mean. Have you considered another approach?",
  "Great question! Let me think about that...",
  "Thanks for sharing! Is there anything else on your mind?",
  "I'm here to help! What would you like to know?",
  "That makes sense. What happened next?",
  "Hmm, that's a good point. I hadn't thought of it that way.",
  "Absolutely! Feel free to ask anything.",
];

var messagesContainer = document.getElementById('messages');
var msgInput = document.getElementById('msg-input');
var sendBtn = document.getElementById('send-btn');

function getTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createMessage(text, sender) {
  var msgDiv = document.createElement('div');
  msgDiv.className = 'message ' + sender;

  var textDiv = document.createElement('div');
  textDiv.className = 'msg-text';
  textDiv.textContent = text;

  var timeDiv = document.createElement('div');
  timeDiv.className = 'msg-time';
  timeDiv.textContent = getTimestamp();

  msgDiv.appendChild(textDiv);
  msgDiv.appendChild(timeDiv);
  messagesContainer.appendChild(msgDiv);

  // Auto-scroll to latest message
  msgDiv.scrollIntoView({ behavior: 'smooth' });
}

function showTypingIndicator() {
  var typing = document.createElement('div');
  typing.className = 'message bot typing-indicator';
  typing.id = 'typing';

  var textDiv = document.createElement('div');
  textDiv.className = 'msg-text';
  textDiv.textContent = 'ChatBot is typing...';

  typing.appendChild(textDiv);
  messagesContainer.appendChild(typing);
  typing.scrollIntoView({ behavior: 'smooth' });
}

function removeTypingIndicator() {
  var typing = document.getElementById('typing');
  if (typing) typing.remove();
}

function botReply() {
  showTypingIndicator();

  var delay = 800 + Math.floor(Math.random() * 700);

  setTimeout(function () {
    removeTypingIndicator();
    var randomIndex = Math.floor(Math.random() * botResponses.length);
    createMessage(botResponses[randomIndex], 'bot');
  }, delay);
}

function sendMessage() {
  var text = msgInput.value.trim();
  if (!text) return;

  createMessage(text, 'user');
  msgInput.value = '';
  msgInput.focus();

  botReply();
}

sendBtn.addEventListener('click', sendMessage);

msgInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Create messages as <code>&lt;div&gt;</code> elements with a class for the sender ("user" or "bot"). Use <code>scrollIntoView()</code> after appending each message. Use <code>setTimeout()</code> to delay bot responses for a natural feel.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'In <code>createMessage(text, sender)</code>: create a div with class <code>"message " + sender</code>, add a text div and a time div inside it, append to <code>#messages</code>, and call <code>msgDiv.scrollIntoView({ behavior: "smooth" })</code>. In <code>botReply()</code>: use <code>setTimeout</code> to pick a random response after a delay.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Random response: <code>botResponses[Math.floor(Math.random() * botResponses.length)]</code>. Timestamp: <code>new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })</code>. For typing indicator, create a temporary element, show it, then remove it with <code>.remove()</code> before showing the actual bot message.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'createElement',
      message:
        'Use document.createElement() to dynamically create message bubble elements.',
    },
    {
      type: 'js',
      pattern: 'setTimeout',
      message:
        'Use setTimeout() to delay bot responses for a natural chat feel.',
    },
    {
      type: 'js',
      pattern: 'scrollIntoView|scrollTop',
      message:
        'Use scrollIntoView() or scrollTop to auto-scroll to the latest message.',
    },
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener for the send button click and Enter key press.',
    },
    {
      type: 'js',
      pattern: 'Math\\.random|Math\\.floor',
      message:
        'Use Math.random() and Math.floor() to pick a random bot response.',
    },
    {
      type: 'html',
      pattern: 'id="messages"',
      message:
        'Keep the #messages container -- chat messages will be appended inside it.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
