import 'dotenv/config';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import cors from 'cors';
import express from 'express';
import { hasConfiguredApiKey, runAgent } from './agent.js';

const PORT = Number(process.env.PORT) || 3001;
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 600;
const REQUEST_BODY_LIMIT = '32kb';

const configuredOrigins = process.env.ALLOWED_ORIGIN
  ? process.env.ALLOWED_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean)
  : [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ];

/**
 * Determine whether a browser Origin should be allowed by CORS.
 * Allows configured origins, same-host requests, localhost/loopback on any port, and private LAN IPs.
 */
export function isAllowedOrigin(origin, requestHost) {
  if (!origin) return true;
  if (configuredOrigins.includes('*') || configuredOrigins.includes(origin)) {
    return true;
  }

  try {
    const parsed = new URL(origin);
    if (requestHost && parsed.host === requestHost) {
      return true;
    }

    if (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '::1' ||
      parsed.hostname === '[::1]'
    ) {
      return true;
    }

    // Local network IPv4 ranges (192.168.x.x, 10.x.x.x, 172.16-31.x.x)
    if (
      /^192\.168\.\d{1,3}\.\d{1,3}$/.test(parsed.hostname) ||
      /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(parsed.hostname) ||
      /^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(parsed.hostname)
    ) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

/**
 * Validate and sanitize incoming conversation history (text-only, capped at 12 messages).
 */
export function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { error: 'Messages array is required and cannot be empty.' };
  }

  const trimmedHistory = rawMessages.slice(-MAX_HISTORY_MESSAGES);
  const sanitized = [];

  for (const entry of trimmedHistory) {
    if (!entry || typeof entry !== 'object') {
      return { error: 'Each message must be an object with role and content.' };
    }

    const role = entry.role === 'assistant' ? 'assistant' : entry.role === 'user' ? 'user' : null;
    if (!role) {
      return { error: 'Message role must be "user" or "assistant".' };
    }

    if (typeof entry.content !== 'string') {
      return { error: 'Message content must be plain text.' };
    }

    const text = entry.content.trim();
    if (!text) {
      return { error: 'Message content cannot be empty.' };
    }

    if (text.length > MAX_MESSAGE_LENGTH) {
      return {
        error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.`,
      };
    }

    sanitized.push({ role, content: text });
  }

  // Conversation must end with a user message.
  if (sanitized[sanitized.length - 1]?.role !== 'user') {
    return { error: 'The final message in history must be from the user.' };
  }

  return { messages: sanitized };
}

/**
 * Create the Express app (used standalone via `node server/index.js`, in Vite dev middleware, and in tests).
 */
export function createApp({ agentRunner = runAgent } = {}) {
  const app = express();

  const corsOptionsDelegate = (req, callback) => {
    const origin = req.header('Origin');
    const requestHost = req.header('Host');

    if (isAllowedOrigin(origin, requestHost)) {
      callback(null, {
        origin: true,
        methods: ['GET', 'POST', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        optionsSuccessStatus: 200,
      });
    } else {
      callback(new Error('Origin not allowed by CORS'));
    }
  };

  app.use(cors(corsOptionsDelegate));

  // Enforce strict payload size cap.
  app.use(express.json({ limit: REQUEST_BODY_LIMIT }));

  app.get('/api/health', (_req, res) => {
    const aiConfigured = hasConfiguredApiKey();
    res.json({
      status: 'ok',
      service: 'gymguide-coach-bot',
      aiConfigured,
      fallbackMode: !aiConfigured,
    });
  });

  app.post('/api/chat', async (req, res) => {
    const validation = sanitizeMessages(req.body?.messages);
    if (validation.error) {
      return res.status(400).json({ error: validation.error });
    }

    try {
      const result = await agentRunner(validation.messages);
      return res.json({
        reply: result.reply,
        toolsUsed: result.toolsUsed,
        mode: result.mode,
      });
    } catch (error) {
      // Log internally without exposing API keys or stack traces to the client.
      console.error('Coach Bot /api/chat error:', error?.message || error);
      return res.status(502).json({
        error: 'Unable to reach Coach Bot right now. Please try again in a moment.',
      });
    }
  });

  // Handle malformed JSON or oversized payload errors cleanly.
  app.use((err, _req, res, _next) => {
    if (err?.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
    if (err?.message === 'Origin not allowed by CORS') {
      return res.status(403).json({ error: 'CORS origin denied.' });
    }
    return res.status(500).json({ error: 'Unexpected server error.' });
  });

  return app;
}

// Start HTTP server only when invoked directly (`node server/index.js`).
const isMainModule =
  Boolean(process.argv[1]) && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;
if (isMainModule) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`GymGuide Coach Bot server listening on http://localhost:${PORT}`);
  });
}
