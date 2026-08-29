# Suntuk Landing Page

Marketing landing page for [Suntuk](https://www.suntuk.xyz/), an anonymous social media Android app. Users choose whether to post anonymously and control who can reply or start a chat on each post.

Built with Next.js 16 (Pages Router, static export), React 19, Tailwind CSS 4, and TypeScript 6.

## Requirements

- Node.js `>=22.22.3`
- npm

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the site locally.

## Project structure

```
.
├── next.config.js       # Next.js config (static export)
├── netlify.toml         # Netlify build config
├── eslint.config.mjs    # Flat ESLint config
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── og-image.png
│   └── assets/images/   # App screenshots and icon
├── src/
│   ├── button/           # Button + Google Play icon
│   ├── cta/               # CTA banner
│   ├── feature/           # Feature row, phone frame, control card visuals
│   ├── layout/             # Meta/SEO, shared nav, page shell for secondary pages
│   ├── pages/               # Next.js pages (/, /delete, /safety)
│   ├── styles/               # Tailwind entry point (global.css)
│   ├── templates/             # Page sections (Hero, HowItWorks, VerticalFeatures, FAQ, Banner, Footer, Logo)
│   └── utils/                  # AppConfig (site metadata, shared URLs)
└── tsconfig.json
```

Content layering:

- `src/pages/index.tsx` renders `src/templates/Base.tsx`, which composes the homepage sections
- `src/pages/{safety,delete}/index.tsx` use `src/layout/PageShell.tsx` — same night canvas, `SiteNav`, and `Footer` as the homepage, so every page shares one nav/footer instance
- Page sections use shared components from `src/*`

## Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Production static export (writes to `out/`) |
| `npm run build-stats` | Production build with the Next.js bundle analyzer |
| `npm run lint` | Lint with ESLint (flat config) |
| `npm run build-types` | Type-check without emitting |
| `npm run clean` | Remove `.next` and `out` build artifacts |

## Styling

Tailwind CSS 4 is configured via `@theme` in `src/styles/global.css` (no `tailwind.config.js`). The landing page uses a dark "night" theme — `ink`/`surface`/`navy`/`mist`/`slate`/`glow` color tokens, `Fraunces` (display) and `Plus Jakarta Sans` (body) font tokens, and a `leading-hero` line-height token — all defined there alongside decorative utility classes (`.night`, `.compose`, `.switch`, `.device`, `.faq`, `.chip`, `.rise`).

`Button` and `CTABanner` use `<style jsx>` blocks processed by `styled-jsx-plugin-postcss` (wired in `.babelrc`). Tailwind v4 isolates `<style jsx>` blocks from the main stylesheet's theme, so these blocks use plain CSS instead of `@apply`.

## Content and compliance

Landing copy is a factual, source-backed refresh. Key constraints when editing copy:

- No reply-guarantee, "100% anonymous," ad-free, or moderation-timing claims — none are currently verifiable.
- Suntuk requires an account with a verified email; don't imply otherwise.
- The `/safety` page must not claim moderation SLAs or NCMEC response times without operational evidence.
- The `/delete` page must not claim permanent/immediate deletion until backend deletion is implemented and verified.
- Screenshots in `public/assets/images/` must be real, current Android captures with masked user content — no staged replies, likes, or activity.

## Deployment

Netlify builds with `npm run build` and publishes the `out/` directory (see `netlify.toml`). The build produces a static HTML/CSS/JS export — no Node.js server is required at runtime.

After deploying:

1. Register `https://www.suntuk.xyz/` in Google Search Console.
2. Submit `https://www.suntuk.xyz/sitemap.xml`.
3. Inspect the live URL for indexability.

## License

See [LICENSE](LICENSE).
