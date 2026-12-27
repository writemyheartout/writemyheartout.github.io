# writemyheartout.github.io

My day-to-day blog, built with Jekyll on GitHub Pages.

## Write a new entry

Every post goes in a folder for its **year / month / section**:

```
_posts/
  2026/
    12/
      movies/   2026-12-27-perfect-days.md
      books/    2026-12-20-norwegian-wood.md
      travel/   2026-12-14-weekend-in-coorg.md
      jargon/   2026-12-27-day-one.md
```

- The file name must start with the date: `YYYY-MM-DD-some-title.md`.
- The folder decides the section. You don't need to write it in the file.
- For a new month, just make the folder (e.g. `_posts/2027/01/movies/`).
- A post placed straight in `_posts/` (no section folder) is filed under Jargon.

Inside the file (in VS Code, type `post` then press Tab to get this):

```markdown
---
title: "Perfect Days"
tags: [wim-wenders, japan]
---
Whatever you want to write, in Markdown.
```

Commit and push. The site rebuilds in a minute or two.

## How the site is organised

- **Sidebar → Sections**: everything in Movies / Books / Travel / Jargon, across all time.
- **Sidebar → Archive**: year → month. Clicking a month shows all of it, grouped by section,
  with buttons to filter to one section.

## Add or rename a section

In `_config.yml`, add an entry under `sections:` (id, name, icon) **and** a matching
block under `defaults:` (copy one of the existing ones and change the folder name and id).

## Edit the intro

- Name, title, tagline, description: `_config.yml`
- "What I do" / "Things I'm into": `index.html`
- Colors and fonts: `assets/css/style.css`

## Preview locally (optional)

```bash
gem install bundler jekyll && jekyll serve
```
