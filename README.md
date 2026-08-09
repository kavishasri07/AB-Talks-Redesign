# ABTalks — Redesign

Landing page + personalized dashboard redesign for [ABTalks](https://www.abtalks.in), built for the ABTalks Vibe Code Hackathon.

**Live Deployment** https://ab-talks-redesign-snowy.vercel.app/

**AI usage log:** [PROMPTS.md](./PROMPTS.md)

## What this is

Consistency beats intensity — so the design makes that visible with a streak heatmap that starts empty and fills in as you build, used on both the landing page and dashboard. New accounts get an honest empty state, not fake stats.

## Features

- Landing page — hero, stats, tracks, testimonials
- Dashboard — progress, streak heatmap, continue-watching, recommendations, activity
- Stage switcher (New / Active / Long-term) to demo progressive personalization without a real backend
- Actions persist across reloads
- Fully responsive, including mobile bottom nav

## Tech stack

Plain HTML/CSS/JS, no build step. Fonts: Space Grotesk, Inter, JetBrains Mono.

## Route Map

| Route | Page | Description |
|---|---|---|
| `/` | Landing Page | Main AB-Talks landing page |
| `/dashboard/` | Dashboard | Personalized dashboard and progress |
| `/day/12/` | Day 12 | Day-specific experience |

## Running locally

```bash
git clone https://github.com/kavishasri07/AB-Talks-Redesign.git
cd AB-Talks-Redesign
npx serve .
```


## Credits

Kuku Coders, built with Claude (Anthropic) — see [PROMPTS.md](./PROMPTS.md).