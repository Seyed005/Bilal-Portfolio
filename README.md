# BILAL — Offensive Security Portfolio

A tactical editorial portfolio for a Computer Science student specializing in Cyber Security and pursuing penetration testing. Built with React and Vite, it presents hands-on learning, documented security projects, certificate discovery, and the original résumé PDF. The lightweight Three.js hero structure is lazy-loaded on wide screens; BILAL.OS retains its separate standalone Security Lab, public GitHub dashboard, and research tools.

## Stack

- React 19, React Router, Vite 8, Tailwind CSS v4
- Three.js / React Three Fiber, Framer Motion, GSAP, Lenis
- Vitest, React Testing Library, jsdom, and oxlint

## Requirements and setup

Use Node.js 20.19+ or 22.12+ (Vite 8 requirement) and npm.

```bash
npm ci
npm run dev
```

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run oxlint |
| `npm test` | Run unit and component tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npx playwright install chromium` | Install the browser for end-to-end tests |
| `npm run test:e2e` | Run Playwright browser tests (requires installed Chromium) |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

GitHub Actions runs lint, tests, and a production build on pushes and pull requests.

## Content and assets

- `src/data/portfolio.js` contains profile, projects, experience, socials, résumé URL, and certificate catalog metadata.
- `src/components/os/osData.js` contains the standalone BILAL.OS research, architecture and local training data; not every display is sourced from `portfolio.js`.
- `public/certificates/` is scanned by `vite.certificates.js`. Match each image filename to a `match` term in the certificate catalog. Exact normalized filename matches take precedence; unmatched, ambiguous, duplicate, or catalog-only entries emit console warnings. New image files are included at build/dev manifest refresh.
- `public/resume.pdf` is the résumé asset (when provided).
- `public/profile.webp` is used for both the in-app portrait and social preview image.

## Design and runtime notes

The WebGL scene and cinematic scroll animations are disabled for reduced-motion users and at narrow screen widths; a lightweight tactical geometry fallback is used instead. The standalone BILAL.OS GitHub dashboard makes unauthenticated requests to GitHub's public API and uses a best-effort per-session cache; API availability and rate limits may affect live data. No private API token belongs in browser code. The contact form validates input in the browser and opens the visitor's configured email client through `mailto:`; it does not submit to a server.

## Deployment

`npm run build` generates a static SPA. Vercel configuration provides SPA fallback routing, baseline security headers, and a CSP; `public/_redirects` provides a Netlify fallback. The CSP permits the early theme bootstrap in `index.html` by a SHA-256 hash (no `unsafe-inline` script permission); update the matching hash in `vercel.json` whenever that script changes. Inline styles remain allowed for the current component styling approach. A nonce-based policy would require hosting-time HTML nonce injection. Set the absolute canonical and social image URLs and add a sitemap when the production domain is finalized; no production hostname is defined in this repository yet. There are no required environment variables or server-side API proxies.
