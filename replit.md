# Overview

This is a Next.js 16 web application bootstrapped with create-next-app, using React 19 and TypeScript. The project is named "luxury-yatch" and appears to be in its initial setup phase with the default Next.js starter template. The application is configured to run on port 5000 and uses Tailwind CSS v4 for styling with custom theming support for dark mode.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Framework
- **Next.js 16 (App Router)**: The application uses Next.js's latest App Router architecture, which provides file-based routing, server components by default, and improved performance characteristics
- **React 19.2**: Leverages the latest React features including improved server component support
- **TypeScript**: Strict type checking is enabled with ES2017 target for broad browser compatibility

## Styling Architecture
- **Tailwind CSS v4**: Uses the latest Tailwind version with the new `@tailwindcss/postcss` plugin architecture
- **CSS Custom Properties**: Theme system built with CSS variables for colors (`--background`, `--foreground`) enabling dynamic theming
- **Dark Mode**: Automatic dark mode support using `prefers-color-scheme` media query
- **Font Optimization**: Uses `next/font` with Google Fonts (Geist Sans and Geist Mono) for automatic font optimization and loading

## Project Structure
- **App Directory**: Uses Next.js App Router convention with `app/` directory containing:
  - `layout.tsx`: Root layout with font definitions and metadata
  - `page.tsx`: Home page component
  - `globals.css`: Global styles with Tailwind imports and theme definitions
- **Path Aliases**: Configured with `@/*` alias mapping to root directory for cleaner imports

## Development Configuration
- **Custom Port**: Application runs on port 5000 instead of default 3000
- **Network Binding**: Configured to bind to `0.0.0.0` for external access (useful for containerized/cloud environments)
- **ESLint**: Configured with Next.js recommended rules for code quality

## Design Decisions
- **Server Components First**: Following Next.js 13+ best practices by defaulting to server components
- **Responsive Design**: Mobile-first approach using Tailwind's responsive utilities
- **TypeScript Strict Mode**: Enabled for type safety and better developer experience
- **Module Resolution**: Uses "bundler" resolution for better compatibility with modern tools

# External Dependencies

## Core Framework Dependencies
- **next (16.0.0)**: Main framework providing SSR, routing, and build optimization
- **react (19.2.0)**: UI library
- **react-dom (19.2.0)**: React renderer for web

## Development Tools
- **TypeScript (^5)**: Static type checking
- **ESLint (^9)**: Code linting with Next.js configuration
- **Tailwind CSS (^4)**: Utility-first CSS framework
- **@tailwindcss/postcss (^4)**: PostCSS integration for Tailwind v4

## Font Services
- **Google Fonts**: Geist and Geist Mono font families loaded via `next/font/google`

## Deployment Platform
- **Vercel**: Primary deployment target (references in README and configuration)

Note: This project currently has no database, authentication system, API routes, or external service integrations. It's a fresh Next.js installation ready for feature development.