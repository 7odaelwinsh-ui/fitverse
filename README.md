# FITVERSE / GymGuide — Full-Stack React + Claude AI Agent

A React (Vite) exercise guide frontend paired with a Node.js + Express backend powering **Coach Bot**, a tool-calling AI assistant built with `@anthropic-ai/sdk`.

---

## Architecture

```text
React ChatWidget (client/ChatWidget.jsx)
        │  POST /api/chat (last 12 text messages)
        ▼
Express API (server/index.js)
        │  CORS + 32kb body limit + message validation
        ▼
Agent Loop (server/agent.js)  ──► Max 5 iterations: Receive → Think → Act → Observe
        ├── systemPrompt.js (6-part prompt from knowledge.md + exercises.json)
        ├── tools.js (search_exercises, generate_workout_plan, create_plan_request)
        └── Claude API (@anthropic-ai/sdk)
```

### Key Files
- `server/index.js` — Express server, CORS allowlist, `GET /api/health`, `POST /api/chat`, payload/history/length guards.
- `server/agent.js` — Tool-calling loop (`max_steps = 5`) handling Anthropic `tool_use` and `tool_result` blocks.
- `server/systemPrompt.js` — Builds Coach Bot's 6-part system prompt (Role, Goal, Tone/Language, Scope, Grounding Rules, Safety Hand-off & Injection Defence) from `knowledge.md` and `exercises.json`.
- `server/tools.js` — Tool definitions and deterministic code implementations (`search_exercises`, `generate_workout_plan`, `create_plan_request`).
- `server/exercises.json` — Verified library of 18 exercises (`id`, `name`, `nameAr`, `muscle`, `equipment`, `level`, `steps`, `mistakes`, `alternative`).
- `server/knowledge.md` — GymGuide About, "What we don't offer", FAQ, Policies & Safety, Contact (`support@gymguide.example`).
- `client/ChatWidget.jsx` & `client/ChatWidget.css` — Floating React chat button, RTL/LTR (`dir="auto"`) message list, starter chips, loading state, and error handling.
- `server/test-agent.js` — Automated unit, Express HTTP, and 12-scenario test runner.

---

## Setup & Run Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and add your Anthropic API key:
```bash
cp .env.example .env
```
```env
ANTHROPIC_API_KEY=sk-ant-...
CLAUDE_MODEL=claude-sonnet-4-20250514
PORT=3001
ALLOWED_ORIGIN=http://localhost:3000,http://localhost:5173
```
> Never commit `.env` or expose `ANTHROPIC_API_KEY` to the frontend.

### 3. Run the Backend API
```bash
npm run server
```
Health check: `GET http://localhost:3001/api/health`

### 4. Run the React Frontend (in a second terminal)
```bash
npm run dev
```
Vite runs on `http://localhost:3000` and proxies `/api/*` requests to `http://localhost:3001`.

### 5. Run Automated Tests
- Offline unit + Express HTTP + 12-case mock-client verification:
  ```bash
  npm run test:agent
  ```
- Live end-to-end verification against Claude API (requires `ANTHROPIC_API_KEY` in `.env`):
  ```bash
  node server/test-agent.js --live
  ```
- Frontend TypeScript + Vite production build:
  ```bash
  npm run build
  ```

---

## Security Limits Enforced
- API key stored exclusively in server `.env` (`process.env.ANTHROPIC_API_KEY`).
- Express JSON body limit: `32kb`.
- Conversation history capped to the last **12** plain-text messages (`user` / `assistant` roles only).
- Maximum message length: **600** characters.
- CORS restricted via `ALLOWED_ORIGIN`.
