<div align="center">
  <h1>⚡ FlowMind AI</h1>
  <p><strong>Neuro-Adaptive Planning & Stamina Protection Suite</strong></p>
  <p>
    <a href="https://ai.studio/apps/c182cffe-0f0f-4453-91a1-02ed5dd079e7">
      <img src="https://img.shields.io/badge/Google_AI_Studio-Live_Demo-4285F4?style=for-the-badge&logo=google&logoColor=white" />
    </a>
    <img src="https://img.shields.io/badge/Gemini_2.5_Flash-Powered-EA4335?style=for-the-badge&logo=google&logoColor=white" />
    <img src="https://img.shields.io/badge/Google_Cloud_Run-Deployed-34A853?style=for-the-badge&logo=googlecloud&logoColor=white" />
  </p>
  <p><em>Google AI Studio Hackathon 2026 — "The Last-Minute Life Saver"</em></p>
</div>

---

## What is FlowMind AI?

FlowMind AI is an **AI-powered productivity companion** that proactively prevents missed deadlines. Instead of passive reminders you dismiss, it deploys **three Gemini-powered agents** that plan your work, rescue missed blocks in real time, and coach you on cognitive burnout.

Built for the **Google AI Studio Hackathon 2026** under the problem statement: **"The Last-Minute Life Saver."**

---

## 🤖 The 3-Agent System

| Agent | Trigger | What It Does |
|---|---|---|
| **Planner & Prioritizer** | New task submitted | Deconstructs vague goals into day-offset focus blocks using Gemini structured output. Returns priority score (0–100), risk score (0–100), and recommended first action. |
| **Deadline Rescue Agent** | Block marked as missed | Recalculates remaining effort, shifts non-essential tasks, and injects afternoon rescue slots automatically. |
| **Coach Agent** | After every key action | Generates daily productivity score, burnout risk index (0–100), and 3–4 behavioral recommendations based on completed sessions. |

All agents use **`@google/genai` structured output with JSON schema** for deterministic, type-safe responses. Each has a smart fallback when the API key is unavailable.

---

## ✨ Key Features

- **🧠 Recursive Goal Deconstruction** — Gemini breaks any goal into 25–30 min focus blocks distributed across available days
- **🚨 Deadline Rescue Mode** — One click on "Skip/Missed" triggers real-time AI rescheduling
- **📊 Burnout Risk Index** — Live fatigue monitoring with automatic recovery buffer suggestions
- **⏱️ Focus Timer** — 25-min Pomodoro sessions with completion tracking feeding the Coach Agent
- **📋 Full B2B Website** — 10 pages: Home, Services, Pricing, Case Studies, About, Resources, Contact, Features, Use Cases, Audit
- **🔍 Complete SEO Stack** — Dynamic JSON-LD schemas, OG/Twitter cards, canonical URLs, sitemap.xml (10 pages), robots.txt, llms.txt
- **🎯 Exit-Intent Lead Capture** — Mouse-leave modal with email capture and playbook download simulation

---

## 🛠️ Tech Stack

**Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, Lucide React, GSAP, OGL (WebGL)

**Backend:** Node.js, Express, TypeScript (tsx)

**AI:** `@google/genai` v2.4, Gemini 2.5 Flash, JSON schema structured output

**Infrastructure:** Google Cloud Run, Google AI Studio

---

## 🚀 Run Locally

**Prerequisites:** Node.js 18+, a Gemini API key

```bash
# 1. Install dependencies
npm install

# 2. Set your API key
cp .env.example .env.local
# Edit .env.local → GEMINI_API_KEY=your_key_here

# 3. Start the dev server
npm run dev
```

Open http://localhost:3000

> **No API key?** The app runs in smart fallback mode — all three agents use deterministic mock responses so every feature still works.

---

## 📦 Deploy to Google Cloud Run

```bash
# Build for production
npm run build

# Test the production build locally
npm start

# Deploy to Cloud Run
gcloud run deploy flowmind-ai \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_key_here
```

Full guide: https://ai.google.dev/gemini-api/docs/aistudio-deploying

---

## 📁 Project Structure

```
├── index.html              # SEO: 4× JSON-LD schemas, OG/Twitter tags, canonical
├── server.ts               # Express API + robots.txt, sitemap.xml, llms.txt
├── src/
│   ├── App.tsx             # Main app: 14-tab SPA, timer, exit-intent, dynamic SEO
│   ├── types.ts            # Shared TypeScript interfaces
│   ├── server/
│   │   ├── ai.ts           # 3 Gemini agents with JSON schemas + smart fallbacks
│   │   └── db.ts           # In-memory data layer (Tasks, Schedule, Focus, Insights)
│   └── components/
│       ├── AIHome.tsx      # Brand homepage with hero, differentiators, testimonials
│       ├── AISolutions.tsx # Services + Pricing (3 tiers)
│       ├── AICaseStudies.tsx
│       ├── AIAbout.tsx     # Mission, vision, ICP descriptions
│       ├── AIResources.tsx # Blog (Article schema), FAQ, live GA4 simulator
│       ├── AIContact.tsx   # Lead capture + demo booking
│       ├── AIFeaturesBreakdown.tsx
│       ├── AIUseCases.tsx  # Role-segmented templates
│       ├── AIForesightAudit.tsx  # Interactive compliance checker
│       ├── BrandHero.tsx   # Interactive sandbox widget
│       ├── Aurora.tsx      # WebGL background effect
│       ├── ReflectiveCard.tsx
│       ├── StaggeredMenu.tsx
│       └── GradientText.tsx
```

---

## 🔗 Links

| Resource | URL |
|---|---|
| AI Studio App | https://ai.studio/apps/c182cffe-0f0f-4453-91a1-02ed5dd079e7 |
| Deployed App | *(add Cloud Run URL here)* |
| Project Doc | *(add Google Doc URL here)* |

---

<div align="center">
  <p>Built with ❤️ using <strong>Google Gemini 2.5 Flash</strong> + <strong>Google AI Studio</strong></p>
  <p><sub>© 2026 FlowMind AI Corporation</sub></p>
</div>
