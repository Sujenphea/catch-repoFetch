# GitHub Repositories Browser

A Next.js app that displays GitHub organization repositories with pagination, built with accessibility in mind.

## Features

- Fetches repositories from GitHub API (`/orgs/github/repos`)
- Client-side pagination with SWR
- Loading skeleton states
- Error handling with retry
- Accessible (WCAG compliant)

## Getting Started

```bash
# Install dependencies
npm install

# (Optional) Add GitHub token for higher rate limits
cp .env.example .env.local
# Edit .env.local with your token

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | No | GitHub personal access token (increases rate limit) |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run test` | Run unit tests (watch mode) |
| `npm run test:run` | Run unit tests once |
| `npm run test:e2e` | Run end-to-end tests |

## Tech Stack

- **Framework**: Next.js 15 (Pages Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Data Fetching**: SWR
- **Testing**: Vitest + Playwright
- **Linting**: ESLint 9 + Prettier
