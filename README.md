# PrepNova

[![Live Demo](https://img.shields.io/badge/Live%20Demo-prepnova--psi.vercel.app-22c55e?style=for-the-badge)](https://prepnova-psi.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Gemini](https://img.shields.io/badge/Google%20Gemini-AI-8e75b2?style=flat-square&logo=googlegemini&logoColor=white)

AI-powered interview preparation platform. Practice mock interviews with a voice AI interviewer, get structured feedback on your answers, solve coding problems in a built-in editor, and sharpen your aptitude with logical-reasoning questions.

## Features

- **AI voice mock interviews** — generate an interview for a role, level, tech stack, and question count, then take it as a real voice conversation powered by [Vapi](https://vapi.ai)
- **Structured AI feedback** — after an interview, Google Gemini scores the transcript across categories (communication, technical knowledge, problem solving, and more) with strengths and areas for improvement
- **Coding practice** — Monaco-based code editor with multiple languages (JavaScript, Python, Java, C++), starter code per question, and in-browser execution via the Piston API
- **Logical reasoning prep** — curated aptitude/reasoning questions with instant answer checking and explanations
- **Landing + dashboard** — marketing landing page and a home dashboard linking into each practice mode

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui-style components (Radix), Lucide icons, Sonner toasts |
| Voice AI | Vapi Web SDK (`@vapi-ai/web`) |
| LLM | Google Gemini via Vercel AI SDK (`ai` + `@ai-sdk/google`) |
| Code editor | Monaco Editor (`@monaco-editor/react`), Piston API for execution |
| Forms / validation | React Hook Form + Zod |
| Deployment | Render (`render.yaml`) |

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Google AI Studio](https://aistudio.google.com) API key (Gemini)
- A [Vapi](https://vapi.ai) account with a public web token (the interview-generation assistant is defined in code; no dashboard workflow is needed)

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Aarush1357/PrepNova.git
   cd PrepNova
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file and fill in your keys:

   ```bash
   cp .env.example .env.local
   ```

   See [Environment Variables](#environment-variables) below.

4. Run the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server (Turbopack) |
| `npm run build` | Production build (includes type checking and lint) |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

## Environment Variables

Copy [.env.example](.env.example) to `.env.local` and fill in:

| Variable | Required | Purpose |
| --- | --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Yes | Gemini API key used server-side to generate interview questions and feedback |
| `NEXT_PUBLIC_VAPI_WEB_TOKEN` | Yes | Vapi public web token used by the browser voice client |
| `OPENAI_API_KEY` | No | Only referenced by the legacy code in `pages/server.js`; not needed for the Next.js app |
| `NEXT_PUBLIC_FIREBASE_*` (6 vars) | For auth | Firebase web app config used by the browser sign-in/up pages |
| `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY` | For auth | Firebase Admin service-account credentials (server-side secret) used for session cookies and Firestore reads/writes |

Never commit a real `.env.local` file or API keys. `.env*` files are git-ignored, with `.env.example` as the only exception.

## Project Structure

```text
PrepNova/
├── app/                        # Next.js App Router
│   ├── (root)/                 # Landing page, home, interview + feedback pages
│   ├── api/vapi/generate/      # API route: generate interview questions (Gemini)
│   ├── code/                   # Coding practice routes
│   ├── CodeEditor/             # Monaco editor, language selector, output panel
│   └── logical_reasoning/      # Logical reasoning practice routes
├── components/                 # Agent (voice interview), cards, UI primitives
├── constants/                  # Interviewer prompt, feedback schema, sample data
├── lib/
│   ├── actions/                # Server actions (feedback generation, auth)
│   ├── vapi.sdk.ts             # Vapi client setup
│   └── utils.ts                # Shared helpers
├── public/                     # Images, covers, icons
├── types/                      # Global TypeScript types
├── pages/, App.jsx, main.jsx   # Legacy Vite/React-Router app (see note below)
└── render.yaml                 # Render deployment config
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page |
| `/home` | Dashboard with practice modes |
| `/interview` | Generate a new voice mock interview |
| `/interview/[id]` | Take a saved interview |
| `/interview/[id]/feedback` | Feedback report for an interview |
| `/code` | Coding question list |
| `/code/[id]` | Coding question with editor |
| `/logical_reasoning` | Logical reasoning question list |
| `/logical_reasoning/[id]` | Logical reasoning question |
| `/sign-in` | Sign in |
| `/sign-up` | Create an account |

## Deployment

The repo includes a [Render](https://render.com) blueprint (`render.yaml`): `npm install && npm run build`, then `npm start`. Set `GOOGLE_GENERATIVE_AI_API_KEY` and `NEXT_PUBLIC_VAPI_WEB_TOKEN` in the Render dashboard (they are declared with `sync: false` so Render prompts for them).

## Current Status / Known Limitations

- **Auth and saved interviews need a Firebase project.** Email/password auth (Firebase Auth + httpOnly session cookie), saved interviews, and saved feedback are implemented against Firestore (`users`, `interviews`, `feedback` collections), but they only activate once the `NEXT_PUBLIC_FIREBASE_*` and `FIREBASE_*` variables from `.env.example` are set. Without them the app still runs: sign-in pages show a "not configured" notice and interviews/feedback are generated but not saved. To set up: create a Firebase project, enable Email/Password sign-in, create a Firestore database, register a web app for the public config, and generate a service-account key for the Admin variables.
- **Legacy code:** `pages/`, `App.jsx`, `main.jsx`, and `index.css` are from an earlier Vite + React Router version of the app. They are excluded from the Next.js build via `pageExtensions` in `next.config.ts` and kept for reference; moving them into a `legacy/` folder (or deleting them) is a planned cleanup.
- There are no automated tests yet.
