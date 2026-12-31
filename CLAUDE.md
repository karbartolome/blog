# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal data science blog: a Quarto website with posts in R (knitr) and Python (Jupyter), written in Spanish. It is being migrated from an older R Markdown/Distill blog (karbartolome-blog.netlify.app). There is no test suite, CI workflow, or R/Python dependency lockfile; rendering is the validation step. Python chunks can be formatted and linted with Ruff (see below).

## Commands

```bash
quarto preview                                                 # local site with live reload
quarto render posts/markov_wages/markov_wages.qmd              # one post; always re-executes its code
quarto render                                                  # whole site into docs/; uses frozen results
quarto render posts/markov_wages/markov_wages.qmd --no-execute # check YAML/markdown without running code
```

`--no-execute` still writes to `docs/`, producing a page without fresh outputs. Do not commit that result.

## Formatting and linting Python posts

```bash
uvx ruff format posts/<slug>/<slug>.qmd   # formats the {python} chunks in place
./lint_qmd.sh posts/<slug>/<slug>.qmd     # lints the {python} chunks (report only, no autofix)
```

- Do not run `ruff check` directly on a `.qmd`: it reports "All checks passed!" without analyzing the chunks. `lint_qmd.sh` extracts them and keeps the `.qmd` line numbers.
- `ruff.toml` maps `.qmd` to Markdown and holds the lint rules. `ruff format` skips chunks containing magics such as `%load_ext`.
- In posts that use `reticulate` (`networks_trade`), F821 on `r` is a false positive.
- Existing posts have not been reformatted. Pass explicit paths, since `ruff format` with no path rewrites every post.

## Rendering and publishing

- `docs/` is the rendered site (`output-dir`) and is committed for GitHub Pages. Never hand-edit it: change the source and re-render.
- `_freeze/` stores execution results and is also committed. `posts/_metadata.yml` sets `freeze: true`, so a full `quarto render` does **not** pick up code changes in an already frozen post. Render that post individually, then commit its `.qmd`, `_freeze/` and `docs/` changes together.
- A post with no `_freeze/` entry is executed during a full render, so its environment and data must be available. `pipelines_housing` takes about 25 minutes to execute.
- When renaming a published post, add the old URL to `aliases` in its front matter so Quarto generates a redirect, and delete the old `docs/` and `_freeze/` folders.

## Execution environment

- Python posts name the Jupyter kernel `ds_model_1_0` in their front matter; it must be installed locally. `networks_trade` instead mixes R and Python through `reticulate`, which provisions its Python packages with `py_require()`.
- `.gitignore` excludes `*.csv`, `*.rds` and `.env`, so some post inputs exist only on the author's machine:
  - `cluster_spotify`: `df.rds`
  - `markov_wages`: `01_data/df_clean.csv` (rebuilt by the post's `eval: false` chunk)
  - `models_timeseries`: `models/*.rds` (rebuilt automatically: missing models are refit and saved on render, about 3 minutes; delete a file after changing that model's code, or the old fit is reused)
  - `networks_trade`: `data/df.csv`
  - `pipelines_housing`: `data/train.csv` and `data/test.csv`
- Other posts download their data at render time and need network access.
- `cluster_spotify` reads `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` from the root `.env`; the chunks that call the API are `eval: false`.

## Site structure

- Configuration is layered: `_quarto.yml` (site) → `posts/_metadata.yml` (all posts) → post front matter. Most posts override the shared TOC depth and code-fold label.
- `index.qmd` is an automatic listing of `posts/`, sorted by date. Each post lives in `posts/<slug>/<slug>.qmd` alongside its bibliography, `preview.png` and other assets.
- `search-header.html` replaces Quarto's built-in search box with a custom one that reads `search.json` and shows only `posts/` results. It finds the site root through the `styles.css` link, so moving or renaming that file breaks search.
- `math-template.html` is a copy of Quarto 1.4.553's HTML template that loads MathJax 3.2.2 with a pinned integrity hash. When upgrading Quarto or MathJax, review the template and update the hash.
- The Titanic post embeds tinytable's JS/CSS (`portable = TRUE`) rather than loading it from a CDN. `third_party/` holds the licenses for the Quarto template and tinytable; keep them in step with version changes.

## Post conventions

- Slugs are short English `method_data` names (e.g. `markov_wages`), used for both the folder and the file. Prose and titles stay in Spanish.
- Use `#|` chunk options, with a unique, descriptive kebab-case `label` on every R chunk.
- `categories` are lowercase English, language first (`r`, `python`). Reuse existing tags before adding one, e.g. `visualization` (not `viz`/`plot`), `statistics` (not `stats`), `clustering` (not `cluster`). After changing them on a frozen post, update the YAML copy inside its `_freeze/` JSON too.
- Never link to the author's old blog, `karbartolome-blog.netlify.app` (including its subpages). Always replace it with `https://karbartolome.github.io/blog/`. For a link to a specific old post, use its new URL if it has been migrated; otherwise keep the title as plain text. Keep links to `karbartolome.netlify.app` (the author's visualization site, still active) and to other people's Netlify sites, such as Rafael Zambrano's.
- To convert an `.Rmd` post, use the `convert-rmd2qmd` skill in `.claude/skills/`, which has the full conventions and checklist.
