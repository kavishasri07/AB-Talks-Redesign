# PROMPTS.md — AI usage disclosure

**Tool:** Claude (Anthropic), web chat, frontend-design skill enabled.
**Builder:** Kavisha Srivastava

## 1. Brief
Uploaded a full ABTalks redesign spec (auth, dashboard, talk pages, empty states, full responsiveness — ~18 sections). Scope was too large for one pass, so I had Claude ask where to start instead of guessing. Chose: Landing + Dashboard, extending my real ABTalks site.

## 2. Grounding
Gave Claude `abtalks.in` to pull real brand context (track names, member/project stats). It intentionally did not copy the site's real testimonials/photos/logo — wrote original placeholder content instead to avoid misattribution.

## 3. Build
Claude proposed the design: a streak heatmap as the signature element (empty on landing, fills in on dashboard), with a Space Grotesk / Inter / JetBrains Mono type system. Built the AB-Talks redesign with a landing page and dashboard, including a “journey stage” switcher (New/Active/Long-term) to demonstrate progressive personalization. Used browser `localStorage` so demo actions persist across page reloads.

## 4. Mobile pass
Prompt: "phone layout." Claude audited the existing CSS itself, caught two real bugs (sidebar had no mobile fallback, heatmap used a hard-coded column count that broke at 390px), and fixed both — hamburger nav + bottom tab bar + fluid heatmap grid.

## 5. Disclosure logistics
Asked where AI usage should be posted. Claude searched and fetched the actual ABTalks hackathon page rather than guessing, found the real deadline and the PROMPTS.md/repo-root requirement. It also flagged when I pasted an unrelated template (an AI-agent operating manual, not a usage log) instead of generating the wrong document.

## Summary
| Layer | Origin |
|---|---|
| Scope, sequencing, product decisions | Human |
| Brand facts | AI-sourced, human-verified |
| Design system, copy | AI-proposed, human-approved |
| Code | AI-written |
| Mobile bug fixes | AI-initiated, human-approved |