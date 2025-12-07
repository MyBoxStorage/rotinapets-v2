# Rotina Pets

## Overview

Rotina Pets is a wellness-focused web application that combines daily routine management with comprehensive pet care. The platform helps users organize their personal tasks while tracking the health, training, and schedules of their dogs and cats in a unified interface. Built as a full-stack TypeScript application, it emphasizes accessibility, calming design aesthetics, and seamless integration between human and pet routines.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing
- Path aliases configured (`@/` for client source, `@shared/` for shared code, `@assets/` for static assets)

**UI Component System**
- shadcn/ui component library based on Radix UI primitives
- Tailwind CSS for styling with custom design tokens matching the Rotina Pets theme
- Custom CSS variables for colors supporting both light and dark modes
- Design system follows "New York" style with neutral base color
- Specialized color schemes for dog-related (`--dog-primary`, `--dog-secondary`) and cat-related (`--cat-primary`, `--cat-secondary`) features

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local component state with React hooks for UI interactions
- Custom hooks pattern for reusable logic (`useAuth`, `useIsMobile`, `useToast`)

**Design Principles**
- Roboto font family throughout for consistency
- Calming color palette: light blue headers, soft green for wellness CTAs, orange for primary actions
- Responsive grid layout with mobile-first approach
- Accessibility-focused with WCAG 4.5:1 contrast ratios
- Minimalist whitespace and consistent 20px padding

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- Node.js runtime with ESM module system
- Custom middleware for logging, error handling, and request validation

**Authentication & Sessions**
- Replit Auth integration using OpenID Connect (OIDC)
- Passport.js strategy for authentication flow
- Express-session for session management
- PostgreSQL-backed session store using connect-pg-simple
- Session duration: 7 days with secure, httpOnly cookies

**API Design**
- RESTful endpoints under `/api` namespace
- Authentication middleware protecting routes requiring user context
- JSON request/response format
- Built-in request logging with response time tracking

### Data Storage

**Database**
- PostgreSQL as primary data store
- Drizzle ORM for type-safe database access and schema management
- Schema defined in TypeScript with automatic type inference
- Migration support via drizzle-kit

**Current Schema**
- `sessions` table: Required for session persistence (sid, sess JSON, expire timestamp)
- `users` table: User profiles with email, name, profile image, timestamps
- UUID generation for primary keys using PostgreSQL's `gen_random_uuid()`

**Data Access Pattern**
- Repository pattern with `IStorage` interface
- `DatabaseStorage` implementation handles user CRUD operations
- Upsert pattern for user creation/updates with conflict resolution

### Build & Deployment

**Development Mode**
- Vite dev server with HMR for client
- tsx for running TypeScript server directly
- Concurrent development of frontend and backend
- Error overlay for runtime errors

**Production Build**
- esbuild bundles server code into single `dist/index.cjs` file
- Selective bundling: Core dependencies bundled, others externalized
- Vite builds client to `dist/public` with optimizations
- Static file serving via Express in production

**Environment Configuration**
- `DATABASE_URL` required for PostgreSQL connection
- `SESSION_SECRET` for session encryption
- `ISSUER_URL` and `REPL_ID` for Replit Auth
- Development vs production behavior controlled by `NODE_ENV`

### Key Architectural Decisions

**Monorepo Structure**
- Shared code in `/shared` for types and schemas used by both client and server
- Avoids duplication and ensures type safety across boundaries
- Single tsconfig.json with path mappings for clean imports

**Type Safety End-to-End**
- Drizzle-zod integration generates Zod schemas from database schema
- TypeScript strict mode enabled
- Type inference from database schema to API responses

**Authentication Choice**
- Replit Auth chosen for seamless deployment on Replit platform
- OIDC standard ensures security and interoperability
- User data stored locally for quick access post-authentication

**Styling Approach**
- Utility-first with Tailwind for rapid development
- Component-scoped styles when needed
- CSS custom properties for theme consistency and dark mode support
- Design tokens defined at root level for reusability

## External Dependencies

### Third-Party Services

**Authentication**
- Replit Auth (OIDC provider) - Handles user authentication flow
- Session store backed by PostgreSQL instead of in-memory for production reliability

**Potential Future Integrations** (noted in design docs but not yet implemented)
- Google AdSense for monetization
- Mailchimp for newsletter functionality
- Affiliate marketing links for pet products
- YouTube embeds for training videos

### UI Component Libraries

- Radix UI: Accessible, unstyled component primitives (accordion, dialog, dropdown, etc.)
- shadcn/ui: Pre-styled components built on Radix with Tailwind
- Lucide React: Icon library for consistent iconography
- class-variance-authority (CVA): Type-safe component variants
- clsx + tailwind-merge: Utility for merging Tailwind classes

### Database & ORM

- pg (node-postgres): PostgreSQL driver
- Drizzle ORM: Type-safe ORM with migration support
- drizzle-zod: Automatic Zod schema generation from Drizzle schemas

### Form & Validation

- @hookform/resolvers: React Hook Form integration for validation
- Zod: Schema validation library
- zod-validation-error: User-friendly validation error messages

### Development Tools

- Vite plugins for Replit integration (cartographer, dev banner, runtime error modal)
- TypeScript for static typing across the stack
- tsx for running TypeScript without compilation in development

### Assets

- Custom generated images stored in `attached_assets/generated_images/`
- Images optimized for web (target <100KB)
- Alt text strategy for accessibility