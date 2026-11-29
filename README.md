# Portfolio

Personal portfolio site built with [Astro](https://astro.build) (free, open source, MIT licensed).

## Run it on your computer

Needs Node.js 22.23.4 or newer.

```bash
npm install     # once, downloads the tools
npm run dev     # starts the site at http://localhost:4321 and updates as you edit
npm run build   # makes the finished site in the dist/ folder
```

## Where things live

| Folder / file | What it is |
| --- | --- |
| `src/pages/` | One file per page: landing, about, curiosity, photography, work |
| `src/components/` | Pieces reused on every page (menu, footer, project card) |
| `src/layouts/BaseLayout.astro` | The frame around every page |
| `src/styles/tokens.css` | **Colours, fonts and spacing. Change the look here.** |
| `src/content/work/` | **Your projects, one folder each** |
| `src/content.config.ts` | The list of fields a project must have |
| `templates/project-template/` | Copy this to start a new project |
| `public/` | Files served as-is (favicon, PDFs) |

## Add a project

1. Copy `templates/project-template/` into `src/content/work/` and rename the folder (e.g. `my-project`). The folder name becomes the web address: `/work/my-project`.
2. Edit `index.md`: fill in the fields at the top, then write the case study below.
3. Put images in the same folder. Reference the cover as `cover: ./cover.jpg`.
4. Set `draft: false` when it's ready. `draft: true` hides it.
5. Set `featured: true` to show it on the landing page. `order` controls sorting (lowest first).

If you forget a required field, the build tells you which one.
