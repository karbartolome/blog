---
name: convert-rmd2qmd
description: Convert this blog's R Markdown posts to Quarto Markdown, following repository conventions for metadata, filenames, chunk options, labels, and validation.
---

# Convert R Markdown posts to Quarto

Use this skill when converting a post in this blog from `.Rmd` to `.qmd`.

## Repository conventions

- Inspect the source `.Rmd`, project `_quarto.yml`, and at least one current `.qmd` post (for example `posts/markov_wages/markov_wages.qmd` or `posts/table_subway/table_subway.qmd`) before editing.
- Preserve the source's article text, R logic, references, figures, and supporting files unless conversion requires a compatibility change. Do not silently rewrite the article or change the analysis.
- Use a concise English slug in `method_data` form where possible, and use the same slug for the post directory and `.qmd` filename. Name it for the principal method and topic, not every variable. For example, `multivariate_poverty` is appropriate for a multivariate analysis of poverty-related data. If the method or topic is unclear, suggest a few names rather than inventing a long slug.
- Keep the article title and prose in the source language; the slug being English does not imply translating the post.
- Match the site's Quarto HTML conventions: `format: html`, `toc: true`, `toc-depth: 5`, `code-fold: true`, and `code-summary: "Mostrar código"` when suitable. Preserve relevant metadata such as title, description, author name, date, image, Twitter fields, bibliography, categories, and draft status.
- **Never include an `author.url` field with the value `https://karbartolome-blog.netlify.app/` in a converted post.** Omit the author URL rather than substituting another personal URL. Do not carry over R Markdown-only fields such as `base_url`, `preview`, or Distill output configuration unless the user explicitly requests them; use Quarto's `image` and HTML format metadata instead.

## Conversion steps

1. Read the complete Rmd and all adjacent metadata/assets/references. Identify chunk headers, inline R expressions, custom knitr hooks, generated markdown, and any Distill-specific features.
2. Create the `.qmd` in the final `method_data` directory/filename. Retain the bibliography and image references as relative paths when they remain valid after the move. Keep all required data and image assets alongside the converted post.
3. Use Quarto chunk-option syntax. Put options on their own lines after the chunk fence, such as `#| label: setup`, `#| include: false`, `#| fig-height: 5`, and `#| column: page`. Translate R Markdown options such as `fig.height`, `fig.width`, `echo`, `eval`, `message`, and `warning` to Quarto option names (`fig-height`, `fig-width`, etc.) rather than leaving legacy chunk-header syntax.
4. Give **every executable R code cell** a `#| label:` with a meaningful, unique, kebab-case name. Keep the setup chunk labeled `setup`. Check labels for duplicates.
5. Preserve inline R only where Quarto can evaluate it. Review code that constructs R Markdown/knitr chunks dynamically: generated chunk options must be Quarto-compatible. In particular, do not emit Distill chunk options such as `layout='l-body-outset'` into generated chunks; Quarto parses `layout` as a layout specification and may fail with a JSON parse error. Use Quarto layout options such as `column: page` where appropriate, or revise the generated output to valid Quarto markdown.
   - If the source calls `knitr::knit_exit()`, everything after it is unpublished draft. Leave that content out of the `.qmd` (do not carry it over with `eval: false`, which still publishes headings and code) and tell the user what was omitted. Compare the headings with the original published page when it is available.
6. If using `quarto convert` as an intermediate aid, inspect and clean up any generated `.ipynb` or other temporary files so only intended deliverables remain. Conversion must not replace or delete the original `.Rmd` unless explicitly requested.
7. Check the final YAML, all R chunk labels/options, inline R, bibliography and asset paths, and references to the old slug. Run editor diagnostics and render the `.qmd` when feasible. If rendering fails due to missing packages or external data, report the exact blocker separately from syntax/conversion errors and continue to validate what can be checked without executing the full analysis.

## Final checklist

- [ ] `.qmd` filename and folder use the agreed English `method_data` slug.
- [ ] Article text and analysis are preserved.
- [ ] No `author.url: https://karbartolome-blog.netlify.app/` appears in the converted post.
- [ ] Quarto YAML replaces obsolete R Markdown/Distill metadata.
- [ ] Every R code cell has one unique `#| label:`.
- [ ] Generated chunk code and layouts are Quarto-compatible.
- [ ] Relative asset/reference paths and project links are checked.
- [ ] No accidental intermediate notebook or unrelated file remains.
- [ ] Diagnostics/render result and any limitations are reported.

