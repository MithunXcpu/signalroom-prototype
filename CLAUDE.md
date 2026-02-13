# CLAUDE.md — SignalRoom Prototype

## What This Is
AI-powered call intelligence platform prototype for analyzing sales calls, surfacing insights, and coaching reps.

## Tech Stack
- Next.js 16, React 19, TypeScript
- Tailwind CSS v4 (**NEVER** use custom `*` CSS reset or arbitrary bracket values like `bg-[#hex]`)
- Lucide React for icons
- react-youtube for embedded video/call playback

## Key Architecture

### Routes (`src/app/`)
- `/` — Main landing/dashboard page
- `/contact` — Contact form (Formspree)

### Components
- No dedicated `src/components/` or `src/lib/` directories; all components and logic are co-located within route files

## Commands
```bash
npm run dev
npm run build
npm run lint
```

## Conventions
- Accent color: sky (`--color-primary`)
- Dark theme throughout
- Formspree for /contact page (needs form ID — currently placeholder `xplaceholder`)
- Lightweight prototype — single-page architecture with all UI in the root page
- YouTube embed integration for call playback via react-youtube
