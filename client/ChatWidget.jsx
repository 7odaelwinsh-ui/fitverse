import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../src/context/ThemeContext';
import './ChatWidget.css';

const MAX_HISTORY = 12;
const MAX_MESSAGE_LENGTH = 600;
const API_BASE = import.meta.env?.VITE_API_URL ? String(import.meta.env.VITE_API_URL).replace(/\/$/, '') : '';

const SUGGESTION_CHIPS = [
  'How do I do a Goblet Squat?',
  '3-day beginner home plan',
  'عايز تمارين ظهر في الجيم',
];

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      "Hi! I'm Coach Bot, your AI exercise guide. Ask me about any exercise, common mistakes, alternatives, or a simple weekly plan — in English or Egyptian Arabic.",
  },
];

export function ChatWidget() {
  const { pathname } = useLocation();
  const { theme, landingHover } = useTheme();

  // On the Landing page (`/`), stay neutral glassmorphic unless Women or Men is hovered;
  // inside the app (post-login & other pages), bind to the active theme.
  const buttonTone = pathname === '/' ? landingHover ?? 'neutral' : theme;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const sendMessage = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      setError(`Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`);
      return;
    }

    const userMsg = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setLoading(true);

    // Send only plain-text { role, content } pairs capped to the last 12 messages.
    const payloadHistory = nextMessages
      .filter((msg) => msg.id !== 'welcome')
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }));

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadHistory }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error || 'Coach Bot is temporarily unavailable. Please try again in a moment.',
        );
      }

      setMessages((current) => [
        ...current,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: data?.reply || 'Sorry, I received an empty response.',
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Could not connect to Coach Bot right now. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (loading) return;
    setMessages(INITIAL_MESSAGES);
    setError('');
    setInput('');
  };

  return (
    <div className="coach-widget" data-tone={buttonTone}>
      {open && (
        <section
          className="coach-panel"
          role="dialog"
          aria-label="Coach Bot AI Assistant"
        >
          <header className="coach-header">
            <div className="coach-title-group">
              <span className="coach-avatar" aria-hidden="true">
                <Bot size={17} />
              </span>
              <div>
                <h2>Coach Bot</h2>
                <span>AI Exercise Guide · GymGuide</span>
              </div>
            </div>

            <div className="coach-header-actions">
              <button
                type="button"
                className="coach-icon-btn"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset conversation"
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                className="coach-icon-btn"
                onClick={() => setOpen(false)}
                aria-label="Close Coach Bot"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>
          </header>

          <div className="coach-messages" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`coach-bubble ${msg.role === 'user' ? 'is-user' : 'is-assistant'}`}
                dir="auto"
              >
                {msg.content}
              </div>
            ))}

            {loading && (
              <div className="coach-bubble is-assistant is-loading" dir="auto">
                Coach Bot is thinking…
              </div>
            )}

            <div ref={endRef} />
          </div>

          {messages.length <= 2 && !loading && (
            <div className="coach-chips" aria-label="Suggested questions">
              {SUGGESTION_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="coach-chip"
                  dir="auto"
                  onClick={() => sendMessage(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {error && (
            <div className="coach-error" role="alert" dir="auto">
              {error}
            </div>
          )}

          <form className="coach-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              dir="auto"
              value={input}
              maxLength={MAX_MESSAGE_LENGTH}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about an exercise or plan… / اسأل عن تمرين"
              aria-label="Message Coach Bot"
              disabled={loading}
            />
            <button
              type="submit"
              className="coach-send-btn"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="coach-fab"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close Coach Bot' : 'Open Coach Bot AI assistant'}
        title="Coach Bot"
      >
        {open ? <X size={21} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
