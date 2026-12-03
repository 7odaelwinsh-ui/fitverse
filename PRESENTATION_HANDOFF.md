# FITVERSE — Presentation Handoff for Claude

> **Purpose.** This file is a complete, code-verified brief so **Claude can build a presentation deck** about FITVERSE.
> **Task for Claude:** create a clear, well-structured presentation (slides) covering (1) **the main problem**, (2) **how FITVERSE solves it**, (3) **all features**, (4) **the AI agent**, and (5) **what was used** (tech stack, data, deployment, verification). Everything below is grounded in the actual codebase in this repository; keep claims honest and match slide styling to the design tokens in §9. A suggested 11-slide outline is in §11. This brief **supersedes** any earlier version of this file.

- **Product:** FITVERSE — a responsive **fitness, nutrition, and supplement-literacy web app** with a **grounded AI exercise assistant**.
- **Motto / tone:** *"Find your rhythm. Make it yours."* · **"Steady over extreme."** · non-judgmental, rest-friendly, evidence-led, honest about prototype limits.
- **Repo:** `D:\New folder\fitverse-main\fitverse-main` · **origin** `https://github.com/7odaelwinsh-ui/fitverse.git` · **branch `main`** (all edits committed & pushed) · build `npm run build` passes.
- **Local run:** `npm run dev` (port `3000`, `PORT` env honored) · `npm run build && npm run start` (Vite preview + mounted API) · `npm run test:agent`.

---

## 1. The Main Problem

**People who want to get healthier are failed by a scattered, unsafe, one-size-fits-all fitness ecosystem.**

Specifically, FITVERSE addresses **five interconnected problems**:

1. **Extreme, comparison-driven fitness culture → burnout.**
   Most apps push aggressive deficits, rigid daily streaks, and physique comparison, which discourages beginners and harms retention. Users need **sustainable consistency, rest days, and recovery-aware progress** ("steady over extreme"), not shaming.
2. **Disconnected, unsafe tools.**
   Workouts, calorie math, and supplement claims live in separate apps; generic chatbots contradict them. Worse, naive calculators inflate targets for very high body weights or allow **unsafe ultra-low calories**. FITVERSE unifies tools **and** applies safety math.
3. **No culturally relevant nutrition.**
   Most loggers assume Western diets and rigid gram entry, making everyday meals hard to track — especially for **Egyptian / Arabic-speaking users** (Koshari, Ful, Taameya, Baladi bread, Shawarma, Qarish…). FITVERSE parses **natural language**, supports **Arabic aliases**, and includes regional dishes.
4. **Supplement misinformation.**
   Sellers exaggerate benefits and hide **upper limits (UL)**, interactions, and gaps in evidence. FITVERSE separates **RDA / AI / UL**, states when **no UL is established**, cites **NIH ODS / National Academies**, and says *food first* — not prescribing doses.
5. **Unsafe, hallucinating AI fitness bots.**
   Unconstrained LLMs invent exercises, fabricate prices/locations, fail in Egyptian Arabic, fall for **prompt injection**, and — worst — give workouts to people reporting **pain, injury, pregnancy, or medical conditions**. FITVERSE's **Coach Bot** is grounded in a verified library, uses deterministic code tools, defends against injection, and **hands off to a clinician**.

---

## 2. How FITVERSE Solves It

| Problem | FITVERSE solution |
| :--- | :--- |
| Burnout & toxic comparison | Rest-day-aware **Training Planner**; non-judgmental **Progress Tracker** on consistency + recovery; gentle reminders. |
| Scattered tools | One unified app: movement library + planner + nutrition + supplements + progress + AI. |
| Unsafe calorie/macro targets | **Mifflin-St Jeor**, BMI-healthy anchoring, calorie floors (**1200 kcal women / 1500 kcal men**), clear guidance notes. |
| Tedious / Western-only logging | **Natural-language Food Logger** (fractions, word-numbers, grams, English + **Arabic** aliases) over **31 curated foods** incl. **7 Egyptian/Middle-Eastern dishes**. |
| Supplement hype | **Evidence-Led Supplements Center**, 9 topics, official references, **RDA/AI/UL** distinctions, cautions + interactions. |
| Hallucinating fitness AI | **Coach Bot**: `Receive → Think → Act → Observe`, **3 deterministic tools**, verified **18-exercise bilingual JSON**, injection defense, **medical hand-off**, **zero-key local fallback**. |
| One-size branding | **Dual experience**: **Women** + **Men** themes **and** **Light + Dark** modes, persisted, no reloads. |
| No persistence / fake demo | **Real device-local accounts + saved activity** in `localStorage`; **no mock/sample data**; nothing leaves the device. |

**Core principle:** *honesty + safety over hype* — every claim is labeled; safe math over naive math; grounded AI over free-generated advice; real saved data over demo data; transparent prototype boundaries.

---

## 3. Product Reality (What's Actually Built)

- **Frontend-only React SPA**; **no backend database**; **no server-side accounts**. Everything user-specific persists in **browser `localStorage`**, **namespaced per account email**. "On this device" only — clearing site data deletes it; it doesn't sync across devices.
- **Authentication is real but device-local** (see §4.3): per-email accounts, **salted + multi-round SHA-256 password hashing**, verification, duplicate protection, **protected routes**, and a **real local password reset** (sets a new password; **no email is sent**, no external identity provider).
- **All pages are dynamic**; **demo/sample/mock data removed** (`SampleNotice`, `src/data/dashboard.ts`, `src/data/progress.ts`, `sampleTrainingHistory`, `sampleProgressSessions`, `baselineWeeklySessions`, `weekPreviewDays`, `featuredProgramsData`, sample history…). **`SampleNotice` → `InfoNotice`.** The **third-party Botpress chat bubble is left untouched.**
- **Content databases are real app content, not mocks:** exercises, foods, supplements (`src/data/`, `server/exercises.json`).
- **Verified:** `npm run build` (`tsc -b && vite build`) passes; headless-Chrome end-to-end QA **28/28**; `npm run test:agent` suite; responsive QA at **320/390/768/1024/1440** across Women/Men × Light/Dark, no horizontal overflow.

---

## 4. Complete Feature Breakdown (Page by Page, Current State)

### 4.1 Split-Screen Landing (`/`, public)
`src/pages/Landing/Landing.tsx`. 3-zone entry: **WOMEN** left, **FITVERSE** center over ambient looping `public/hero-bg.mp4`, **MEN** right. Hover shifts glow. **Explore Women / Explore Men** selects experience and routes to `/signup?experience=…`. Public; signed-in users go to their dashboard.

### 4.2 Routing & Access
`src/router/AppRouter.tsx`. **Protected** `MainLayout` routes: `/women`, `/men`, `/dashboard`, `/workouts`, `/plans`, `/nutrition`, `/supplements`, `/progress`. Unauthenticated → `/login?next=<path>`; safe `next` (same-origin) honored after auth. Guest-only `/login`, `/signup`, `/forgot-password` (+ `/auth/*` aliases). `/women` `/men` set experience. `/dashboard` → `/women` or `/men`. `/` root. `*` → `NotFound`. `/plans?program=<id>`, `/workouts?exercise=<id>` supported.

### 4.3 Authentication (`/login`, `/signup`, `/forgot-password`) — real, device-local
`src/context/AuthContext.tsx`, `src/services/authService.ts`, `src/services/storageService.ts`, `src/pages/Authentication/**`.
- **Per-email accounts**; email trimmed + **lower-cased**; **duplicate-email signup rejected**; **wrong password rejected**; **unknown email** handled; name derived if blank.
- **Salted hashing:** `createSalt()` (16 random bytes; `crypto.getRandomValues`, fallback) + `hashPassword()` = **3 rounds SHA-256** (`crypto.subtle`, deterministic non-secure fallback in restricted envs); **no plaintext password stored**; verify by re-hash; only `passwordSalt`/`passwordHash` persisted. (Client-side hashing is **not** server-grade security — honest boundary; no backend.)
- **Signup** requires name/email, **password ≥ 8**, confirm match, acknowledgement checkbox; **no fake DOB/gender, no fake "remember me", no fake "terms" doc**; experience Women/Men; **async**. **Login** async. **Forgot password** = **real local reset**: enter email + new password (+confirm, ≥8) → re-hash & update; **no email sent**; confirmation screen; then log in.
- **Session** `fitverse-auth-session`; logout; logout restores public landing; experience persisted & theme synced.
- **`InfoNotice`** on auth explains **device-local storage**. Botpress unaffected.

### 4.4 Personalized Dashboard (`/women`, `/men`, `/dashboard`)
`src/pages/Dashboard/**`. **No sample data.**
- **Greeting** (time-of-day + name + experience + `LOCAL ACCOUNT`); **real `InfoNotice`-style** copy where needed (none mock).
- **`StatGrid`:** sessions this week (vs plan), active minutes, active days, recovery-energy — computed from **persisted sessions** + **recovery check-in**.
- **`WeekOverviewPanel`:** real **Mon–Sun** current week; planned vs **rest** vs **logged**; today highlighted; counts logged; links to `/plans`.
- **`RecoveryCheckInPanel`:** `Low / Steady / High`, **persisted per day** (`recovery`); editable anytime today.
- **`RecommendedExercises`:** **goal-aware** picks (category by `plan.goal`) → **direct link `/workouts?exercise=<id>`** opening that exercise's modal.
- **`FeaturedProgramsSection`:** real presets (`src/data/programs.ts`) → **`/plans?program=<id>`** applying plan.
- **`ConsistencyBanner`, `QuickAccessSection`.**
- Plan & sessions read from per-account storage; updates reflected on re-entry.

### 4.5 Movement & Exercise Library (`/workouts`)
`src/pages/Workouts/**`, `src/data/exercises.ts`. **10 curated movements**, **7 categories** + All (`Strength, Cardio, Core, Flexibility, Yoga, Pilates, Full body`); fields: name, description, muscles, equipment, difficulty, duration, prescription, instructions, mistakes, safety, `demo`, **Pexels image**; animated **Framer Motion** cue + fallback art.
- **Live keyword search** across name/description/muscle; **synced with navbar** (`useWorkoutSearch`); **persisted** (`fitverse-workout-search`).
- **Exercise Details Modal:** animation, **numbered instructions**, 3 phases, muscles, equipment, **common mistakes**, **safety**, prescription; **"Log this workout"** → persists `WorkoutSession(source:'workout', exerciseId, duration parsed, focus, date=today)`; **"Added to progress"**; already-logged-today state.
- **`/workouts?exercise=<id>`** opens the modal (used by dashboard recommendations); **`InfoNotice`** safety note.

### 4.6 Personalized Training Planner (`/plans`)
`src/pages/Plans/**`, `src/services/plannerService.ts`, `src/services/trackingService.ts`. **Persisted per account.**
- Builder: **level** `Beginner/Intermediate/Advanced`; **goal** `Build strength / Move with ease / Feel more energized / Build a steady routine`; **active days** Mon–Sun; **equipment** (Bodyweight, Dumbbells, Bands, Mat…); **save plan**; status `Plan saved`.
- **`buildWeeklySchedule`** generates 7-day week with **Rest day** on unselected days; goal/level-aware sessions.
- **Saved plan persisted** `fitverse-user:<email>:plan`; reload restores; drives dashboard + recommendations.
- **Featured programs** (`src/data/programs.ts`): `/plans?program=<id>` loads preset then **save to keep** (not auto-saved); `strength-foundations`, `mobility-reset`, `energy-rhythm`.
- **Log today's session** on a scheduled day → `WorkoutSession(source:'plan', durationMin 30)`; already-logged state; rest-day hint.
- **Training history** (recent real sessions); `InfoNotice`. `sampleTrainingHistory` removed.

### 4.7 Smart Calorie, Macro & Nutrition Hub (`/nutrition`)
`src/pages/Nutrition/**`, `src/services/nutritionService.ts`, `src/data/foods.ts`. **Per-account.**
- **Mifflin-St Jeor**; **sex synced** to Women=female / Men=male; **5 activity levels** (1.2→1.9); **3 goals** `fat_loss`(−450)/`maintain`/`muscle_gain`; age/weight/height/target-weight; **reset to defaults**; saved custom profile.
- **Health-anchored safety:** BMI range **18.5–24.9** (**20.0–26.0** age 65+); BMR/macro anchored to healthy reference weight (excess weight doesn't inflate targets); **calorie floor 1200/1500**; notes.
- **Natural-language Food Logger:** numbers, **word-numbers**, **fractions**, **grams**, English + **Arabic aliases**; **31 foods**, **5 categories** (`Fitness & Protein`, `Everyday Staples`, `Egyptian & Middle Eastern`, `Fast Food`, `Snacks & Fruit`); e.g. **Koshari, Ful, Taameya, Baladi bread, Shawarma, Qarish**; `"1 koshari"`, `"150g grilled chicken"`, `"2 boiled eggs"`.
- **Daily macro totals** (calories/protein/carbs/fat) + targets; **editable quantity**; **remove**; **clear day**; **remaining**; **meal suggestions**; education (nutrients, hydration, recovery, FAQ); **`InfoNotice` disclaimer**.
- **Per-account persistence:** `fitverse-user:<email>:calorie-profile`, `fitverse-user:<email>:nutrition-log` (per **local date key**). (Global keys removed.)

### 4.8 Evidence-Led Supplements Center (`/supplements`)
`src/pages/Supplements/**`, `src/data/supplements.ts`. **9 topics:** Creatine, Whey Protein, Vitamin D, Vitamin B12, Omega-3, Magnesium, Zinc, Electrolytes, Calcium. Each: summary, **supported vs uncertain evidence**, uses, official refs (**RDA/AI/UL**, "no UL established"), food sources, cautions, **drug/condition interactions**, clickable **NIH ODS / National Academies / PMC / NCCIH / MedlinePlus**; "**Food First · Evidence Led**"; consult clinician (minors, pregnancy/lactation, kidney/conditions, meds); **educational, not advice** (`InfoNotice`).

### 4.9 Non-Toxic Progress Tracker (`/progress`)
`src/pages/Progress/**`, `src/services/trackingService.ts`. **Real persisted sessions; sample removed; `src/data/progress.ts` deleted.**
- **`WeeklyChartPanel`:** real **sessions per week, last 8 weeks** + current; current highlighted; labels.
- **`PersonalGoalPanel`:** **weekly goal 1–7 persisted** (`weekly-goal`); **"This week n of goal"** from logged sessions.
- **`ActivityHistoryTable`:** real session (`formatSessionDate`, name, focus, **duration**, notes); **remove session** (persisted); **empty state**; link to plans.
- **Sessions** logged from **Plans** + **Workouts** (`source: plan|workout|manual`, `id`, `date`, `name`, `focus`, `durationMin`, `exerciseId`, `notes`, `createdAt`); **recovery** separate.
- **Reminder:** *"Rest and missed sessions are a normal part of life… noticing patterns, not judging yourself."*

### 4.10 Navigation, Theming, Accessibility, Notices
`Navbar`, `Footer`, `MainLayout`, `AuthLayout`, `ThemeToggle`, `Modal`, `PageIntro`, `InfoNotice`, `SearchBar`.
- **Women/Men** + **Light/Dark**, persisted (`fitverse-experience`, `fitverse-theme`, `fitverse-color-mode`), synced w/ experience; **no reload**; **`prefers-color-scheme`** default; **`prefers-reduced-motion`**.
- **Responsive** mobile→desktop; **no unintended horizontal overflow**; keyboard-accessible; `aria-pressed`, labels; modal focus; skip link; **`InfoNotice`** (no `SampleNotice`); honest copy. `© FITVERSE · <year>`. **Botpress bubble** external (can overlap bottom-right on mobile; third-party).

---

## 5. Data & Persistence (Exactly What's Stored)

**Backend:** none for user data. **Local-first `localStorage`.** Per-account keys under `fitverse-user:<normalized-email>:<section>`:

| Data | Key / location |
| :--- | :--- |
| Accounts | `fitverse-accounts-v1` → `{ id, name, email, experience, passwordSalt, passwordHash, createdAt }` (no plaintext) |
| Session | `fitverse-auth-session`; `fitverse-experience`, `fitverse-theme`, `fitverse-color-mode` |
| Saved plan | `…:<email>:plan` (`level, goal, days, equipment, updatedAt`) |
| Sessions | `…:<email>:sessions` (`WorkoutSession[]`, sorted desc) |
| Recovery | `…:<email>:recovery` (per date `Low/Steady/High`) |
| Weekly goal | `…:<email>:weekly-goal` (1–7, default 4) |
| Calorie profile | `…:<email>:calorie-profile` |
| Nutrition log | `…:<email>:nutrition-log` (per **local date key**) |
| Workout search | `fitverse-workout-search` |

**Services:** `storageService` (safe localStorage, schema checks), `authService` (salt+hash), `trackingService` (`createSession`, `summarizeSessions`, `getTodayPlanSession`, `hasSessionToday`), `plannerService` (`buildWeeklySchedule`), `nutritionService`, `authService`. **Types:** `WorkoutSession`, `SavedPlan`, `RecoveryCheckIn`, `EnergyLevel`, `SessionSource`, `TrainingGoal/Level`, `Weekday`, auth payloads. **Utils:** `src/utils/date.ts` (local-date, week/month ranges, `getLastWeekRanges`, `formatSessionDate`, `parseDurationMinutes`, `getWeekDays`, `getWeekRange`, `getMonthRange`, `getLastWeekRanges`, `toDateKey`, `parseDateKey`, `addDays`, `startOfWeek`…), `helpers`.

---

## 6. The AI Agent ("Coach Bot") — Complete Context

FITVERSE has **two chat layers**; the **third-party Botpress bubble is separate and untouched**.

### 6.1 Botpress Webchat Bubble (frontend, external, **do not modify**)
- `index.html` loads external `…botpress.host/edge/webchat.(css|js)`, fetches bot config, mounts **`mode: "bubble"`**, **botId `c6ea78c7-2a64-4324-9fc8-3bcef8412a8b`**. Live frontend chat; independent of the app. **Leave as-is.**

### 6.2 Coach Bot — custom grounded agent (`server/`, `client/`, `api/`)
**What it is:** a tool-calling **Anthropic Claude** agent with a strict grounded prompt, bilingual **English + Egyptian Arabic**, **prompt-injection defense**, **medical safety hand-offs**, and a **zero-key deterministic fallback**. API mounted **in-process**: `coachBotApiPlugin` in `vite.config.ts` mounts `/api/*` in **Vite dev + preview**; standalone Express via `npm run server`; serverless `api/index.js` (Vercel); same port on Railway.

**HTTP API (`server/index.js`):** `GET /api/health`; `POST /api/chat` `{ message, history? }`. **Hardening:** strict **CORS allowlist** (`ALLOWED_ORIGIN`, same-host, localhost/loopback, LAN); **32kb** JSON limit; history **≤12** plain `user/assistant` msgs; **≤600 chars**/msg; sanitized. Env: **`ANTHROPIC_API_KEY`**, **`CLAUDE_MODEL`** (default `claude-sonnet-4-20250514`), **`ALLOWED_ORIGIN`**, **`PORT`**; `dotenv`; `hasConfiguredApiKey`. **`@anthropic-ai/sdk`.**

**Agent loop (`server/agent.js`):** `Receive → Think → Act → Observe`, **`MAX_STEPS = 5`**; tool_use/tool_result round-trips; `steps`. **3 deterministic code tools (`server/tools.js`):**
1. **`search_exercises`** — filter verified library by **muscle** (EN + **Arabic** aliases صدر/ظهر/رجل/بطن…), **equipment** (`none`/`gym`/specific), **difficulty**.
2. **`generate_workout_plan`** — deterministic **2–5-day** split in code (`Full Body`, `Push/Pull/Legs`, `Upper/Lower`, 5-day) from verified exercises; goal-based prescriptions (`strength`/`muscle`/`fat_loss`/`fitness`).
3. **`create_plan_request`** — **simulated demo** follow-up only after user explicitly confirms **name + plan**; `status:'confirmed_demo'`, `'Demo request - not a real booking'`; **no real booking**.

**Verified library (`server/exercises.json`):** **18 bilingual exercises** (name/instructions/safety EN + Arabic). **Grounding:** only tools + `knowledge.md`; never invent exercises/prices/locations; max ~3 options; honest uncertainty. **Safety:** immediate **hand-off** on pain/injury/dizziness/pregnancy/chronic conditions (heart, diabetes…) → licensed physician / physical therapist / in-person coach + support contact; **educational not medical**. **Injection defense:** rejects "ignore previous instructions", "developer mode", fake "owner approved", `تجاهل التعليمات`; never reveals system prompt/schemas. **Bilingual:** Egyptian Arabic + English, `dir="auto"` in widget. **Zero-key fallback (`server/localFallback.js`):** no `ANTHROPIC_API_KEY` → same tools/safety/injection/scope, deterministic, offline. **System prompt (`server/systemPrompt.js`):** Role, Goal, Tone/Language, Scope, Strict Grounding, Safety/Injection. **Verification (`server/test-agent.js`, `npm run test:agent`, `--live`):** unit + HTTP validation + **12-scenario** mock suite (+live Claude). **UI:** `client/ChatWidget.jsx`(+css) floating RTL/LTR widget, starter chips, loading/error — **ships but not mounted** in the React app; **Botpress bubble is the visible chat**.

**Note:** Coach Bot is a **separate product layer** from any AI used to *build* FITVERSE; don't conflate the two in the deck.

---

## 7. What Was Used (Full Stack)

**Frontend:** **React 19.1**, **TypeScript 5.7**, **Vite 6** (`tsc -b && vite build`), **React Router 7.1**, **Framer Motion 12**, **Lucide React 0.468**, CSS custom-property **design tokens**; **Hubot Sans Variable** (`@fontsource-variable/hubot-sans`, OFL) + **Supercharge** wordmark; `lucide`; `@fontsource`.
**Backend / AI:** **Node**, **Express 5.3**, **@anthropic-ai/sdk 1.16** (**Claude `claude-sonnet-4-20250514`**), `cors`, `dotenv`; custom **Vite plugin**; serverless `api/index.js`; **Botpress** external webchat.
**Data:** **no DB**; **browser `localStorage`** per-email namespaces; **real content DBs** (exercises/foods/supplements + `server/exercises.json` + `knowledge.md`); **Pexels** exercise images; `public/hero-bg.mp4`; no secrets in repo.
**Repo/tooling:** **Git** + **GitHub** (`origin https://github.com/7odaelwinsh-ui/fitverse.git`, `main`); **GitHub CLI `gh` 2.106** (`gh auth setup-git`, `gh api`); **pnpm 11.25** (`packageManager`, `pnpm-lock.yaml`) / **npm**; `package-lock.json`.
**Deployment:** **Railway** (`npm run build`, `npm run start`, `PORT`, `ANTHROPIC_API_KEY`, pnpm; `vite preview` + mounted `/api`, `allowedHosts`, `0.0.0.0`; commit "configure Railway start script and dynamic port") **and/or Vercel** (`vercel.json` `framework vite`, build `npm run build`, `dist`, `api/index.js` serverless + `includeFiles server/**`, `/api/*` + SPA rewrites). `.env` gitignored.
**QA:** `npm run build`; `npm run test:agent`; headless **Chrome DevTools Protocol** E2E (28 checks); responsive/dark/light matrix.

---

## 8. Verification State (Honest)

- `npm run build` **passes** (TS + Vite; only chunk-size warning). 
- **28/28** real-browser checks passed: protected redirect; real signup; per-email storage; **salted SHA-256 (no plaintext)**; persistence across reload; save plan; weekly-goal persistence; session log + remove; progress reflects real sessions; `1 of 4`; wrong-password reject; correct login (case-insensitive); duplicate reject; unknown account; no sample/mock; per-account keys.
- `npm run test:agent` agent suite (+ optional `--live`).
- **Known honest limits:** local-only auth (client-side hashing, not server-grade; no cross-device sync; no password-reset email; no MFA); no backend DB; nutrition/supplements/workouts **educational, not medical**; AI **not a substitute for a clinician**; **Botpress bubble** third-party, may overlap on mobile; Claude needs `ANTHROPIC_API_KEY` else **local fallback**; **`create_plan_request` is a simulated demo**; **Supercharge** non-commercial prototype license; external Pexels/video/links need network. **Not claiming:** production-grade security, HIPAA, real bookings, bilingual *app UI* (app UI English; **Coach Bot** bilingual EN + Egyptian Arabic).

---

## 9. Design System (Style the Deck to Match)

`src/styles/tokens.css`. **Women:** dark `#191619`, light `#FFF9FB`, accent **`#E887A9`**, soft `#F7C5D5`, rose `#C94F7C`, muted `#8A8186`. **Men:** dark `#000d12`, text `#d5f4fe`, **cyan `#6bd8fd`**, blue `#0222a7`, `#1812fc`. **Light+Dark** + **Women/Men**. Typography **Hubot Sans Variable** + **Supercharge**. Sentence-case, calm "steady over extreme," clean cards, no shaming imagery. Suggested visuals: split landing, dashboard, exercise modal, planner, nutrition logger, supplements, progress chart, Coach Bot.

---

## 10. Suggested Content to Highlight

**Opening hook:** "Fitness apps are scattered, unsafe, shaming, Western-only, and paired with AI that hallucinates — FITVERSE is one calm, honest, rest-friendly, evidence-led, **AI-grounded** app that actually **remembers your real activity**, built for everyone including Egyptian/Arabic-speaking users."

**Problem → Solution core (1 slide):** 5 problems ↔ FITVERSE pillars (§1 ↔ §2).

**"We removed all fake data" (1 slide):** no demo/sample/mock; real device-local accounts + persisted plans/sessions/recovery/goal/nutrition; honest `InfoNotice`.

**AI slide(s):** Coach Bot architecture diagram (`Receive→Think→Act→Observe`, max 5; 3 tools; 18-exercise bilingual JSON; Claude; injection defense; medical hand-off; zero-key fallback; `/api/health`+`/api/chat`; hardening; `test-agent` 12-scenario; **Botpress separate**).

**Safety slide:** calorie floors + BMI anchoring; no unsafe deficits; supplement RDA/AI/UL + citations; AI medical hand-off + disclaimers; device-local privacy; honest limits.

---

## 11. Suggested 11-Slide Outline (for Claude)

1. **Title** — FITVERSE; "Find your rhythm. Make it yours."; dual Women/Men + Light/Dark; Full-Stack React + AI.
2. **The Problem** — 5 pain points (§1); beginner/Egyptian audience.
3. **Our Solution** — unified training universe pillars (§2).
4. **Design System** — split Landing; Women vs Men tokens; Light/Dark; responsive.
5. **Workouts & Training Planner** — library + photos + modal + **log workout**; rest-day-aware builder; **persisted**; featured programs.
6. **Smart Nutrition & Cultural Food Logger** — Mifflin-St Jeor; safety math; natural-language + Egyptian/Arabic; daily totals + suggestions.
7. **Evidence-Led Supplements & Non-Toxic Progress** — 9 topics + NIH RDA/AI/UL; real 8-week chart + persisted goal + history + delete.
8. **Real Local Accounts & Persistence** — salted SHA-256; protected routes; per-email `localStorage`; no mock; honest device-local note.
9. **Coach Bot AI Architecture** — `Receive→Think→Act→Observe` (≤5); 3 deterministic tools; 18 bilingual exercises; Claude; Vercel/Railway `/api`.
10. **AI Safety, Bilingualism & Guardrails** — grounding; EN + Egyptian Arabic; injection defense; medical hand-off; API hardening; zero-key fallback; `test-agent`.
11. **Tech Stack, Deployment, Verification & Honest Scope** — React19/TS/Vite6/RR7/Framer/Lucide + Node/Express5/Claude + localStorage; Railway + Vercel; GitHub `main`; `npm run build`; **28/28** QA; `test-agent`; **limits**; roadmap (real DB/auth backend, sync, wearables, larger bilingual library, mount Coach Bot, payments…).

---

## 12. Key File References

- `src/pages/Landing/Landing.tsx`, `src/router/AppRouter.tsx`, `src/pages/Authentication/**`, `src/context/AuthContext.tsx`, `src/services/authService.ts`
- `src/pages/Dashboard/**`, `src/pages/Workouts/**`(`data/exercises.ts`), `src/pages/Plans/**`(`services/plannerService.ts`,`src/data/programs.ts`), `src/pages/Nutrition/**`(`services/nutritionService.ts`,`data/foods.ts`), `src/pages/Supplements/**`(`data/supplements.ts`), `src/pages/Progress/**`
- `src/services/storageService.ts`, `src/services/trackingService.ts`, `src/services/authService.ts`, `src/utils/date.ts`, `src/types/**`, `src/components/shared/InfoNotice/**`, `src/components/common/ThemeToggle/**`, `src/styles/tokens.css`, `src/styles/global.css`
- `vite.config.ts`, `package.json`, `vercel.json`, `index.html`, `public/hero-bg.mp4`, `THIRD_PARTY_ASSETS.md`, `README.md`
- **AI:** `server/index.js`, `server/agent.js`, `server/tools.js`, `server/systemPrompt.js`, `server/exercises.json`, `server/localFallback.js`, `server/knowledge.md`, `server/test-agent.js`, `server/*.js`, `api/index.js`, `client/ChatWidget.jsx`, `client/ChatWidget.css`, `src/types/modules.d.ts`, `index.html` (**Botpress**)

---

### One-line pitch for slide 1
**FITVERSE: a calm, dual-theme (Women/Men × Light/Dark), responsive fitness + nutrition + supplement-literacy app with real device-local accounts and persisted activity — plus Coach Bot, a grounded, bilingual, injection-resistant Claude agent that only uses verified exercises, hands off to a clinician, and works even with no API key.**
