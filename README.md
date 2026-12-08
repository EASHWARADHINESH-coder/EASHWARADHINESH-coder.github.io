# Eashwaradhinesh K — Portfolio

React + Vite + TypeScript portfolio, built from the Figma design
(https://www.figma.com/design/YIaRDpxVg47qlcF2LKaQ29).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to edit

| What                         | File                       |
| ---------------------------- | -------------------------- |
| Name, intro, links, contact  | `src/data/profile.ts`      |
| Skills, experience, education| `src/data/profile.ts`      |
| **Projects**                 | `src/data/projects.ts`     |
| Colours and fonts            | top of `src/styles.css`    |
| Resume PDF                   | `public/Eashwaradhinesh_K_Resume.pdf` |

## Add a new project

Open `src/data/projects.ts`, copy an existing project object, and edit it.
The card number, the hero's project counts and the filter buttons all update
automatically. Add `links: { github: '...', demo: '...' }` when a repo or demo
is public.

## Deploy

Live at **https://eashwaradhinesh-coder.github.io** (GitHub Pages, served
from the `gh-pages` branch).

After editing, publish the update with:

```bash
npm run deploy   # builds and pushes dist/ to the gh-pages branch
```

Also commit and push your source changes to `main`.
