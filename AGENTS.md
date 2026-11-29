# VANIL portfolio — project context and instructions

## Handoff summary

This repository contains the public portfolio of Ivan Novichkov (VANIL), a web and AI automation developer. The site is live at https://vanilvibecoder.github.io and the repository is https://github.com/VanilVibecoder/vanilvibecoder.github.io.

Before changing anything, read this file and PROJECT_MEMORY.md completely, then inspect git status. Treat the current public site and factual case content as the baseline. PROJECT_MEMORY.md is the durable chronology, architecture, rationale, and roadmap; keep it synchronized when a material decision changes.

## Owner and contacts

- Name: Ivan Novichkov / Иван Новичков.
- Visual brand: VANIL / Иван Новичков.
- Telegram: https://t.me/novichkov_ivan (@novichkov_ivan).
- Email: ewan.novichkov@yandex.ru.
- GitHub username: VanilVibecoder; keep it as the technical username, not the main service brand.

## Mission and positioning

The site is a credibility-first portfolio for manual outreach, applications, and sales conversations. It is evidence of competence, not a promise of organic lead generation.

Primary positioning:

> Создаю сайты и автоматизирую ручные процессы.
> От структуры и интерфейса сайта до n8n- и AI-workflow: разбираю задачу, собираю решение, проверяю сценарии и фиксирую ограничения.

Position by business problem, never by a single industry. Service-business examples are evidence, not a specialization boundary. Do not use “only for car services”, “for service businesses”, or similar restrictions in the hero.

Primary CTA:

> Опишите задачу — я предложу подход: веб-интерфейс, автоматизацию или их связку.

## Brand and writing

- VANIL is the short visual mark; Иван Новичков must remain visible beside it.
- In the hero, retain “Иван Новичков · разработчик сайтов и AI-автоматизаций”.
- Use plain, specific Russian. Prefer process language over generic “AI transformation” claims.
- Never invent clients, testimonials, savings, ROI, uptime, or production outcomes.
- Every metric must include a source or explicit qualification.
- Demo and training work must not be described as a client production implementation.
- State limitations and known follow-up work plainly.

## Current implementation

Published routes:

- / — two service directions, selected web and automation work, process, reliability, about, contacts.
- /sites/ — catalogue of web projects.
- /sites/[slug]/ — typed web-project detail pages sourced from src/data/sites.ts.
- /cases/ — catalogue of six cases.
- /cases/[slug]/ — typed case detail pages.
- /404.html — custom static 404.

Russian is the only published locale in v1. The content schema supports a future en locale, but do not show an empty language switcher.

The site has zero intentional client JavaScript. Preserve that unless a user-visible behavior cannot be expressed with HTML and CSS.

Web-project inventory:

1. mister-detailing — independent demo concept with a public detailing-studio storefront and local content editor.
2. boujee-beauty-route — independent demo concept for a beauty studio with a curated service catalogue, three-step Beauty Route, YClients handoff and local content-admin sandbox.
3. zolotaya-ruka — fictional detailing-studio landing with a photo-gallery composition, native HTML menu and FAQ, and Telegram handoff. The compiled demo is published at /zolotaya-ruka/; its source repository remains private and its automotive illustrations are AI-generated.

All three projects must remain labelled as independent portfolio demos rather than client production deliveries. Their screenshots are real captures of the supplied public demos; keep the public and admin URLs paired where an admin surface exists. Zolotaya Ruka has no admin surface.

Homepage work counts must be calculated at build time from all published Russian web projects and automation cases, independently of the featured selection. The current inventory is nine works: three websites and six automation cases. The 95-node figure belongs only to AI Front Office and must come from that case's nodeCount.

## Case inventory

Keep this order and honest status:

1. ai-front-office — AI Front Office, demo, flagship MVP, four workflows and 95 nodes.
2. rag-motorika — RAG-поддержка Motorika, demo, Qdrant, Ollama, PostgreSQL/Supabase and admin API.
3. ai-lead-triage — AI Lead Triage, training.
4. linkedin-job-scout — LinkedIn Job Scout, public-template; numbers describe one test run, not production KPI.
5. ai-content-factory-lite — AI Content Factory Lite, demo; 64-node main workflow, PostgreSQL state machine, media generation, FFmpeg renderer and human review.
6. ai-price-list-auditor — AI Price List Auditor, training; synthetic CSV/XLSX test data, local Ollama mapping and deterministic validation.

The two newest repositories contain top-level `pinData`, so they may have repository links but must not receive direct workflow download links until the field is removed and the strict portfolio scanner passes.

Case source files live in src/content/cases. Each case must include the problem, automated process, architecture, stack, reliability decisions, tested scenarios, limitations, roadmap, repository link, and safe workflow link when available.

## Content schema

The cases Content Collection schema and its local Markdown loader are defined in src/content.config.ts. Important fields include:

- slug, locale, title, eyebrow, summary;
- status: only demo, training, or public-template;
- featured, order, stack, problems, nodeCount;
- repoUrl and optional releaseUrl;
- metrics, with a required explanatory source;
- testedScenarios, limitations, architecture, gallery, updatedAt.

The build must fail on invalid status, missing/invalid repository URL, or malformed/unqualified metrics.

## Design system

Direction: premium editorial-tech based on reference 2 from the 2026-07-31 redesign: a dark graphite header and image-led hero, warm paper content sections, ink text, restrained apricot/copper accents, and dark architecture panels. Fonts are local Manrope Variable and JetBrains Mono Variable.

Avoid cyberpunk templates, stock robots, excessive gradients, emoji cards, and imitation of n8n branding.

Important current hero decision:

- On the homepage, .hero .display uses font-size clamp(2.4rem, 5.4vw, 5.2rem), max-width 18ch, line-height 0.98, and balanced wrapping.
- The hero uses the original generated asset public/images/hero-automation-architecture.webp: a graphite architectural system with warm light and data paths. Keep it decorative (empty alt), optimized, and paired with real HTML copy; do not replace it with robot, outer-space, cyberpunk, or generic AI-brain imagery.
- At 903×714 it renders at approximately 48.8 px in three balanced lines. Do not restore the previous oversized version without explicit user approval.

Workflow screenshots are a desired next enhancement. Use real sanitized screenshots, not decorative mockups. Prefer a consistent preview on case cards and a full view plus one or two meaningful crops on case pages. Keep the explanatory text architecture map. Screenshots must not expose credentials, personal data, tokens, real IDs, webhook URLs, or private customer information.

## Stack and important files

- Astro 7.x static output (7.4.13 in the current lockfile), strict TypeScript, Tailwind CSS, npm.
- Astro Content Collections for Markdown case content.
- Local font packages; no remote font request.
- src/layouts/BaseLayout.astro — metadata, JSON-LD, header/footer, skip link.
- src/pages/index.astro — homepage and hero.
- src/pages/sites/ — web-project catalogue and dynamic detail route.
- src/data/sites.ts — typed web-project facts, links, screenshots, limitations, and detail copy.
- src/pages/cases/ — catalogue and dynamic case route.
- src/styles/global.css — tokens and global layout.
- scripts/audit-workflow-export.mjs — n8n export safety scanner.
- tests/e2e/site.spec.ts — responsive, accessibility, routes, cases, contacts, 404.
- .github/workflows/ci.yml — quality and browser CI.
- .github/workflows/deploy.yml — GitHub Pages deployment from main.

Backend, React, Supabase runtime, analytics, cookies, and a contact form are intentionally outside the current MVP.

## Workflow publishing and security

- Publish only sanitized demonstration exports under MIT where appropriate.
- Production and private workflows remain closed.
- The source of each workflow remains its case repository.
- Prefer a stable GitHub Release asset (.json or .zip) over a raw development-file URL.
- Never publish telegram-sales-payment-automation-n8n or the empty telegram-rag-chat-bot-n8n repository.
- Run npm run audit:workflows -- PATH before linking any downloadable .json or .json.gz.
- Reject active workflows, credentials, top-level id, versionId, meta, pin/static data, real Telegram/Sheet/webhook IDs, and strings resembling tokens, keys, or passwords.
- Scanner output must show only finding codes and suspicious field paths, never suspected values.
- Apply the official n8n review checklist to every workflow before publication. Do not silently redesign or auto-fix a workflow during review.

## SEO and accessibility

Preserve unique metadata, canonical URLs, Open Graph, sitemap, robots.txt, and JSON-LD Person / SoftwareSourceCode.

Meet WCAG AA contrast, semantic heading order, keyboard access, visible focus, working skip link, descriptive link text, useful alt text, and prefers-reduced-motion. Validate at 375 px, 768 px, and 1440 px and avoid horizontal scrolling.

## Commands and quality gate

Run from the repository root:

    npm install
    npm run dev
    npm run format:check
    npm run lint
    npm run check
    npm test
    npm run build
    npm run test:e2e
    npm audit --omit=dev

Local development URL: http://127.0.0.1:4321/.

The latest completed review on 2026-08-28 had:

- Astro check: 0 errors;
- unit tests: 3/3;
- static build: 12 pages;
- Playwright/axe: 42/42 across mobile, tablet, and desktop;
- production dependency audit: 0 vulnerabilities;
- local visual review: 375, 768, and 1440 px without horizontal overflow.

Re-run checks after every material change; historical results are not a substitute.

## GitHub and deployment

- Public repository: VanilVibecoder/vanilvibecoder.github.io.
- Production branch: main.
- Work on codex/* branches.
- Stage only intended files, use a focused commit, push the branch, and open a draft PR by default.
- Merge only after quality and browser CI jobs pass.
- A merge to main automatically deploys through the official Astro GitHub Pages workflow.
- Production URL: https://vanilvibecoder.github.io.
- After deployment, verify the public URL directly instead of relying only on the Actions status.

## Known follow-up work

- Add sanitized real workflow screenshots to cards and case pages.
- Replace raw/folder workflow links with stable sanitized GitHub Release assets.
- Complete and record the manual official n8n review for every downloadable workflow.
- Add English content only when complete enough to publish under /en/.
- Update copy based on real client conversations and repeated objections.
- Add problem-specific landing pages only after repeated demand demonstrates the need.

## Definition of done

A change is complete only when:

- positioning and case claims remain truthful;
- workflow downloads pass the safety scanner and manual n8n review when applicable;
- format, lint, Astro check, unit tests, production build, dependency audit, and Playwright pass;
- visual review passes at required widths;
- no unrelated user files are staged;
- the PR passes CI and the public Pages deployment is verified when publishing.

## Starting a new Codex dialogue

Point the new dialogue at this repository and say: “Read AGENTS.md and PROJECT_MEMORY.md completely. Then inspect git status, the current branch, recent commits, and the public site. Continue from the documented project state.” The new dialogue should not rebuild the site from scratch or overwrite verified case facts without evidence.
