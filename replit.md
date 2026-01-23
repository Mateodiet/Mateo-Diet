# Mateo DIET Portfolio

## Overview

A personal portfolio website for Mateo DIET, a Software Engineering Expert. The application showcases professional competencies, project realizations, career timeline, and contact information. Built as a React single-page application with an Express backend for development, designed for static deployment to Firebase Hosting.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state, React Context for theme
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming (light/dark mode)
- **Build Tool**: Vite with React plugin

### Data Architecture
- Portfolio data is currently hardcoded in `client/src/data/portfolioData.ts`
- TypeScript interfaces defined in `shared/schema.ts` for type safety
- Data structures: Profile, Presentation, Competences, Realisations, Experiences
- Drizzle ORM configured but database not actively used (data is static)

### Backend Architecture
- **Runtime**: Express.js server for development with Vite middleware
- **Build**: esbuild bundles server for production
- **Static Serving**: Production serves pre-built static files from `dist/public`
- **API**: Minimal `/api/portfolio` endpoint exists but frontend uses static data

### Page Structure
- Home (`/`) - Hero section with profile overview
- Presentation (`/presentation`) - About section with values, project, qualities
- Competences (`/competences`, `/competences/:id`) - Skills listing and detail pages
- Realisations (`/realisations`, `/realisations/:id`) - Project showcase
- Parcours (`/parcours`) - Career timeline
- Contact (`/contact`) - Contact form and information

### Design System
- Custom Tailwind configuration with CSS variables for colors
- Light/dark theme support with localStorage persistence
- Inter font for body text, JetBrains Mono for code
- Responsive design with mobile navigation

## External Dependencies

### Deployment
- **Firebase Hosting**: Static site deployment with SPA rewrites configured in `firebase.json`
- Production build outputs to `dist/public/`

### Database (Configured but Optional)
- **Drizzle ORM**: PostgreSQL configuration exists in `drizzle.config.ts`
- Requires `DATABASE_URL` environment variable if database features are enabled
- Currently unused as portfolio data is static

### UI Libraries
- **Radix UI**: Accessible component primitives (dialog, tabs, tooltip, etc.)
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant management
- **react-helmet-async**: SEO meta tag management

### Development Tools
- **Vite**: Development server with HMR
- **TypeScript**: Type checking across client, server, and shared code
- **tsx**: TypeScript execution for development server