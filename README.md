# Ojas Deshpande — Portfolio

AI Engineer portfolio built with Next.js 15, React 19, Tailwind CSS 4, and TypeScript.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Language:** TypeScript
- **Fonts:** Geist Sans, Geist Mono, Archivo Black
- **Icons:** React Icons (FA)

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/health/         # Health check endpoint
│   ├── projects/[slug]/     # Engineering pages (dynamic)
│   ├── layout.tsx          # Root layout with error boundary
│   ├── page.tsx            # Home page (fetches GitHub data)
│   └── not-found.tsx       # Custom 404 page
├── components/
│   ├── harness/            # Terminal-style input dock
│   ├── sections/           # Page sections (Projects, Skills, etc.)
│   ├── sidebar/            # File explorer sidebar
│   ├── design/             # SelectionFrame, Highlight primitives
│   ├── RightPanel.tsx      # Sticky socials panel
│   ├── GitHubStats.tsx     # Build-time GitHub data
│   ├── ErrorBoundary.tsx   # Error boundary
│   ├── Skeleton.tsx        # Loading skeleton
│   └── Spinner.tsx         # Terminal-style spinner
├── content/                # Structured data
│   ├── projects.ts         # Project listings
│   ├── experience.ts       # Work + personal projects
│   ├── skills.ts           # Skill categories
│   ├── achievements.ts     # Achievements
│   ├── engineering.ts      # Engineering page data
│   └── reading.ts          # Reading list
└── lib/
    ├── github.ts           # GitHub API client
    ├── harness.ts          # Harness command model
    └── utils.ts            # Utilities
```

## Architecture

- **Snap-scrolling sections:** Each section is exactly one viewport tall with `snap-mandatory` for page-by-page scrolling
- **File explorer sidebar:** Push-layout sidebar with `.md` file navigation
- **Harness dock:** Terminal-style input (bottom-right, first section only)
- **Right panel:** Sticky socials + resume (fixed across all sections)
- **GitHub data:** Fetched at build time with ISR (revalidate: 3600s)
- **Engineering pages:** Dynamic routes at `/projects/[slug]` with ADRs, schemas, benchmarks

## Deployment

- **Vercel:** `vercel --prod`
- **Self-hosted:** `npm run build && npm start`
- **Docker:** `docker build -t portfolio . && docker run -p 3000:3000 portfolio`

## API Endpoints

- `GET /api/health` — Health check (status, uptime, version)
- `GET /projects/[slug]` — Engineering page data

## License

MIT
