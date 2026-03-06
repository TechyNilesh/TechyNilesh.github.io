# Nilesh Verma - Portfolio Website

Full-stack portfolio website with a CMS admin dashboard, built on Cloudflare's edge infrastructure.

**Live:** [nileshverma.com](https://nileshverma.com)

## Tech Stack

### Frontend
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Routing:** React Router v7
- **PDF Rendering:** pdfjs-dist
- **Theming:** next-themes (dark/light mode)
- **Hosting:** Cloudflare Pages

### Backend
- **Runtime:** Cloudflare Workers (Hono framework)
- **Database:** Cloudflare D1 (SQLite)
- **Storage:** Cloudflare R2 (images, documents)
- **Auth:** HMAC-signed tokens with Worker secrets

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home - Hero, About, Experience, Skills, Achievements, Education, Certifications, Resume |
| `/projects` | AI products and open-source tools |
| `/publications` | Research papers, patents, and book chapters |
| `/media` | News features, conference talks, and posters |
| `/blog` | Medium blog posts (fetched via RSS) |
| `/admin` | Admin dashboard (auth required) |

## Admin Dashboard

Protected admin panel at `/admin` with:
- **Tab-based navigation** with sidebar
- **Profile management** - name, title, organization, social links, about paragraphs
- **CRUD for all sections** - experiences, education, skills, achievements, certifications, publications, projects, media
- **Image management** - upload/delete images per entity via R2
- **Resume management** - upload CVs, latest auto-served
- **Modal-based editing** - add/edit items in popup forms
- **Dark/light theme** matching the portfolio design

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Wrangler CLI (`npm install -g wrangler`)

### Installation

```bash
git clone https://github.com/TechyNilesh/Nilesh-Verma-Portfolio-Website.git
cd Nilesh-Verma-Portfolio-Website
```

### Frontend Development

```bash
cd frontend
npm install
npm run dev
```

### Backend Development

```bash
cd backend
npm install
npx wrangler dev
```

Create a `backend/.dev.vars` file for local secrets:
```
ADMIN_USER=your_username
ADMIN_PASS=your_password
ADMIN_SECRET=your_random_secret_key
```

### Build

```bash
cd frontend && npm run build
cd backend && npx wrangler deploy
```

## Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components (SEO, theme, loader)
│   ├── hooks/             # Custom React hooks (useApi, useTheme)
│   ├── layout/            # Navigation and Footer
│   ├── lib/               # API client
│   ├── pages/
│   │   ├── admin/         # Admin dashboard
│   │   │   ├── components/  # Admin UI components (CrudTab, Modal, etc.)
│   │   │   ├── types.ts     # Shared types
│   │   │   └── AdminPage.tsx
│   │   ├── home/
│   │   │   └── sections/  # Home page sections
│   │   └── *.tsx          # Other pages
│   └── App.tsx

backend/
├── src/
│   ├── routes/            # API route handlers
│   │   ├── auth.ts        # Login & token verification
│   │   ├── profile.ts     # Profile CRUD
│   │   ├── experiences.ts # Experiences CRUD
│   │   ├── publications.ts # Publications CRUD
│   │   ├── images.ts      # Image records CRUD
│   │   ├── upload.ts      # R2 file upload/delete
│   │   ├── assets.ts      # R2 asset serving
│   │   └── ...            # Other entity routes
│   ├── types.ts           # Env type definitions
│   └── index.ts           # Hono app with CORS & auth middleware
├── migrations/            # D1 schema migrations
└── wrangler.toml          # Cloudflare Worker config
```

## Deployment

Pushes to `main` trigger GitHub Actions which auto-deploys the frontend to Cloudflare Pages. Backend is deployed manually via `npx wrangler deploy`.

### Production Secrets

Set via Wrangler CLI:
```bash
echo "value" | npx wrangler secret put ADMIN_USER
echo "value" | npx wrangler secret put ADMIN_PASS
openssl rand -hex 32 | npx wrangler secret put ADMIN_SECRET
```

## License

All rights reserved.
