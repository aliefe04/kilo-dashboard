# Contributing to Kilo Dashboard

Thank you for your interest in contributing to Kilo Dashboard!

## Development Setup

1. Fork and clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (static export)
- `npm run snapshot:kilo` - Refresh the Kilo models snapshot

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main dashboard page
│   ├── layout.tsx         # Root layout
│   ├── error.tsx          # Error boundary
│   ├── not-found.tsx      # 404 page
│   └── loading.tsx        # Loading state
├── components/            # React components
├── lib/                   # Core logic and utilities
├── hooks/                 # Custom React hooks
├── scripts/               # Build and utility scripts
├── data/                  # Generated snapshot data
└── public/                # Static assets
```

## Code Style

- Use TypeScript for all new files
- Follow the existing code patterns
- Keep components small and focused
- Use functional programming patterns where appropriate
- Add proper error handling

## Pull Request Process

1. Create a feature branch from `main`
2. Make your changes
3. Ensure the build passes: `npm run build`
4. Submit a pull request with a clear description

## Questions?

Open an issue for bugs, feature requests, or questions.