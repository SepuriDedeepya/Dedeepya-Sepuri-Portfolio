# Dedeepya Sepuri · Portfolio (Angular 18)

**Current version:** `2.0.0`

Single-page, zoneless Angular 18 portfolio featuring a nine-way cursor-tracking gaze character, topographic contour background, hover glossary tooltips, and interactive project sample modals.

## Quick start

```bash
npm install
npm start       # http://localhost:4200
npm run build   # Production output in dist/portfolio-app/browser
```

## Where to edit

- **Content** (bio, stats, journey, experience, projects, skills, education, glossary): `src/app/data/portfolio.data.ts`
- **Theme & styles** (color variables at the top): `src/styles.css`
- **Hero gaze character**: replace the nine aligned frames in `public/hero/{ul,u,ur,l,c,r,dl,d,dr}.webp`; tuning lives in `src/app/hero-character/gaze-character.ts`
- **Résumé PDF**: `public/Dedeepya_Sepuri_Frontend_dev.pdf`
- **Deployment & headers**: `netlify.toml` (publishes `dist/portfolio-app/browser`)

## Project structure

```text
src/app/
  components/       # navbar, hero, journey, growth, experience, projects, skills, contact, footer, contour-bg, demo-modal
  data/             # portfolio.data.ts (single source of truth for copy & data)
  directives/       # reveal (scroll fade-in), count-up (stat animation)
  hero-character/   # nine-way spring-blended gaze character
  services/         # scroll tracking (progress + active section)
  ui/               # glossary pipe and rich tooltip component
```

## Accessibility & motion

- Skip link, `aria-current="location"` on active nav links, keyboard-dismissible mobile menu and modals with focus restoration.
- Respects `prefers-reduced-motion` across animations, smooth scrolling, and the hero gaze character.

## Versioning & switching between releases

Releases are tracked with Semantic Versioning using `package.json`, `CHANGELOG.md`, and annotated Git tags (`v1.0.0`, `v2.0.0`, ...).

```bash
# List all available versions
git tag -l

# Inspect the earlier v1.0.0 release without touching main
git switch --detach v1.0.0

# Create a local branch from v1.0.0 if you want to edit or redeploy it
git switch -c legacy-v1 v1.0.0

# Return to the latest v2.0.0 release on main
git switch main

# Compare changes between v1.0.0 and v2.0.0
git diff --stat v1.0.0 v2.0.0
```

See [CHANGELOG.md](CHANGELOG.md) for details on each version.
