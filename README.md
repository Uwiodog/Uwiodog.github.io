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
| `src/index.md` | Home page with the project grid |
| `src/about.md` | About page |
| `src/projects/*.md` | One file per project. `order:` sets its place in the grid |
| `src/images/<project>/` | Images for each project |
| `src/css/style.css` | All styles |

Project front matter: `title`, `summary`, `order`, `role`, `tools`, `when`, `context`, plus optional `cover` and `coverAlt` for the card and header image. Add `draft: true` to hide a page from the live site.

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
