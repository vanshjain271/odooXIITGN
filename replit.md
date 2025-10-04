# Expense Management System

## Overview

An enterprise expense management application built with React frontend and Express backend. The system supports multi-role workflows (Admin, Manager, Employee), multi-currency expense tracking, approval workflows, and OCR-based receipt processing. The application is designed for data-heavy operations with extensive tables and complex user interactions across different organizational roles.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript using Vite as the build system
- Single Page Application (SPA) with client-side routing
- Component structure organized under `client/src/components/`

**UI Design System**
- Carbon Design System principles adapted for enterprise use
- Shadcn UI component library with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- IBM Plex Sans for UI elements, IBM Plex Mono for numerical data
- Support for light and dark themes via CSS custom properties

**State Management**
- TanStack Query (React Query) for server state management
- Local component state with React hooks
- Custom query client with credential-based authentication

**Component Architecture**
- Role-based dashboard components (Admin, Manager, Employee)
- Reusable UI components from Shadcn library
- AppShell wrapper providing navigation and layout structure
- Example components for development and testing

### Backend Architecture

**Framework & Runtime**
- Node.js with Express server
- TypeScript with ESNext modules
- Development hot-reload using tsx

**API Design**
- RESTful API with `/api` prefix for all endpoints
- JWT-based authentication system
- Session management with connect-pg-simple
- Structured route registration pattern

**Data Layer**
- In-memory storage implementation (MemStorage) for development
- Interface-based storage abstraction (IStorage) for future database integration
- Ready for Drizzle ORM integration with PostgreSQL

**Database Schema (Planned)**
- **Companies**: Store organization data with default currency and country
- **Users**: Multi-role support (Admin/Manager/Employee) with hierarchical management structure
- **Expenses**: Track expense submissions with multi-currency support, status workflows, and receipt attachments
- **Approvals**: Sequential approval tracking with comments and timestamps
- **Approval Rules**: Configurable workflow rules (sequential, percentage-based, specific approvers, hybrid)

### Authentication & Authorization

**Authentication Flow**
- JWT token-based authentication
- Credential-based requests with cookie storage
- Initial signup creates company and admin user automatically
- Role-based access control for API endpoints

**User Roles**
- **Admin**: User management, approval rule configuration, company settings
- **Manager**: Approve/reject team expenses, view team reports
- **Employee**: Submit expenses, track submission status

### External Dependencies

**Required External Services**
- **REST Countries API** (`https://restcountries.com/v3.1/all`) - Fetches country currency data during company signup
- **OCR Service** (planned) - Extracts expense data from receipt images

**Database**
- PostgreSQL via Neon serverless with WebSocket support
- Drizzle ORM for type-safe database operations
- Migration management with drizzle-kit

**Third-Party Libraries**
- **@neondatabase/serverless**: PostgreSQL client optimized for serverless environments
- **Radix UI**: Accessible component primitives for complex UI patterns
- **TanStack Query**: Async state management and caching
- **Zod**: Runtime type validation with drizzle-zod integration
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Type-safe component variants

**Development Tools**
- Replit-specific plugins for development banner and error handling
- WebSocket support (ws library) for Neon database connections
- PostCSS with Tailwind and Autoprefixer for CSS processing

### Deployment Configuration

**Build Process**
- Frontend: Vite builds to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- Production mode uses compiled artifacts
- Development mode uses Vite dev server with HMR

**Environment Variables**
- `DATABASE_URL`: PostgreSQL connection string (required)
- `NODE_ENV`: Environment mode (development/production)
- `REPL_ID`: Replit-specific identifier for development features