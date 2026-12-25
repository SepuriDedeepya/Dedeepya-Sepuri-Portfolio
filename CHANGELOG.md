# Changelog

All notable changes to this portfolio follow [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-25

Complete redesign and production-hardened Angular 18 zoneless single-page portfolio.

### Added
- Interactive 9-way gaze hero character (`public/hero/{ul,u,ur,l,c,r,dl,d,dr}.webp`) with spring-blended cursor tracking, idle glances, touch support, and `prefers-reduced-motion` fallback.
- Story-first single-page sections: Hero, At a Glance stats with count-up animation, Career Journey timeline, Engineering Evolution comparison, Experience (with dynamic current-role duration), filterable Projects with interactive sample modals (Studio OTT player & Pravesham gate console), Skills with hover glossary tooltips, Credentials/Education, and Contact.
- Topographic contour SVG background and responsive navigation with scroll progress indicator and accessible mobile drawer.
- Netlify security headers and long-term asset caching in `netlify.toml`.
- Hero center image preload (`fetchpriority="high"`) and `CHANGELOG.md`.

### Changed
- Bumped package version to `2.0.0` (matching Git tag `v2.0.0`).
- Updated `FooterComponent` copy to match current architecture.
- Added clipboard copy fallback, proper timer cleanup, `replace(/\s+/g, '')` for `tel:` links, and `rel="noopener noreferrer"` on external links in `ContactComponent`.
- Fixed `DemoModalComponent` to restore focus on close, clear focus timer on destroy, auto-pause at track end, and reset locked premium tracks when switching from Studio view back to Client view.
- Added `aria-current="location"` on active nav links and `prefers-reduced-motion` awareness to smooth scrolling in `NavbarComponent` and `HeroComponent`.
- Added `DestroyRef` listener cleanup in `ScrollService`.
- Refreshed `README.md` with accurate structure and versioning instructions.

### Removed
- Removed unused legacy guide/3D experiment files (`src/app/guide/`, `src/app/core/services/`, `src/app/directives/explain.directive.ts`) and associated unused guide strings/CSS.
- Removed unused runtime dependencies (`gsap`, `three`, `@types/three`) and unused Angular template imports (`NgClass`, `NgIf`), significantly reducing the initial production bundle size.

## [1.0.0]

Initial multi-page Angular portfolio release (tagged as `v1.0.0`, commit `222d280`).
