# writemyheartout.github.io

My day-to-day blog, built with Jekyll on GitHub Pages.

## Write a new entry

Add a file to `_posts/` named `YYYY-MM-DD-some-title.md`:

```markdown
---
title: "Watched Perfect Days"
tags: [movies]
---
Whatever you want to write, in Markdown.
```

Commit and push — the site rebuilds in a minute or two. The sidebar picks up new years and months automatically.

## Edit the intro

- Name, title, tagline, description: `_config.yml`
- "What I do" / "Things I'm into": `index.html`
- Colors and fonts: `assets/css/style.css`

## Preview locally (optional)

```bash
gem install bundler jekyll && jekyll serve
```
