# Portfolio component and integration map

## Route and application shell

- `src/main.jsx` initializes optional privacy-conscious telemetry, global CSS, and the React root.
- `src/App.jsx` composes theme provider, browser routing, route-level error boundary, and animated route switching.
- `src/pages/Home.jsx` owns the portfolio composition, lazy section imports, lazy desktop WebGL/CinematicScroll imports, graceful tactical WebGL fallback, navigation, command palette, and section boundary.
- `src/components/layout/Navbar.jsx` consumes `navLinks`/`profile`, `ThemeToggle`, scroll state and overlay focus management. Active-section observation, mobile focus containment, and close/restore behavior remain in the shell.

## Main portfolio dependencies

- `Hero` → `profile`, `Container`, `Button`, Framer Motion. It renders one `/profile.webp` portrait. The desktop scene is loaded after idle on wide screens; small-screen/reduced-motion paths use an abstract tactical-geometry fallback.
- `About` → verified `about` education, biography, objective and focus data.
- `Skills` → `skills`; five editorial categories render the same data consumed by BILAL.OS.
- `Achievements` → `achievements`; presents documented learning and competition records without relying on external progress claims.
- `Projects` → `projects` and `ProjectCard`; verified project repository links and evidence remain data-driven. Live GitHub dashboard data is reserved for the standalone BILAL.OS app.
- `Certifications` → Vite-discovered certificate assets, resolver/catalog, `CertificateCard`, `CertificateModal`, statistics/timeline.
- `Experience` and `Contact` → verified portfolio data and shared UI. The standalone interactive CV was removed from the main-site composition; the original résumé PDF and BILAL.OS CV remain available. Contact validates locally, then opens a `mailto:` URL.
- `Footer`, `ScrollProgress`, `BackToTop`, `PageTransition`, `SiteCommandPalette` remain shared shell utilities. The portfolio background utility is limited to the tactical 3D scene and CSS fallback.

## Standalone experience and platform infrastructure

- `components/os/BilalOS.jsx`, `components/os/apps/*`, and `components/os/osData.js` contain the standalone BILAL.OS environment, including terminal, Security Lab, knowledge graph, recon radar, GitHub, and portfolio applications. These standalone modules remain independent of the removed main-site research panel; OS styling remains isolated in `components/os/os.css`.
- `components/three/ImmersiveCanvas.jsx` lazily mounts a light tactical monolith geometry in `HeroScene.jsx`; a matching CSS structure fallback is used when WebGL is unavailable or motion is reduced. The previous spider renderer was removed from the main portfolio path.
- `context/ThemeContext.jsx` persists the dark-default tactical palette and warm-light alternate; `ui/ErrorBoundary.jsx` contains render failures; `observability/telemetry.js` is optional and same-origin only.
- `.github/workflows/ci.yml`, Vitest, Playwright, unit tests, and `e2e/portfolio.spec.js` cover continuous verification. `vercel.json` owns static-host routing/security headers.

## Change boundaries

The main-page research showcase has been removed. The standalone BILAL.OS Security Lab, architecture explorer, and recon visualization remain intact. Existing project services, routing, security configuration, and certificate/contact data flows are preserved.
