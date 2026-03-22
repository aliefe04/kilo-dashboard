# Kilo Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-brightgreen)](https://pages.github.com/)

Single-page dashboard for exploring Kilo models with a strong focus on free models, comparison workflows, favorites, and model intelligence signals.

The app is built for free GitHub Pages hosting. It uses a generated Kilo snapshot instead of a live browser fetch, then republishes on a schedule with GitHub Actions.

**Live Demo**: `https://<your-username>.github.io/kilo-dashboard/`

## Features

- Free-model watchtower spotlight with rich metadata
- Search, sort, provider/modality filters, and moderation filters
- Favorites persisted in local storage
- Compare drawer for shortlisting models side by side
- Insight panels for pricing, providers, modalities, and context depth
- Snapshot-backed static export for GitHub Pages
- Scheduled snapshot refresh and deploy workflow
- Responsive mobile-first design
- Full TypeScript support

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production (static export to `out/`) |
| `npm run test` | Run test suite |
| `npm run snapshot:kilo` | Refresh the Kilo models snapshot |

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Refresh the local snapshot if you want the latest Kilo data:

```bash
npm run snapshot:kilo
```

`KILO_API_KEY` is optional for the current public models endpoint. If Kilo later requires auth, put it in `.env.local`.

3. Start the app:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Testing

Run the test suite:

```bash
npm test
```

Tests cover:
- Model filter logic (tier, provider, modality, search, moderation)
- Snapshot data validation
- Filter options extraction

## Production Build

```bash
npm run build
```

This creates a static export in `out/` ready for deployment.

## GitHub Pages Deployment

This project is set up for GitHub Pages deployment through `.github/workflows/pages.yml`.

- The workflow refreshes the Kilo snapshot every 30 minutes
- You can also trigger it manually from the Actions tab
- GitHub Pages will publish the static `out/` folder
- The public URL pattern is `https://<your-username>.github.io/<repo-name>/`

### One-time GitHub setup

1. Push the repo to GitHub
2. In GitHub, open `Settings` -> `Pages`
3. Set `Source` to `GitHub Actions`
4. Make sure your default branch is the one containing this project

### Optional secret

- `KILO_API_KEY`: only needed if the Kilo models endpoint stops allowing public access

Without that secret, the scheduled workflow still works as long as the public endpoint remains open.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main dashboard page
│   ├── layout.tsx         # Root layout with metadata
│   ├── error.tsx          # Error boundary
│   ├── not-found.tsx      # 404 page
│   └── loading.tsx        # Loading state
├── components/            # React components
├── lib/                   # Core logic and utilities
├── hooks/                 # Custom React hooks
├── scripts/               # Build and utility scripts
├── data/                  # Generated snapshot data
├── public/                # Static assets
├── __tests__/             # Test files
└── .github/workflows/     # CI/CD workflows
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Hosting**: GitHub Pages (static export)
- **CI/CD**: GitHub Actions

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.
