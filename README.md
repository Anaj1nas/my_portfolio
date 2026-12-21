# Sanjana Singh — portfolio

## Run it locally

If you know basic Python but not Node, these steps are all it takes:

1. Install Node.js 20+ from <https://nodejs.org> (the LTS button is fine).
2. Open a terminal in this folder.
3. Run `npm install` once. This downloads the libraries into `node_modules`.
4. Run `npm run dev`. Open the printed address (usually <http://localhost:5173>) in your browser.
5. Press `Ctrl+C` in the terminal to stop.

To make a production copy in `dist/`, run `npm run build`. To check that the site is healthy, run `npm run lint`.

## Deploy

This is a static site. Run `npm run build`, then upload the `dist/` folder:

- **GitHub Pages:** push the repository, then in Settings → Pages choose “GitHub Actions” and use a workflow that runs `npm ci && npm run build` and publishes `dist/`. Set `base` in `vite.config.ts` to `/<repo-name>/` if the site lives at `username.github.io/<repo-name>/`.
- **Netlify / Vercel:** connect the repo; build command `npm run build`, publish directory `dist`.

Do not push or deploy from this workspace without asking. Local git commits are fine.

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
