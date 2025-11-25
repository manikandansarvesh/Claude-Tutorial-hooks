# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.0.3 application using the App Router architecture, React 19.2.0, TypeScript, and Tailwind CSS 4.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm run dev

# Build production bundle
npm run build

# Start production server (run after build)
npm start

# Run linting
npm run lint
```

## Architecture

### App Router Structure
This project uses Next.js App Router (`app/` directory):
- `app/layout.tsx` - Root layout with Geist font configuration and metadata
- `app/page.tsx` - Home page component
- `app/globals.css` - Global styles with Tailwind CSS and CSS variables

### Styling
- Tailwind CSS 4 with PostCSS integration
- CSS variables for theming (light/dark mode support via `prefers-color-scheme`)
- Geist Sans and Geist Mono fonts loaded via `next/font/google`
- Custom theme tokens defined in `globals.css` using `@theme inline`

### TypeScript Configuration
- Strict mode enabled
- Path aliases: `@/*` maps to project root
- JSX runtime: `react-jsx`
- Target: ES2017

### Key Conventions
- Components use TypeScript with strict typing
- Images are served through Next.js Image component for optimization
- External links include `rel="noopener noreferrer"` for security
- Dark mode handled via CSS media queries and CSS variables

## File Locations
- Source code: `app/`
- Configuration: Root directory (`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`)
- Build output: `.next/` (ignored by git)
- Static assets: `public/`
