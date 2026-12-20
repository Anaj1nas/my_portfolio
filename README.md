# Sanjana Singh — portfolio

A calm reading column inside a garden that grows as you scroll. Built with Vite, React, TypeScript, Tailwind CSS, GSAP and Lenis. Static, no backend.

## Run it locally

If you know basic Python but not Node, these steps are all it takes:

1. Install Node.js 20+ from <https://nodejs.org> (the LTS button is fine).
2. Open a terminal in this folder.
3. Run `npm install` once. This downloads the libraries into `node_modules`.
4. Run `npm run dev`. Open the printed address (usually <http://localhost:5173>) in your browser.
5. Press `Ctrl+C` in the terminal to stop.

To make a production copy in `dist/`, run `npm run build`. To check that the site is healthy, run `npm run lint`.

## Edit the words

Everything editable lives in `src/data/content.ts`. Change a string, save, and the browser refreshes automatically while `npm run dev` is running. Do not invent facts: unknown things are written as `TODO:` strings and are hidden from the page until you fill them in.

Right now these are TODO:

- LinkedIn URL — hidden until added.
- YouTube link for “Enchanting Flute” — the music player shows “song coming soon” until you paste the official link into `content.music.url`.
- Demo link for Yaadein — hidden until added.
- The exact BCA start year — display says to confirm it.

There is deliberately **no phone number** anywhere in this project. Never add one.

## Swap photos, certificates and fonts

- The originals in `_inputs/` are read-only. Put optimized copies in `public/images/` and `public/certs/`.
- Avatar: `public/images/avatar.webp` / `avatar-sm.webp`.
- Finale pond: `public/images/finale-scene.webp` (wide crop) / `finale-scene-sm.webp` (mobile).
- Yaadein logo / favicon: `public/images/yaadein-logo.webp`.
- Certificate images: `public/certs/*.webp`. Each row in `content.certificates` points to one file.
- Public resume: `public/resume-public.pdf`. Only this public copy is linked. If you replace it, make sure the new PDF has no phone number.
- Fonts come from `@fontsource` packages in `package.json`; no font files need to be downloaded by hand.

A quick way to make a WebP copy with Python (install Pillow once with `python -m pip install pillow`):

```python
from PIL import Image
im = Image.open("_inputs/profile.jpeg").convert("RGB")
im.thumbnail((400, 400))
im.save("public/images/avatar.webp", "WEBP", quality=82)
```

## Music

There is one song: “Enchanting Flute” by Shantanu Moitra. It plays from an official YouTube embed using `youtube-nocookie.com` and the IFrame API. No file is stored here, there is no autoplay, and it pauses when the tab is hidden. Paste the official URL into `content.music.url` in `src/data/content.ts` to enable it.

## Deploy

This is a static site. Run `npm run build`, then upload the `dist/` folder:

- **GitHub Pages:** push the repository, then in Settings → Pages choose “Deploy from a branch” and select the branch and `/root` (or use a GitHub Action that publishes `dist/`). Set `base` in `vite.config.ts` to `/<repo-name>/` if the site is at `username.github.io/<repo-name>/`.
- **Netlify / Vercel:** connect the repo; build command `npm run build`, publish directory `dist`.

Do not push or deploy from this workspace without asking. Local git commits are fine.

## Accessibility and motion

- Keyboard navigable, visible focus, certificate lightbox traps focus and closes with Escape.
- `prefers-reduced-motion` replaces animation with a still garden and disables autoplay.
- Theme toggle remembers light/dark choice.
- Both themes aim for WCAG AA contrast.

## Project structure

```text
src/data/content.ts        all facts and TODOs
src/data/chapters.ts       life-stage rail
src/components/            UI, garden, showcase, finale
src/styles/global.css      theme tokens and all styling
public/                    optimized images, certs, public resume
_inputs/                   original files (read-only)
_reference/yaadein/        read-only clone, gitignored
```
