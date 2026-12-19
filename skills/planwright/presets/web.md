# Preset: web

## Questions
1. Kind: marketing or landing site, content site, web app (SPA), server-rendered or full-stack app, dashboard or admin, PWA.
2. Audience and access: public, behind login, multi-tenant? Expected traffic?
3. Framework: React (Vite, Next.js, React Router), Vue/Nuxt, Svelte/SvelteKit, Astro, Angular, server frameworks with templates (Django, Rails, Laravel, ASP.NET), vanilla. Ask; do not default.
4. SEO and Core Web Vitals needed? Browser and device support? Internationalization?
5. Data and backend: own API, BaaS, or static? Auth method?
6. Hosting and deploy target; preview environments?

## Suggested decisions
- Test depth: component tests for logic-heavy parts, E2E for 3 to 5 critical journeys, accessibility checks on key pages.
- Checklist focus: auth, cache/CDN, security headers and CSP, SEO, accessibility, i18n, performance budget, analytics privacy.
- Design step: strongly recommended for anything user-facing.

## Scaffold (typical starting points; verify against official docs and pin the current versions at plan time)
- Vite: `npm create vite@latest`
- Next.js: `npx create-next-app@latest`
- Astro: `npm create astro@latest`
- SvelteKit: `npx sv create`
- Nuxt: `npm create nuxt@latest`
- Django: `django-admin startproject`; Rails: `rails new`; Laravel: `composer create-project laravel/laravel`; ASP.NET: `dotnet new web`

## Example plan excerpt
- Phase 0 Foundation: repo, tooling, CI, base layout. Done when: build and lint pass in CI, home page renders.
- Phase 1 Core journey: sign in and the primary workflow. Done when: the E2E test for the main journey passes, accessibility check clean on those pages.
- Phase 2 Content and polish: remaining pages, SEO metadata, performance budget met.
- Phase 3 Launch: deploy, monitoring, rollback plan, docs.
