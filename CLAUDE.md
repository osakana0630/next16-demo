# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Technology Stack

- Next.js 16.0.3 (App Router)
- React 19.2.0
- TypeScript 5
- Tailwind CSS 4
- ESLint 9

## Development Commands

```bash
# Start development server (http://localhost:3000)
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start

# Run linter
pnpm run lint
```

## Architecture

This is a Next.js App Router project with the following structure:

- **app/**: Application routes and components using Next.js App Router
  - `layout.tsx`: Root layout with Geist font configuration (sans and mono variants)
  - `page.tsx`: Home page component
  - `globals.css`: Global Tailwind styles

## TypeScript Configuration

- Path alias: `@/*` maps to repository root
- Target: ES2017
- Strict mode enabled
- JSX: react-jsx (React 19 automatic runtime)
- Module resolution: bundler

## Key Conventions

- This project uses Next.js App Router (not Pages Router)
- Fonts are loaded via `next/font/google` (Geist Sans and Geist Mono)
- Styling uses Tailwind CSS 4 with PostCSS
- TypeScript is configured for strict type checking
