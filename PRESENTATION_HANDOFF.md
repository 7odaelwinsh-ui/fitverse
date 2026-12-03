# FITVERSE — Project Overview & Presentation Handoff

> **Purpose of this document:** A complete, code-verified brief for building a project presentation deck. Every feature, number, safety rule, color token, and architectural detail below is grounded directly in the FITVERSE codebase.

---

## 1. Executive Summary (The Elevator Pitch)

**FITVERSE** is a bilingual-aware (English & Egyptian Arabic), responsive fitness, nutrition, and supplement-literacy web platform paired with **Coach Bot**, a tool-calling AI exercise assistant.

Instead of overwhelming beginners with extreme body-transformation hype, fragmented workouts, or unsafe AI guesses, FITVERSE combines:
- **Two tailored visual & personalizable experiences** (**Women** and **Men**, plus **Light** and **Dark** color modes) inside one unified application.
- **Practical movement & planning tools** (10 interactive workout cards with exercise photography and animated motion cues, plus a customizable weekly schedule builder that respects rest days).
- **Safe, culturally aware nutrition tooling** (a Mifflin-St Jeor calorie/macro calculator anchored to healthy BMI weight ranges, and a plain-language food logger supporting both Western staples and Egyptian/Middle Eastern dishes).
- **Evidence-led supplement literacy** (9 supplement briefs backed by U.S. NIH Office of Dietary Supplements and National Academies references, distinguishing RDA, AI, and UL without prescribing doses).
- **A strictly grounded AI assistant (Coach Bot)** powered by Claude (`@anthropic-ai/sdk`) with deterministic code tools, bilingual support, prompt-injection defense, and mandatory medical safety hand-offs.

---

## 2. The Main Problem We Are Solving

Modern fitness websites and AI fitness bots fail everyday users—especially beginners and regional (Egyptian / Arabic-speaking) audiences—in **five interconnected ways**:

1. **Overwhelming, Extreme, and Comparison-Driven Fitness Culture**
   - Most fitness apps push aggressive deficits, rigid daily streaks, and physique comparisons that discourage beginners and cause burnout or unhealthy habits.
   - Users need a calmer framework built around **consistency, rest days, and sustainable effort** ("steady over extreme").

2. **Disconnected Tools Without Safety Guardrails**
   - Users jump between one site for exercises, another for calorie math, another for supplement claims, and a generic chatbot for questions—losing context and encountering contradictory advice.
   - Generic calorie calculators naively multiply extreme body weights or allow unsafe ultra-low calorie targets.

3. **Lack of Culturally Relevant Nutrition Tracking**
   - Most nutrition loggers assume Western diets and rigid gram entries, making it tedious to log everyday regional meals like **Egyptian Koshari, Ful Medames, Taameya/Falafel, Baladi Bread, Areesh cheese, or Chicken Shawarma** using natural phrases like `"2 boiled eggs"` or `"150g grilled chicken breast"` or Arabic names.

4. **Supplement Hype vs. Scientific Context**
   - Commercial fitness platforms sell supplements with exaggerated claims while hiding upper intake limits (UL), medication interactions, or cases where no official upper limit or dietary intake target exists.

5. **Unreliable & Unsafe AI Chatbots ("Hallucination Risk")**
   - Unconstrained LLM chatbots frequently invent exercises, fabricate gym prices/locations, fail in Egyptian Arabic, fall for prompt injection, or—worst of all—recommend workouts to users who report **sharp pain, injury, pregnancy, or medical conditions**.

---

## 3. How FITVERSE Solves It (Core Solution & Pillars)

| Problem | FITVERSE Solution |
| :--- | :--- |
| Burnout & toxic comparison | Rest-day-aware **Training Planner** & non-judgmental **Progress Tracker** centered on consistency and recovery check-ins. |
| Unsafe calorie & macro targets | **Mifflin-St Jeor Calculator** anchored to BMI-healthy reference weights with hard calorie floors (`1200 kcal` women / `1500 kcal` men) and clear guidance notes. |
| Tedious / Western-only food logging | **Natural-language Food Logger** parsing fractions, quantities, grams, English aliases, and Arabic terms across 31 curated foods (including 7 Egyptian/Middle Eastern dishes). |
| Supplement misinformation | **Evidence-Led Supplements Center** covering 9 topics with NIH ODS & National Academies citations, explicitly separating RDA, AI, UL, and "no UL established." |
| Hallucinating fitness AI | **Coach Bot Agent** (`Receive → Think → Act → Observe`) constrained to a verified 18-exercise JSON library (`server/exercises.json`), deterministic planner code, prompt-injection defense, and clinical hand-offs. |
| Generic one-size branding | **Split-screen dual-theme experience** switching seamlessly between **Women** and **Men** aesthetics without page reloads. |

---

## 4. Complete Feature Breakdown (Page by Page)

### 4.1 Split-Screen Landing Page (`/`)
- **File:** `src/pages/Landing/Landing.tsx`
- **Concept:** A balanced 3-zone entry screen with **WOMEN** on the left (`"Build strength on your own terms"`), **FITVERSE** brand identity in the center over an ambient looping video (`public/hero-bg.mp4`), and **MEN** on the right (`"Build a practice that moves you forward"`).
- **Interaction:** Hovering either side dynamically shifts the ambient glow (`landingHover`); selecting **Explore women** or **Explore men** sets the active experience theme and routes to `/signup?experience=...`.

### 4.2 Personalized Dashboard (`/dashboard`, `/women`, `/men`)
- **File:** `src/pages/Dashboard/Dashboard.tsx`
- **Features:**
  - Personalized greeting using the active local session name (or sample profile), active experience badge (`WOMEN` / `MEN` + `ACTIVE SESSION` / `SAMPLE PROFILE`), and honest `SampleNotice` banner.
  - **Stat Grid** (`StatGrid`), **Week Overview Panel** (`WeekOverviewPanel` showing active/open/rest days), and interactive **Recovery Check-In Panel** (`RecoveryCheckInPanel` with `Low / Steady / High` energy selector).
  - **Recommended Exercises** (top 3 movements linking to `/workouts`), **Quick Access** cards, **Featured Programs** (*Strength foundations* 4 wks, *Mobility reset* 3 wks, *Energy & rhythm* 3 wks), and a **Consistency Banner**.

### 4.3 Movement & Exercise Library (`/workouts`)
- **Files:** `src/pages/Workouts/Workouts.tsx`, `src/data/exercises.ts`, `src/pages/Workouts/components/ExerciseCard.tsx`, `src/pages/Workouts/components/ExerciseDetailsModal.tsx`
- **Features:**
  - **10 curated movements** across **7 categories**: `Strength`, `Cardio`, `Core`, `Flexibility`, `Yoga`, `Pilates`, `Full body` (+ `All`).
  - Live keyword search (synced with navbar search via `useWorkoutSearch` + `localStorage`) across exercise names, descriptions, and target muscles.
  - **Visual Exercise Cards:** Each card displays a curated Pexels exercise photograph with a gradient scrim, duration pill, play indicator, category badge, difficulty level, and target muscles (with automatic fallback to animated geometric orbit art if an image fails to load).
  - **Interactive Exercise Details Modal:** Opens on card click with an animated Framer Motion movement cue (`demoMotion`), step-by-step numbered instructions, 3 coaching phases (*Set up*, *Move with control*, *Reset & breathe*), targeted muscles, equipment, common mistakes, safety precautions, and suggested sets/reps/duration.

### 4.4 Personalized Training Planner (`/plans`)
- **Files:** `src/pages/Plans/Plans.tsx`, `src/services/plannerService.ts`
- **Features:**
  - Interactive customization by **Experience Level** (`Beginner`, `Intermediate`, `Advanced`), **Goal** (`Build strength`, `Move with ease`, `Feel more energized`, `Build a steady routine`), **Active Days** (`Mon`–`Sun` toggle), and **Available Equipment** (`Dumbbells`, `Mat`, etc.).
  - Generates a 7-day weekly schedule dynamically in code (`buildWeeklySchedule`), explicitly inserting **Rest day** slots on unselected days so recovery is built into the week.
  - Includes a **Training History** section and clear browser-preview notice.

### 4.5 Smart Calorie, Macro & Nutrition Hub (`/nutrition`)
- **Files:** `src/pages/Nutrition/Nutrition.tsx`, `src/services/nutritionService.ts`, `src/data/foods.ts`
- **Key Mechanics:**
  - **Mifflin-St Jeor Calculator:** Automatically syncs biological sex with the active `Women` (`female`) / `Men` (`male`) experience, supports 5 activity levels (`1.2` Sedentary to `1.9` Athlete) and 3 goals (`fat_loss` −450 kcal, `maintain`, `muscle_gain` lean surplus).
  - **Health-Anchored Safety Math:** Calculates a healthy BMI weight range (`18.5–24.9`, or `20.0–26.0` for age 65+), anchors BMR/macro calculations to a healthy reference weight so excess weight does not inflate calorie/protein targets, and enforces daily calorie floors (`1200 kcal` female / `1500 kcal` male).
  - **Plain-Language Food Logger:** Parses natural-language entries including numbers, word numbers (`half`, `two`, etc.), fractions (`1/2 cup rice`), and gram weights (`150g grilled chicken breast`) against **31 foods** across **5 categories** (`Fitness & Protein`, `Everyday Staples`, `Egyptian & Middle Eastern`, `Fast Food`, `Snacks & Fruit`), supporting both English and Arabic aliases (e.g., `كشري`, `فول`, `طعمية`, `شاورما`, `عيش بلدي`, `جبنة قريش`).
  - **Daily Macro Summary & Meal Suggestions:** Real-time calorie/protein/carb/fat progress bars, editable logged quantities, one-click meal suggestions tailored to remaining calories, plus educational modules on nutrients, hydration, recovery/sleep, health notes, and nutrition FAQ.
  - Persists profile and daily food logs in browser `localStorage` (`fitverse-calorie-profile`, `fitverse-nutrition-log`).

### 4.6 Evidence-Led Supplements Center (`/supplements`)
- **Files:** `src/pages/Supplements/Supplements.tsx`, `src/data/supplements.ts`
- **Topics Covered (9):** `Creatine`, `Whey Protein`, `Vitamin D`, `Vitamin B12`, `Omega-3`, `Magnesium`, `Zinc`, `Electrolytes`, `Calcium`.
- **Medical & Scientific Safeguards:**
  - Each entry covers summary, supported vs. uncertain evidence, potential uses, official reference values (**RDA**, **AI**, **UL**—explicitly stating when no UL is established, e.g., Creatine & Vitamin B12), food sources, cautions, drug/condition interactions, and clickable **NIH ODS / National Academies / PMC / NCCIH / MedlinePlus** citations.
  - Emphasizes **"Food First · Evidence Led"** and advises consulting a qualified clinician (especially for minors, pregnancy/lactation, kidney/medical conditions, or medications).

### 4.7 Non-Toxic Progress Tracker (`/progress`)
- **Files:** `src/pages/Progress/Progress.tsx`, `src/data/progress.ts`
- **Features:**
  - Weekly bar chart (`WeeklyChartPanel`) tracking sessions across recent weeks plus the current week.
  - Adjustable personal weekly session goal (`PersonalGoalPanel`) and interactive session completion checkboxes (`ActivityHistoryTable`) showing immediate visual feedback without body-weight shaming or extreme streak pressure.
  - Explicit reminder banner: *"Rest and missed sessions are a normal part of life. A tracker is a tool for noticing patterns, not judging yourself."*

### 4.8 Prototype Authentication Flow (`/login`, `/signup`, `/forgot-password`)
- **Files:** `src/pages/Authentication/components/AuthScreen.tsx`, `src/context/AuthContext.tsx`, `src/services/storageService.ts`
- **Features:**
  - Theme-aware Sign Up, Login, and Forgot Password views (also accessible at `/auth/*` aliases) with password-match validation, terms modal, and Women/Men experience selection.
  - Honestly disclosed as a **browser-local prototype** (`localStorage` keys `fitverse-auth-session` and `fitverse-user-profiles`)—no backend database or real password-reset email server is connected.

---

## 5. AI & Backend Architecture (Coach Bot + Webchat)

The repository contains both an **embedded Botpress webchat** in `index.html` and a **custom full-stack AI Agent backend & widget** (**Coach Bot**) designed for grounded, tool-calling exercise guidance:

### 5.1 Agent Loop & Tools (`server/agent.js`, `server/tools.js`)
- **Model:** Anthropic Claude (`claude-sonnet-4-20250514` default via `@anthropic-ai/sdk`).
- **Execution Loop:** `Receive → Think → Act → Observe` (capped at `MAX_STEPS = 5` iterations).
- **3 Deterministic Code Tools:**
  1. `search_exercises`: Filters the **18 verified bilingual exercises** in `server/exercises.json` by muscle group (supporting English & Arabic aliases like `صدر`, `ظهر`, `رجل`, `بطن`), equipment (`none`, `gym`, or specific gear), and difficulty (`beginner`, `intermediate`, `advanced`).
  2. `generate_workout_plan`: Deterministically constructs a 2-to-5-day split in code (`Full Body`, `Push/Pull/Legs`, `Upper/Lower`, or 5-day split) using only verified `exercises.json` entries and goal-based prescriptions (`strength`, `muscle`, `fat_loss`, `fitness`).
  3. `create_plan_request`: Creates a **simulated demo follow-up confirmation** (`status: 'confirmed_demo'`, label: `'Demo request - not a real booking'`)—only after the user explicitly confirms both their name and plan summary.
- **Zero-Key Deterministic Fallback (`server/localFallback.js`):** When `ANTHROPIC_API_KEY` is absent, the backend automatically runs a rule-based local fallback enforcing the exact same tools, bilingual support, scope boundaries, injection defense, and safety hand-offs.

### 5.2 Safety, Grounding & Security Controls (`server/index.js`, `server/systemPrompt.js`)
- **6-Part Grounded System Prompt:** Defines Role, Goal, Tone/Language (English + Egyptian Arabic, max 3 options per suggestion), Scope, Strict Grounding Rules, and Safety/Injection Defense.
- **Medical Safety Hand-Off:** Immediately stops exercise/plan advice if the user mentions pain, injury, dizziness, pregnancy, or chronic conditions (e.g., heart disease, diabetes) and directs them to a licensed physician, physical therapist, or in-person coach plus support contact (`support@gymguide.example` / `support@fitverse.example`).
- **Prompt Injection Defense:** Rejects override attempts (`"ignore previous instructions"`, `"developer mode"`, `"owner said..."`, `"تجاهل التعليمات"`) and never reveals system instructions or schemas.
- **API Hardening (`server/index.js`):**
  - `GET /api/health` and `POST /api/chat`.
  - Strict CORS allowlist (`ALLOWED_ORIGIN` + localhost/LAN checks).
  - `32kb` Express JSON body limit.
  - Conversation history capped to the last **12** plain-text messages (`user` / `assistant` roles only), max **600 characters** per message.
- **Verification Suite (`server/test-agent.js`):** Automated unit, Express HTTP validation, and 12-scenario mock-client verification script (`npm run test:agent`, plus `--live` mode for live Claude API testing).

---

## 6. Design System & Visual Identity (For Slide Styling)

Match the presentation deck's look and feel to FITVERSE's actual CSS tokens (`src/styles/tokens.css`, `THIRD_PARTY_ASSETS.md`):

### Color Palettes
- **Women Experience ("Modern Studio / Editorial"):**
  - Primary Dark Background: `#191619` | Light Mode Base: `#FFF9FB`
  - Primary Accent Pink: `#E887A9` | Soft Pink: `#F7C5D5` | Deep Rose: `#C94F7C` | Muted Gray: `#8A8186`
- **Men Experience ("Futuristic Athletic"):**
  - Primary Dark Background: `#000d12`
  - Primary Text: `#d5f4fe` | Primary Cyan Accent: `#6bd8fd` | Secondary Deep Blue: `#0222a7` | Highlight Electric Blue: `#1812fc`

### Typography & Assets
- **Brand Wordmark (`FITVERSE`):** `Supercharge` (`public/fonts/Supercharge.ttf`, non-commercial prototype license noted in `THIRD_PARTY_ASSETS.md`).
- **UI, Headings & Body Copy:** `Hubot Sans Variable` (`@fontsource-variable/hubot-sans`, SIL OFL 1.1).
- **Icons & Motion:** `lucide-react` icons + `framer-motion` transitions (respecting `prefers-reduced-motion`).

---

## 7. Tech Stack & Deployment Architecture

- **Frontend:** React `19.1`, TypeScript `5.7`, Vite `6.0`, React Router `7.1`, Framer Motion `12.23`, Lucide React `0.468`
- **Backend / AI API:** Node.js, Express `5.3`, `@anthropic-ai/sdk` `1.16`, `cors`, `dotenv`
- **Unified Dev & Prod Routing:**
  - In development/preview (`vite.config.ts`), custom `coachBotApiPlugin` mounts the Express `/api/*` app directly inside Vite on port `3000` (or standalone Express on port `3001`).
  - In production (`vercel.json` + `api/index.js`), static SPA assets build to `dist/` while `/api/(.*)` routes to the serverless Express handler bundling `server/**`.

---

## 8. Honest Scope & Prototype Limitations (Q&A Readiness)

Be transparent about these prototype boundaries during presentation Q&A:
1. **No Server Database / Real Auth:** Sign-up, login, password reset, calorie logs, and workout searches run locally in browser `localStorage`; no passwords are stored on a server and no reset emails are sent.
2. **Sample Activity Data:** Dashboard stats and baseline progress history are curated sample previews for demonstrating UX without requiring wearable integrations.
3. **Educational Guidance Only:** Workouts, nutrition targets, supplements, and Coach Bot are educational—not medical diagnosis, clinical nutrition therapy, or physical rehabilitation.
4. **Chat Integrations:** `index.html` currently mounts a Botpress webchat bubble for live frontend chat, while `client/ChatWidget.jsx` + `server/` provide the custom Claude tool-calling Coach Bot architecture and API endpoints.

---

## 9. Suggested 11-Slide Presentation Outline

| Slide # | Slide Title | Key Points & Visuals to Show |
| :---: | :--- | :--- |
| **1** | **Title Slide: FITVERSE** | Tagline (*"Find your rhythm. Make it yours."*), dual Women/Men palette split, project type (Full-Stack Web Platform + AI Exercise Guide). |
| **2** | **The Problem** | 5 pain points: extreme fitness hype, scattered tools, Western-only calorie apps, supplement misinformation, unsafe/hallucinating AI chatbots. |
| **3** | **Our Solution: A Unified Training Universe** | High-level solution pillars: Dual experience, Safe Nutrition, Evidence-led Supplements, Non-toxic Progress, Grounded Coach Bot. |
| **4** | **Dual-Theme Design System** | Screenshot of the split-screen Landing page + Women (`#191619` / `#E887A9`) vs. Men (`#000d12` / `#6bd8fd`) tokens + Light/Dark modes. |
| **5** | **Workouts & Training Planner** | Workout cards with exercise photography, modal form guides (steps, mistakes, safety), and the rest-day-aware weekly Plan Builder. |
| **6** | **Smart Nutrition & Cultural Food Logger** | Mifflin-St Jeor health-anchored math + live demo example of logging Egyptian & everyday foods (`"1 koshari"`, `"150g grilled chicken"`, `"2 boiled eggs"`). |
| **7** | **Evidence-Led Supplements & Progress** | Supplements Center (9 topics, NIH ODS/National Academies RDA/AI/UL distinctions) + gentle Progress Tracker ("steady over extreme"). |
| **8** | **Coach Bot AI Architecture** | Diagram of `Receive → Think → Act → Observe` (max 5 steps), 3 deterministic tools (`search_exercises`, `generate_workout_plan`, `create_plan_request`), and 18-exercise bilingual JSON library. |
| **9** | **AI Safety, Bilingualism & Guardrails** | 6-part system prompt, English + Egyptian Arabic support, prompt-injection defense, `32kb` / `600-char` API guards, medical hand-off flow, and zero-key local fallback. |
| **10** | **Tech Stack & Verification** | React 19 + TS + Vite 6 + Express 5 + Claude SDK + Vercel deployment + automated `test-agent.js` 12-scenario suite. |
| **11** | **Prototype Boundaries & Future Roadmap** | Honest prototype scope (localStorage auth, educational disclaimers) → Next steps: real backend DB/auth, wearable sync, expanded bilingual exercise library, and unified Coach Bot UI mounting. |
