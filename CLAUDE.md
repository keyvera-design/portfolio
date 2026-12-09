# Portfolio

Personal portfolio site built with **Astro**, implemented page by page from the Figma file.

- Figma: https://www.figma.com/design/ZIPf8xzMuMxODZWLyFsssD/Portfolio (home page = node `2-550`)
- Hosting: Vercel (static output, auto-detected; no adapter needed unless SSR is added)
- Source control: git, `main` branch, GitHub remote (to be added)

## Workflow

1. Build one page at a time from its Figma frame. Preferred: the Figma MCP (`get_design_context`, `get_screenshot`) once it's connected. Fallback used for the home page: export the frame from the Figma desktop app at 1x and 2x, measure with `sharp`, and crop mockup images from the 2x export into `src/assets/work/`.
2. Review locally with `npm run dev` (http://localhost:4321) before anything is deployed. The `astro-dev` entry in `.claude/launch.json` starts it with Node 24.
3. Only after review: commit, push to GitHub, Vercel deploys from `main`.

## Environment

- Node 24 (see `.nvmrc`). Astro 7 requires Node >= 22.23 — run `nvm use` first.
- If you see "Cannot find native binding" (rolldown), delete `node_modules` and `package-lock.json` and run `npm install` again.

## Structure

- `src/pages/` — one file per route (`index.astro` = home)
- `src/layouts/` — shared page shell
- `src/components/` — sections reused across pages (Nav, Intro, WorkCard, PillLinks, Footer)
- `src/data/site.ts` — projects list, contact links
- `src/styles/` — design tokens (colors, type, spacing from Figma) and global CSS
- `public/` — images and static assets exported from Figma

See `AGENTS.md` for Astro dev-server notes.
