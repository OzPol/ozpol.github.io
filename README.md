# Research Atlas

Ozlem Polat’s personal research site. Markdown drives the paper library, synthesis pages, project case studies, and honors and awards. The topic map and experience timeline are generated from YAML.

## Local build

Use Node.js 24. Run `npm ci`, then `npm run build`. Serve the generated site with `python3 -m http.server 8000 --directory dist` and open [localhost:8000](http://localhost:8000/).

Run `npm test` to build the site, check internal links and media, and verify that a new Markdown paper updates the library, graph, and BibTeX export.

After building, run `npm run export:html -- Research_Atlas.html` for a single file that you can open in a browser offline. External sources, repositories, and hosted video still require internet access.

Run `python3 scripts/export-source.py Research_Atlas_GitHub_Pages.zip` to create a ZIP of the GitHub Pages source. For an owner-only preview that serves the ZIP from its footer, use `npm run build -- --with-source-zip`.

## Publish to GitHub Pages

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Commit content changes to `dev` and open a pull request into `main`. The **Build and test** check runs on the pull request.
3. Merge after review and passing checks. A successful build on `main` deploys to [ozpol.github.io](https://ozpol.github.io/).

The generated files also work on a project site under a repository path. All internal asset and content links use relative paths. A project site has the form `username.github.io/repository/`.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Keep one record per source

- **Paper:** Copy `content/templates/paper-note.md` to `content/papers/`. Keep the filename and `citation.key` stable after publishing. Use the published DOI to check for duplicate records. Link to the author copy or publisher in `citation.url`. Set `citation.kind` to `article`, `inproceedings`, `incollection`, `techreport`, or `misc` and include the publication metadata for that kind.
- **Reading order:** Set an optional numeric `order` in a note’s YAML. Lower numbers appear earlier in the default library view. Decimal values can insert a note between two existing entries.
- **Topics and methods:** Choose multiple values for `topics` in the YAML. Topic groups and their `parent` relationships live in `content/atlas.yaml`. A parent filter includes the papers in its branches. Add optional `methods` from the same configuration for techniques that matter to understanding the paper. The `keywords` field supports narrower search terms.
- **Researchers:** The author links, paper counts, and Research Graph are generated from `citation.authors` at each build. If the same person is credited in different forms, add a verified `authorAliases` mapping in `content/atlas.yaml`. The aliases affect browsing while citations retain the source record's credits.
- **Synthesis:** Copy `content/templates/synthesis.md` to `content/synthesis/`. Link other notes with portable Markdown such as `[LIO-SAM](../papers/shan2020liosam.md)`. Obsidian resolves the link locally and the build rewrites it to the published route. Use an optional `order` number to set reading order. Paper pages render level-two headings as expandable sections.
- **Citations:** The build generates `references.bib` from the paper records. Each paper also has a single-entry download and copy control. Upload the `.bib` file into Overleaf and use the same citation key, for example `\cite{shan2020liosam}`. Keep the citation key even if you rename the visible title.

Use `published: true` to add a reviewed note to the delivered site. A public GitHub repository exposes committed Markdown, including unpublished source. Keep whole-vault files, committee materials, transcripts, and drafts in an independent private vault or private repository. Copy only approved public notes into this repository.

## Honors and awards

[content/awards.md](content/awards.md) supplies the honors section and its Markdown download. Add one row per award under the relevant heading, newest first. Keep separate awards on separate rows, even if they came from the same organization. Record installments together under the original award. Use the exact date, term, or year you know. An undated entry can have an empty date cell.

The public columns are `Date`, `Award`, and `Organization`. To maintain a more detailed record, keep a Markdown file outside the repository with the same headings and tables. You can append `Amount (USD)` and `Notes` columns to any table. Edit that private file first, then run `node scripts/sync-awards.mjs /path/to/private-record.md` to replace the public list. Review `git diff -- content/awards.md` before committing. Only the group headings and three public columns belong on GitHub.

## Code, figures, and media

- Use standard Markdown headings, tables, and fenced code blocks with the language after the opening fence. Code blocks get a copy control. Use `$...$` for inline LaTeX and place `$$` on its own lines for display math.
- Use Markdown image links to HTTPS-hosted figures with descriptive alt text. For local site figures, add them under `src/assets` and link from notes with a path under `../../assets/`.
- Add `resources` entries with `type: repo`, `dataset`, `pdf`, or `link` and a `label` and HTTPS `url`. Sources can also link to a repository, Overleaf project, notebook, or hosted simulation with a standard Markdown link.
- For YouTube, use `type: youtube`, `label`, and the video `id`. The page creates the embed when a visitor asks to load it. For hosted video, use `type: video` with HTTPS `url` and HTTPS English WebVTT `captions`. The LIO-SAM note shows the YouTube pattern.
- For a silent animation made for a project or story, place the MP4 and poster image in `src/assets/projects/` or `src/assets/beyond/`. Add a `type: animation` resource with `label`, `file`, `poster`, and a descriptive `caption`.
- The [factor-graph note](content/papers/dellaert2017factorgraphs.md) includes rendered equations, a Python block, and the built-in scalar fusion simulation. Add independent experiments under `src/simulations/` or link their hosted versions.

## Layout

Topic cards share a single map and library. The library has search, topic filters, reading order and date sorting, and shareable query URLs. Notes use short lead paragraphs, expandable evidence and method sections, and a citation rail. Start a synthesis with a research question and use tables when exact results matter. The theme tokens are defined in `src/assets/styles.css`.

Add a case study under `content/projects/` with a title, short description, topics, project label, and any repository or media links. Use `content/experience.yaml` for individual roles and degrees in display order. The `type` field labels the card.

Add a personal story or build to `content/beyond/` using `content/templates/beyond-the-lab.md`. Its `label` can be a collection such as Travel, Making & Hardware, or Music & Sound. An optional `figure` uses `src`, `alt`, and `caption`, with the image in `src/assets/beyond/`. Add a tool to a group in `content/tools.yaml` with its name, short visual mark, and official URL.
