# Huma Automatización 2.0

## Overview
A React + TypeScript + Vite website for Huma Automatización, a company providing infrastructure solutions for water management, distribution, and control. Built with Tailwind CSS for styling and React Router for navigation.

## Project Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3 with PostCSS/Autoprefixer
- **Routing**: React Router DOM v6
- **Icons**: Lucide React

## Project Structure
- `src/` - Source code
  - `components/` - Reusable UI components (DynamicGrid, DynamicNavbar)
  - `pages/` - Page components (Inicio, Nosotros, Servicios, Productos, etc.)
  - `context/` - React context providers (ContentContext, SiteContext)
  - `types/` - TypeScript type definitions
- `public/` - Static assets
- `index.html` - Entry HTML file

## Development
- Dev server runs on port 5000 via `npm run dev`
- Build with `npm run build` (outputs to `dist/`)

## Deployment
- Static deployment serving `dist/` directory
- Build command: `npm run build`
