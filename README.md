# Portfolio — Rubén Becerra

Personal site: projects, stack, education, blog and CV download.

**Stack:** Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router + lucide-react.
**Deploy target:** static build (`dist/`) to Cloudflare Pages.

## Run

```powershell
cd C:\Users\ruben\Desktop\portfolio
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # serve dist/ locally
```

> Node is installed at `C:\Program Files\nodejs` but is not on the PATH of the
> OpenCode shell. If `npm` is not recognised, fix your user PATH or use the full path.

## Structure

```
src/
├─ content/          ← edit your data here, not the UI
│  ├─ profile.ts     name, role, summary, links, stack, languages
│  ├─ projects.ts    project cards (dontbemean, banking-api, customers-api)
│  ├─ education.ts   degrees and thesis
│  ├─ posts.ts       blog entries (empty until there are posts)
│  └─ docs/          long-form project docs (dontbemean, banking, customers)
├─ components/       reusable UI (Header, Sidebar, ProjectHero, DocBlocks...)
├─ pages/            Home, Project, ProjectSection, NotFound
├─ i18n/             language provider and dictionaries
├─ theme/            theme provider and tokens
├─ lib/              shared helpers (currently empty)
├─ App.tsx           routes and layout
├─ index.css         Tailwind import + design tokens (@theme)
└─ main.tsx          entry point
```

Why content is separate: adding a project or fixing a bullet is a one-line edit in
`src/content/`, with no JSX involved. It also makes a future CMS or MDX migration cheap.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22+

No server needed: the site is fully static. SPA routes need a `_redirects` file with
`/* /index.html 200` in `public/` so `/projects` works on refresh.
