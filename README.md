# nileshverma.com

[![Deploy](https://github.com/TechyNilesh/TechyNilesh.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/TechyNilesh/TechyNilesh.github.io/actions/workflows/deploy.yml)

Source of **[nileshverma.com](https://nileshverma.com)**, the personal academic website of Nilesh Verma, AI research scientist at the University of Waikato, New Zealand.

[![Home page of nileshverma.com](.github/preview.png)](https://nileshverma.com)

## About the site

- **Static and fast.** Built with [Astro](https://astro.build). Pages are plain HTML with a few lines of JavaScript, for the theme switch and the phone menu.
- **Files are the CMS.** Papers, talks and projects are Markdown files. There is no database or admin panel.
- **Light and dark themes**, in a plain style inspired by [al-folio](https://github.com/alshedivat/al-folio).
- **Readable by search engines and AI agents.** Structured data, Google Scholar tags, a sitemap, [`llms.txt`](https://nileshverma.com/llms.txt) and a Markdown copy of each page (for example [`/cv.md`](https://nileshverma.com/cv.md)) are generated from the same files.

| Page | What is on it |
|------|---------------|
| [Home](https://nileshverma.com) | Bio, research areas, news, selected publications |
| [Publications](https://nileshverma.com/publications) | All papers by year, each with its own page and abstract |
| [Projects](https://nileshverma.com/projects) | Open-source tools and products |
| [Talks & media](https://nileshverma.com/media) | Talks, posters and news with photos |
| [Blog](https://nileshverma.com/blog) | Latest posts from [Medium](https://medium.com/@techynilesh) |
| [CV](https://nileshverma.com/cv) | Experience, education, service, awards, and the PDF |

## Folders

```
src/
├── content/
│   ├── publications/   one .md file per paper
│   ├── media/          one folder per talk, poster or news item, with its photos
│   └── projects/       one folder per project, with its picture
├── data/               bio, CV details, profile photo, saved blog posts
├── pages/              the pages of the site
├── components/  layouts/  lib/  icons/
└── styles/site.css     all colours and layout
public/                 cv.pdf, favicon, share image
cv/                     LaTeX source of the CV
```

## Updating the site

Commit to `main` and the site is rebuilt and live in about a minute. Small changes can be made on github.com with **Add file** or the pencil button.

| To change | Edit |
|-----------|------|
| Bio and social links | [`src/data/profile.yaml`](src/data/profile.yaml) |
| Experience, education, service, awards, expertise | [`src/data/cv.yaml`](src/data/cv.yaml) |
| Profile photo | replace `src/data/profile.webp` (the site serves it as `/profile.png`) |
| CV PDF | replace `public/cv.pdf` |
| Colours and layout | [`src/styles/site.css`](src/styles/site.css) |

### Add a paper

Create `src/content/publications/2028-my-paper.md`:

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
keywords: [AutoML, Data Streams]
---

The abstract goes here.
```

The file name becomes the web address (`/publications/2028-my-paper`), so do not rename it once it is online.

### Add a talk, poster or news item

Create the folder `src/content/media/kdd-2028/`, put the photos in it, and add `index.md`:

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

The six newest items appear as news on the home page.

### A project page for a paper

Create the folder `src/content/project-pages/<paper file name>/` and add `index.md`, using the ICLR 2027 one as a model. Optional files: `video.mp4`, `video-mobile.mp4` and `poster.jpg`. The paper then gets a full page without the site header, and a "Project page" button in the publications list.

### Add a project

Create the folder `src/content/projects/my-project/`, put one picture in it, and add `index.md`:

```md
---
title: My Project
subtitle: One line about it
type: opensource   # opensource, product
order: 1           # lower numbers come first
links:
  Website: https://example.com
  GitHub: https://github.com/TechyNilesh/example
---

What the project does.
```

### Good to know

- Dates can be `2028`, `2028-08` or `2028-08-10`. Papers and talks sort themselves, newest first.
- `links` can have any label.
- Photos are resized automatically and shown in file name order.
- A missing or misspelled field stops the build and names the file. The live site stays as it was.
- New Medium posts are picked up by a daily rebuild. If Medium does not answer, the saved copy in `src/data/blog.json` is used.

## Run it locally

Needs [Node.js](https://nodejs.org) 22.23.4 or newer.

```bash
git clone https://github.com/TechyNilesh/TechyNilesh.github.io.git
cd TechyNilesh.github.io
npm install
npm run dev      # live preview while editing
npm run build    # writes the finished site to dist/
```

## Hosting

GitHub Actions builds the site and publishes it to GitHub Pages ([`deploy.yml`](.github/workflows/deploy.yml)). The previous React and Cloudflare version is kept under the tag [`cloudflare-version`](https://github.com/TechyNilesh/TechyNilesh.github.io/tree/cloudflare-version).

## License

© Nilesh Verma. All rights reserved. The CV template and fonts in `cv/` keep their own licenses.
