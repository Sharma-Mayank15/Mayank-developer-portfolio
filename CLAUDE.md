# CLAUDE.md — Mayank Sharma's portfolio

Context for any Claude session working in this repo: who Mayank is, how he wants to be positioned, and how the site is built.

## Positioning (read first)

- Present Mayank as an **AI-focused software engineer**, not "a frontend developer". Lead with applied AI (computer vision, LLMs/RAG, deep RL, agentic/AI-native workflows). React/TypeScript is how the AI reaches users ("product engineering"), not the headline.
- Keep facts honest. His title on the site is **Associate Software Engineer, AI** at Ditstek (his choice, Dec 2026; the résumé says "Software Engineer"). Don't change the title or invent AI work at Ditstek beyond Guardian Lens (which he created) and the internal AI agents listed below.
- **Never name client products** (the résumé doesn't). Describe them by domain and region only, e.g. "Security workforce management (US client)".
- **No em dashes or en dashes in any visitor-facing copy** (the owner reads them as AI-written). Use commas, colons, full stops, "to" for ranges, or a middle dot for labels.
- The hero stat reads "3+ years building software and AI" (counting from his first projects in 2023). His professional employment is 1+ year (Ditstek, Aug 2025 to present); never state 3+ years of professional or production experience.
- Tone: confident, specific, metric-driven. Don't write "passionate self-taught developer" filler.

## Profile (source of truth: latest résumé, Aug 2026)

**Mayank Sharma**, Chandigarh, India (IST)
- Email: Mayankaryan309@gmail.com · Phone: +91 7528857335
- GitHub: https://github.com/Sharma-Mayank15 · LinkedIn: https://www.linkedin.com/in/mayank-sharma15/
- LeetCode: https://leetcode.com/u/Mayank_1511/ · Live site: https://mayanksharma.is-a.dev
- Résumé: served from `public/Mayank_Sharma_Resume.pdf` (the Dec 2026 version: Local LLM & Agent Stack, Agentic AI, no client names). Replace that file and bump the `?v=` date in `personalData.resume` to update it site-wide.

### Experience
**Ditstek Innovations** (offshore software development firm, Mohali, https://www.ditstek.com)
Associate Software Engineer, AI, **Aug 2025 – Present**
- **Security workforce management** (US client; never name the product), built with React, TypeScript, Redux and Socket.IO. Real-time dispatch status, guard tour tracking and call management from live Socket.IO streams. REST integration with loading, error and empty states. Cut re-renders with React.memo, useMemo and useCallback.
- **Health & wellness platform** (Spain-based client; never name the product), built with React, TypeScript, RTK Query, MongoDB and Stripe. Role-based dashboards for Admin, Coach and Client, Stripe payments, and RTK Query caching and invalidation.
- **Agentic AI (internal tooling):** built and maintains the AI agents used by the frontend engineering team, and contributed to the company initiative to run AI agents locally on organization machines.
- Git PR workflow with code reviews and Chrome DevTools; uses Claude Code daily.

### Projects (AI first)
1. **Guardian Lens**, an AI-powered workplace safety platform. Organisation-level Ditstek project: **never link or publish its source**; the site shows no Source button for it. Stack: Python, YOLO, ONNX Runtime, OpenCV, FastAPI, React, PostgreSQL, Docker. He trained and enhanced local YOLO models for domain-specific safety detection (PPE, zones) from CCTV/IP streams, and built the edge pipeline: OpenCV + ONNX Runtime → deterministic safety rules → human-in-the-loop verification → FastAPI + PostgreSQL.
2. **RAG Resume Screener** (shown without its old "SmartResume" name), a RAG-based LLM resume screening and evaluation system. Repo: https://github.com/Sharma-Mayank15/SmartResume-AI-Screener. Stack: FastAPI, LangChain, OpenAI API, Docker. Prompt workflows and LLM evaluation reach **90%+ screening accuracy**; Dockerized CI/CD.
3. **IntelliTraffic**, adaptive traffic signal control with deep RL. Repo: https://github.com/Sharma-Mayank15/IntelliTraffic-Adaptive-Traffic-Signal-Control-using-Deep-Reinforcement-Learning. Stack: Python, Keras, SUMO, TraCI, DQN. **−35% wait time** and **+28% convergence** from reward tuning.
4. **Local AI Stack & Dashboard** (personal, no public repo). Qwen 3.5 9B (GGUF Q4_K_M) via Ollama/llama.cpp on a 16 GB MacBook GPU at 22 to 26 tok/s; Python dashboard with chat, saved chats synced across devices, analytics (tokens, speed, latency, devices, money saved vs paid APIs) and live system health; phone access anywhere over Tailscale with password auth; local RAG chatbot and multi-model router (Qwen, Nemotron); VS Code via Continue. Never publish its Tailscale/LAN IPs or password details. Rendered with the looping `router-demo.jsx` instead of a 3D story.
- Older builds: AI Mental Health Assistant (FastAPI + OpenAI), Order Processing API (Node/Express/MySQL), User Auth API (FastAPI/PostgreSQL/JWT).

### Research, certifications, education
- Paper: *"Unlocking the Power of Generative Pre-Training"* (GPT-3-based conversational AI framework), ICCMST 2024, Taylor & Francis. URL is in `utils/data/skills.js` (`research.url`).
- Certifications:
  - Anthropic Academy: Claude Code, Claude API, MCP, Agent Skills, Subagents
  - Google: Generative AI, Google Cloud AI, Vertex AI, LLMs
  - Oracle: OCI 2025 AI Foundations Associate
  - IBM: Python
  - NPTEL IIT Kharagpur: Gold Medal in IoT
- Education:
  - B.E. Computer Science, Chandigarh University, 2021–2025, CGPA 7.22
  - Class XII (CBSE), I.S Dev Samaj School, 2020–21

### Skills
- AI/ML: LLM apps, RAG, LangChain, OpenAI API, Claude API, MCP, prompt engineering, LLM evaluation, YOLO, ONNX Runtime, OpenCV, Keras, DQN, Vertex AI
- Product: React, TypeScript, Redux Toolkit, RTK Query, Socket.IO, Next.js, Tailwind
- Backend/data: Node, Express, FastAPI, Flask, PostgreSQL, MongoDB, MySQL
- Tooling: Git, Docker, Claude Code, Vercel, AWS basics, Python, Java, C++

## Codebase

- **Next.js 15 (App Router), React 19, Tailwind CSS 3.3, SCSS.** JavaScript, no TypeScript. Deployed on Vercel.
- Run: `npm run dev` (dev) · `npm run build && npm start` (prod check). Lint is skipped during builds.
- **All content lives in `utils/data/`**. To update the site, edit data rather than components:
  - `personal-data.js`: identity, links, summary, hero stats
  - `experience.js`: jobs (with nested client `products`) and education
  - `projects-data.js`: `featuredProjects` (each has a `visual` key: `cctv` | `rag` | `traffic`) and `otherProjects`
  - `skills.js`: skill groups, marquee, research paper, certifications
- Page sections are in `app/components/sections/`, in order: hero → about (bento) → projects → experience → skills → contact. `project-visuals.jsx` holds pure-SVG animated illustrations; their keyframes live in `app/css/globals.scss`.
- Shared primitives are in `app/components/ui.jsx` (`Reveal`, `Spotlight`, `SectionHeading`, `LocalTime`, `CopyEmail`). Also present: a ⌘K / Ctrl+K command palette (`command-palette.jsx`) and a floating nav that highlights the active section (`navbar.jsx`, whose `NAV_LINKS` the palette reuses).
- **Hero "AI wire":** `utils/ai-news.js` fetches the day's top AI/tech stories from the public Hacker News Algolia API on the server (keyword filter, cached 30 min; the home page uses `revalidate = 1800`). `ai-wire.jsx` renders them. If the API is down the card simply doesn't render.
- **Project media, one format per project so they don't look alike** (routing in `stories/index.jsx`): Guardian Lens uses `scroll-story.jsx`, an **autoplaying** 3D exploded view, one screen tall, with a chapter bar (click to jump, hover or pause to hold), played flat on phones. The RAG screener and IntelliTraffic use `video-story.jsx`: the SVG loops from `project-visuals.jsx` in a player frame with captions and a focus box (content in `stories/videos.jsx`). The local AI project uses `router-demo.jsx` in its card. Every player has play/pause and a 0.5× to 2× speed button. It used to be pinned and scroll-driven, which confused visitors whose page "stopped moving"; do not bring back scroll-pinning or wheel throttling (the old `paced-scroll.jsx` was removed for the same reason).
- **Certificate wall:** `certificate-wall.jsx` in the Stack section shows the real certificate images (`public/certificates/*.jpg`, data in `utils/data/certificates.js`) as two rows drifting on a tilted 3D plane that pauses and flattens on hover/focus, plus a Pause motion button. Clicking opens a full-screen viewer (grows out of the card, prev/next, arrow keys, swipe, thumbnails, Verify credential link). Reduced motion: static scrollable rows. To add a certificate, add the image and one data entry. Certificates without an image stay in the `certifications` cards under "Also certified".
- **Docking navbar** (`navbar.jsx`, styles `.site-nav` in globals.scss): a floating glass pill at the top of the page; once scrolled it stretches into a full-width bar, the name glides to the left corner, search to the right, and an "AI & Software Engineer" tag slides out on lg screens.
- **Badge cabinet** (`app/components/sections/badge-cabinet.jsx`, data `utils/data/badges.js`, images `public/badges/<group>/*.png`): tabs for Claude Academy, LeetCode and GitHub inside the Stack section, under the certificates. Badges pop in, float, tilt to the pointer with a foil shine masked to their shape, and open a viewer where they spin in over a burst with a link to the public badge or profile. Images must be transparent PNGs (the mask uses them). No counts anywhere.
- **Scroll features:** `experience-timeline.jsx` (timeline rail), `hero-parallax.jsx`, `scroll-progress.jsx`. These are pure functions of scroll position, animate only transform/opacity, and fall back to static content under `prefers-reduced-motion` or without JS.
- **Design system:**
  - Colors: near-black `ink-*` surfaces, `fg` text tokens, a single `signal` accent (#ff6b2c, safety orange), and `ok` green for live/success states.
  - Fonts: Geist (sans), Geist Mono (labels/eyebrows), Instrument Serif italic (emphasis words).
  - Tokens are in `tailwind.config.js`; component classes (`card`, `chip`, `btn-primary`, `btn-ghost`, `eyebrow`, `container-page`) are in `globals.scss`.
  - Keep one accent color and avoid purple/pink gradients.
- **Contact form:** `app/api/contact/route.js` emails every message to his Gmail via Nodemailer (primary, with reply-to set to the sender) and optionally pings Telegram. It succeeds if either channel delivers. It needs `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `EMAIL_ADDRESS` and `GMAIL_PASSKEY` in `.env` (gitignored). **Never commit real values**; `.env.example` must stay blank.
