/**
 * Chatbot.jsx
 * RAG-based career assistant chat UI with chat bubbles
 */
import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../api';

const QUICK_PROMPTS = [
  'How can I improve for this role?',
  'What skills should I learn next?',
  'How should I tailor my resume?',
  'What projects can I build to fill the gaps?',
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-4">
      <div className="w-8 h-8 rounded-full bg-lavender-soft flex items-center justify-center text-sm flex-shrink-0">
        🤖
      </div>
      <div className="bg-white border border-cream-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-soft">
        <div className="flex gap-1.5 items-center h-4">
          <div className="w-2 h-2 rounded-full bg-lavender-medium typing-dot" />
          <div className="w-2 h-2 rounded-full bg-lavender-medium typing-dot" />
          <div className="w-2 h-2 rounded-full bg-lavender-medium typing-dot" />
        </div>
      </div>
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-2 mb-4 chat-bubble-enter ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
        isUser ? 'bg-peach-soft' : 'bg-lavender-soft'
      }`}>
        {isUser ? '👤' : '🤖'}
      </div>

      {/* Bubble */}
      <div className={`max-w-[80%] px-4 py-3 shadow-soft text-sm font-body leading-relaxed ${
        isUser
          ? 'bg-gradient-to-br from-lavender-soft to-lavender-medium text-lavender-deep rounded-2xl rounded-br-none'
          : 'bg-white border border-cream-200 text-ink rounded-2xl rounded-bl-none'
      }`}>
        {msg.content}
      </div>
    </div>
  );
}

export default function Chatbot({ resumeText, jobDescription }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your AI career coach 🌟 I've read your resume and the job description. Ask me anything — I'm here to help you land that role!",
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userMsg = { role: 'user', content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setLoading(true);

    try {
      const data = await sendChatMessage(resumeText, jobDescription, updated);
      setMessages([...updated, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setMessages([...updated, {
        role: 'assistant',
        content: '⚠️ Something went wrong. Please check your API key and try again.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) sendMessage(input.trim());
  };

  return (
    <div className="bg-white rounded-3xl shadow-soft border border-cream-200 flex flex-col overflow-hidden" style={{ height: 560 }}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-cream-200 bg-gradient-to-r from-lavender-soft to-peach-soft flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-white shadow-soft flex items-center justify-center text-xl">
          🤖
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">Career Assistant</h3>
          <p className="text-xs text-muted font-body">Powered by your resume & job description</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-sage-deep animate-pulse-soft" />
          <span className="text-xs text-sage-deep font-mono">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {messages.map((msg, idx) => (
          <Message key={idx} msg={msg} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="px-5 py-2 border-t border-cream-200 flex gap-2 overflow-x-auto scrollbar-hide">
        {QUICK_PROMPTS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(q)}
            disabled={loading}
            className="flex-shrink-0 text-xs font-body px-3 py-1.5 rounded-full bg-cream-200 text-ink hover:bg-lavender-soft hover:text-lavender-deep transition-all disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-5 py-4 border-t border-cream-200">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your career coach anything…"
            disabled={loading}
            className="flex-1 px-4 py-3 rounded-2xl bg-cream-100 border border-cream-200 text-sm font-body text-ink placeholder:text-muted focus:outline-none focus:border-lavender-medium focus:ring-2 focus:ring-lavender-soft transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-3 rounded-2xl bg-lavender-deep text-white font-body font-medium text-sm hover:bg-lavender-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-glow-lavender"
          >
            {loading ? '…' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
}
