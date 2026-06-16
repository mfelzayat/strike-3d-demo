# Strike Media — 3D Works Showcase

Immersive "fly-through black-space" experience showcasing Strike Media's portfolio.
Camera-on-rail flight through deep space into a rotating sphere of live project tiles.

**Live:** https://strike-3d-demo.strikestudio.net

## Stack
- Three.js (r0.160) — WebGL scene, video-texture pool, cinematic starfield + fleet
- GSAP 3.12 — transitions
- Vanilla JS, single-file `site/index.html`

## Structure
- `site/` — the deployable static site (`index.html`, `assets/`)
- `deploy.mjs` — Netlify file-digest deploy script (credentials read at runtime, not committed)

## Deploy
```
node deploy.mjs
```
