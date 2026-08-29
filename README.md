# Suntuk Landing Page

Marketing landing page for [Suntuk](https://www.suntuk.xyz/), an anonymous social media Android app. Users choose whether to post anonymously and control who can reply or start a chat on each post.

Built with Next.js 16 (Pages Router, static export), React 19, Tailwind CSS 4, and TypeScript.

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
│   └── assets/images/   # App screenshots and icons
├── src/
│   ├── background/      # Atomic background component
│   ├── button/          # Atomic button component
│   ├── cta/              # Atomic CTA component
│   ├── feature/          # Atomic feature component
│   ├── footer/           # Atomic footer components
│   ├── hero/              # Atomic hero component
│   ├── layout/            # Meta/SEO and section layout components
│   ├── navigation/        # Navbar component
│   ├── pages/             # Next.js pages (/, /delete, /safety)
│   ├── styles/            # Tailwind entry point (global.css)
│   ├── templates/         # Page sections (Hero, HowItWorks, VerticalFeatures, FAQ, Banner, Footer)
│   └── utils/             # AppConfig (site metadata, shared URLs)
└── tsconfig.json
```

Content layering:

- `src/pages/index.tsx` renders `src/templates/Base.tsx`
- `Base.tsx` composes page sections from `src/templates/*`
- Page sections use atomic components from `src/*`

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

Tailwind CSS 4 is configured via `@theme` in `src/styles/global.css` (no `tailwind.config.js`). Custom brand colors (`primary-*`), font-size scale, and the `leading-hero` line-height token are defined there.

Some components (`Button`, `NavbarTwoColumns`, `CenteredFooter`) use `<style jsx>` blocks processed by `styled-jsx-plugin-postcss` (wired in `.babelrc`). Tailwind v4 isolates `<style jsx>` blocks from the main stylesheet's theme, so these blocks use plain CSS with `var(--color-primary-500, #294571)`-style fallbacks instead of `@apply`, since Tailwind's theme variables are emitted as real `:root` custom properties by the main stylesheet and resolve correctly at runtime regardless of which stylesheet references them.

## Content and compliance

Landing copy is a factual, source-backed refresh (see `PRD/LANDING_PAGE_REFRESH.md` for the full rationale). Key constraints when editing copy:

- No reply-guarantee, "100% anonymous," ad-free, or moderation-timing claims — none are currently verifiable.
- Suntuk requires an account with a verified email; don't imply otherwise.
- The `/safety` page must not claim moderation SLAs or NCMEC response times without operational evidence.
- The `/delete` page must not claim permanent/immediate deletion until backend deletion is implemented and verified.

## Deployment

Netlify builds with `npm run build` and publishes the `out/` directory (see `netlify.toml`). The build produces a static HTML/CSS/JS export — no Node.js server is required at runtime.

After deploying:

1. Register `https://www.suntuk.xyz/` in Google Search Console.
2. Submit `https://www.suntuk.xyz/sitemap.xml`.
3. Inspect the live URL for indexability.

## License

See [LICENSE](LICENSE).
