# Portfolio Website

## Overview

A modern, interactive portfolio website built with React and Express, showcasing a developer's projects, skills, and professional information. The application features a single-page design with smooth scrolling navigation, dark/light theme toggle, animated statistics, project detail modals, contact form, and downloadable resume functionality. Built with shadcn/ui and Radix UI primitives for a polished, professional experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## Features Implemented

### Core Portfolio Features
- **Single-Page Layout**: Hero, About, Projects, Skills, and Contact sections
- **Smooth Scrolling Navigation**: Sticky navigation bar with active section highlighting
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Mobile Menu**: Hamburger menu for navigation on small screens

### Interactive Features
- **Dark/Light Theme Toggle**: Theme switcher with localStorage persistence and system preference detection
- **Animated Statistics**: Counter animations in About section (5+ years, 50+ projects, 30+ clients) triggered on scroll
- **Project Detail Modals**: Click "View Details" on any project to see comprehensive information including overview, technologies, challenges, and outcomes
- **Contact Form**: Functional contact form with client-side validation and success notifications
- **Resume Download**: One-click resume download button with user feedback
- **Toast Notifications**: User-friendly feedback for form submissions and actions

### Technical Highlights
- **Theme System**: Context-based theme provider with automatic dark mode support
- **Intersection Observer**: Performance-optimized animations triggered by scroll position
- **Form Handling**: Controlled form components with validation
- **Modal System**: Accessible dialogs using Radix UI primitives

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router. The application currently serves a single main portfolio page with hash-based navigation for smooth scrolling between sections.

**UI Component System**: Built on shadcn/ui (New York style variant) with Radix UI primitives providing accessible, unstyled component foundations. Components follow a consistent pattern using class-variance-authority for variant management and Tailwind CSS for styling.

**State Management**: TanStack Query (React Query) handles server state management and data fetching, configured with infinite stale time and disabled automatic refetching to optimize for static portfolio content.

**Styling Approach**: Tailwind CSS with custom CSS variables for theming, supporting dark mode through class-based toggle. Design system follows spacing primitives (multiples of 4), custom border radius variables, and a comprehensive color palette defined in CSS custom properties.

**Design Philosophy**: Reference-based modern portfolio design emphasizing bold typography (Inter/DM Sans primary, Space Grotesk/Outfit for accents), progressive disclosure through scroll-driven narrative, and sophisticated restraint with purposeful whitespace. The layout uses responsive grid systems (2-column for projects, 3-4 columns for skills) with glass-morphism effects and immersive hero sections.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with ESM module syntax.

**Development Setup**: Custom Vite integration in middleware mode for hot module replacement during development. Production builds bundle both frontend (Vite) and backend (esbuild) separately.

**Request Logging**: Custom middleware captures request duration and response bodies for API routes, with automatic truncation of long log lines.

**Storage Layer**: Currently uses in-memory storage (MemStorage class) implementing a simple CRUD interface for user management. This provides a foundation for future database integration while allowing rapid prototyping.

**Raw Body Handling**: Express JSON parser configured to preserve raw request body for potential webhook integrations or signature verification.

### Data Storage Solutions

**Schema Definition**: Drizzle ORM with PostgreSQL dialect defines the database schema. Currently includes a users table with UUID primary keys, username (unique), and password fields.

**Migration Strategy**: Schema changes managed through drizzle-kit with migrations stored in dedicated directory. Database credentials sourced from environment variables.

**Current Implementation**: Application uses an in-memory storage adapter (MemStorage) for development, with the architecture supporting seamless migration to PostgreSQL when persistence is required.

**Type Safety**: Drizzle-zod integration provides automatic Zod schema generation from database schemas, ensuring type-safe validation and consistent types across client and server.

### External Dependencies

**Database Service**: Configured for Neon Database (serverless PostgreSQL) via `@neondatabase/serverless` package, though currently operating with in-memory storage.

**UI Component Libraries**: 
- Radix UI primitives for 25+ accessible components (dialogs, dropdowns, tooltips, etc.)
- shadcn/ui configuration and patterns
- Embla Carousel for image carousels
- cmdk for command palette interfaces

**Utility Libraries**:
- date-fns for date manipulation
- class-variance-authority (CVA) for component variant management
- clsx and tailwind-merge for className composition
- Lucide React for icon system

**Form Handling**: React Hook Form with Hookform Resolvers for validation integration, supporting Zod schemas through drizzle-zod.

**Font Loading**: Google Fonts integration (Inter and Roboto families) with preconnect optimization and selective loading based on usage.

**Development Tools**: 
- Replit-specific Vite plugins for error overlay, code cartographer, and dev banner
- TypeScript for full type safety across the stack
- PostCSS with Tailwind CSS and Autoprefixer

**Session Management**: Connect-pg-simple available for PostgreSQL-backed session storage when authentication is implemented.