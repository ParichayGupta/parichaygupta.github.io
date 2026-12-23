# portfolio-web

Personal portfolio for **Parichay Gupta** (`Full Stack Engineer / SDE`), built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion (`motion/react`)**, and **`react-icons`**.

## Features

- Single typed content source of truth in `src/data/profile.ts`
- Class-based dark/light theme (`@custom-variant dark`) synced with system preference, persisted in `localStorage`, zero initial flash, and View Transitions API circular reveal
- Playful colorful studio-desk aesthetic inspired by `jackiehu.design`
- Global UX: rainbow scroll progress bar, aurora cursor spotlight, magnetic buttons, `Ctrl/Cmd+K` command palette, route transitions, playful 404, and static one-screen **Recruiter Mode**
- Pages: Home (`/`), Skills (`/skills`), Experience (`/experience`), Projects (`/projects`), About (`/about`), Contact (`/contact`)

## Setup & Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build, typecheck & test:

```bash
npm run typecheck
npm test
npm run build
npm start
```

## TODOs

- Place your public resume PDF (without phone/home address) at `public/resume.pdf`
- Add Facebook URL in `src/data/profile.ts` if desired
- Add GitHub repository / demo video URLs for personal projects in `src/data/profile.ts`
- Set `NEXT_PUBLIC_API_URL` in `.env.local` (or hosting env) to your deployed `portfolio-api` URL
