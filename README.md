# nileshverma.com

A static site built with [Astro](https://astro.build). All content is plain files in this repository; there is no database.

## Add or change something

| What | Where |
|------|-------|
| Paper | new file `src/content/publications/2027-my-paper.md` |
| Talk, poster or news | new folder `src/content/media/my-talk/` with `index.md` and the photos |
| Project | new folder `src/content/projects/my-project/` with `index.md` and one picture |
| Bio and social links | `src/data/profile.yaml` |
| Photo | replace `src/data/profile.webp` |
| Experience, education, service, awards, expertise (`skills`) | `src/data/cv.yaml` |
| CV PDF | replace `public/cv.pdf` |
| Colours and layout | `src/styles/site.css` |

The easiest way is to copy an existing file and edit it. This also works on github.com with **Add file**.

- Dates are `2027`, `2027-03` or `2027-03-15`. Lists sort themselves, newest first.
- The home page news list shows the six newest entries in `media`.
- `links` can have any label, for example `Paper`, `Code`, `Slides`.
- Pictures are resized automatically and shown in file name order. Projects show the first picture only.
- Blog posts come from Medium at build time. If Medium does not answer, `src/data/blog.json` is used. Covers are kept in `src/data/blog-covers/`.
- Each paper gets its own page at `/publications/<file name>`, so do not rename a file after it is online.
- Search and AI data (structured data, Google Scholar tags, sitemap, `llms.txt`, a Markdown copy of each page at `<page>.md`) is generated from the same files.
- A missing or misspelled field stops the build and names the file.

### Paper

```md
---
title: My Paper Title
authors: [Nilesh Verma, Albert Bifet]
venue: KDD 2028 — ACM SIGKDD Conference on Knowledge Discovery and Data Mining
badge: KDD
type: conference   # conference, journal, preprint, workshop, book, book-chapter, patent, thesis
date: 2028-08
selected: true     # also show on the home page
links:
  Paper: https://arxiv.org/abs/0000.00000
  Code: https://github.com/TechyNilesh/example
---

The abstract goes here.
```

### Talk, poster or news

```md
---
title: My Talk at KDD 2028
date: 2028-08-10
type: presentation   # presentation, poster, news
source: ACM KDD 2028
links:
  Slides: https://example.com/slides.pdf
---

What the talk was about.
```

## Run it locally

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev      # live preview while editing
npm run build    # writes the finished site to dist/
```

## Hosting

GitHub Pages serves the site at nileshverma.com. Every push to `main` builds and publishes it, and it also rebuilds once a day to pick up new Medium posts (`.github/workflows/deploy.yml`).

The previous React and Cloudflare version is kept under the git tag `cloudflare-version`.
