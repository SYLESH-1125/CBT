# CBT — Computer Based Test Platform

**Browser-native exam simulation** for students — timed MCQs, institutional UX, and one-click **Vercel** deploy. Part of the **DYNAMITE Suite** alongside [DEEP-FAKE-BOT](https://github.com/SYLESH-1125/DEEP-FAKE-BOT).

[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-97%25-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Live Demo](https://img.shields.io/badge/Demo-Vercel-D4AF37?style=flat-square&logo=vercel)](https://cbt-c5pxwxn3v-sylesh-pavendans-projects.vercel.app/)

---

## Architecture

![CBT platform architecture](docs/architecture.svg)

## Exam flow

![CBT user flow](docs/flow.svg)

## Sample UI

![CBT exam interface mockup](docs/ui-mockup.svg)

---

## About

CBT moves paper-based assessments to a **modern web experience** — structured navigation, multiple-choice items, and responsive layout for lab and home use.

Ideal for:
- College internal assessments  
- Practice GATE / aptitude drills  
- Hackathon demo deployments  

---

## Features

| Feature | Detail |
|---------|--------|
| Exam shell | Full-screen CBT-style navigation |
| MCQ engine | Single/multi select with review flags |
| Timer | Section-aware countdown (configurable) |
| Responsive | Desktop + tablet layouts |
| Deploy | Vercel-ready `next.config.mjs` |

---

## Tech stack

| Technology | Purpose |
|------------|---------|
| Next.js | App Router, SSR/SSG |
| TypeScript | Type-safe components |
| React | UI layer |
| Tailwind CSS | Styling |
| Vercel | Production hosting |

---

## Quick start

```bash
git clone https://github.com/SYLESH-1125/MENTAL-ASSITANT-WITH-DEEPFAKE.git
cd MENTAL-ASSITANT-WITH-DEEPFAKE
npm install
npm run dev
```

Open **http://localhost:3000**

### Production build

```bash
npm run build
npm start
```

---

## Folder structure

```
app/           # Routes & layouts
components/    # Exam UI building blocks
hooks/         # React hooks
lib/           # Utilities
public/        # Static assets
styles/        # Global CSS
```

---

## Related project

**DYNAMITE THERAPY** — AI talking-video generator with deepfake-style animation:  
[github.com/SYLESH-1125/DEEP-FAKE-BOT](https://github.com/SYLESH-1125/DEEP-FAKE-BOT)

---

## Author

**Sylesh Pavendan** · Team DYNAMITE · [GitHub @SYLESH-1125](https://github.com/SYLESH-1125)

## License

MIT
