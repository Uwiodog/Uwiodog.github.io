# Portfolio

Built with Eleventy 3. Content lives in `src/`. The built site goes to `docs/`, which GitHub Pages serves.

## Commands

- `npm start`: preview at http://localhost:8080, reloads as you edit. Draft pages are shown.
- `npm run build`: clean build into `docs/`. Draft pages are left out. **Always run this before committing.**

## Where things are

| File | What it is |
|---|---|
| `src/_data/site.json` | Your name, tagline, email, site URL |
| `src/_includes/base.njk` | Shared layout: header, nav, footer |
| `src/_includes/project.njk` | Project page layout: title, summary, role/tools/when/context |
| `src/index.md` | Home page: intro plus `featured` projects |
| `src/work.njk` | `/work/`: every project, with search and combinable tag filters |
| `src/js/work.js` | The filtering and search on `/work/` |
| `src/_includes/project-card.njk` | The card used on both the home page and `/work/` |
| `src/about.md` | About page |
| `src/projects/*.md` | One file per project |
| `src/images/<project>/` | Images for each project |
| `src/css/style.css` | All styles |

## Adding a project

Create `src/projects/<slug>.md`:

```yaml
---
title: Storm photography
summary: One sentence that makes someone want to click.
year: 2024            # sorts /work/ (newest first) and shows on the card
when: December 2024   # free text shown on the project page
featured: false       # true = also shown on the home page
order: 5              # position among featured projects (lower = first)
tags: [photography, series]
role: Photographer and editor
tools: Lightroom, Photoshop
context: Year 3 module, DkIT
cover: /images/storm-photography/cover.jpg
coverAlt: Lightning over a dark field
---
```

**Tags** drive browsing. On `/work/`, selected tags combine, so `web` + `llm` shows only projects that have both. The filter is kept in the URL (`/work/?tags=web,llm`), so you can link straight to a filtered view. Tag rules:

- lowercase, with hyphens instead of spaces (`live-visuals`, not `Live Visuals`)
- reuse existing tags where you can, so they group things together
- mix the kind of work (`web`, `video`, `print`) with topics and tools (`llm`, `touchdesigner`)
- never use `all` or `projects` as a tag: Eleventy reserves those names

Add `draft: true` to hide a page from the live site.

Add images in Markdown with:

```njk
{% figure "/images/off-axis/sketch-01.jpg", "Alt text describing the image", "Optional caption" %}
```

`{# ... #}` comments are writing prompts and never appear on the site. Search for `TODO` to find what's left to fill in.

## Deploying to GitHub Pages

1. Create a public repo on GitHub named `Uwiodog.github.io`.
2. Push this folder to its `main` branch, including `docs/` (`node_modules/` is ignored).
3. In the repo, go to Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/docs`.
4. The site goes live at https://uwiodog.github.io.
