# Nexus Compliance Platform

## Overview
The Nexus Compliance Platform is a multi-tenant system designed for querying judicial processes via the Bigdatacorp API. Its primary goal is to reduce operational costs by up to 60% through an intelligent caching mechanism, ensure data security with Row Level Security (RLS), and automate legal risk analysis for lead and reseller approval. The platform aims to streamline compliance checks and provide a robust, secure, and cost-effective solution for businesses.

## User Preferences
I want iterative development, with explanations provided in a simple language. Before making any major changes, ask me for confirmation.

## System Architecture

### UI/UX Decisions
The frontend utilizes React 18 with TypeScript, Vite, TailwindCSS, and shadcn/ui for a modern and responsive user experience. It includes reusable UI components and dedicated pages for Dashboard and History.

### Technical Implementations
- **Frontend**: React 18 + TypeScript + Vite + TailwindCSS + shadcn/ui
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL (Neon) managed with Drizzle ORM
- **Deployment**: Replit Autoscale for cost-effective and stateless deployment.
- **Data Protection**:
    - Never stores CPF in plain text.
    - Uses SHA-256 hashing for cache lookups (irreversible).
    - Employs AES-256 encryption for CPF data during auditing (decryptable with key).
    - Designed for Row Level Security (RLS) to ensure strict tenant isolation within PostgreSQL.
- **Intelligent Caching**: Implements a unified cache for CPF queries. The first query to Bigdatacorp costs R$0.07, while subsequent queries for the same CPF within 30 days are served from the cache at no additional cost, leading to significant savings.
- **Risk Analysis Algorithm**: Automatically calculates a risk score (0.00 - 10.00) based on factors like total lawsuits, lawsuits as defendant/author, active processes, and criminal/labor processes. This score drives automated classification into "approved," "rejected," or "manual_review" statuses.
- **Bigdatacorp Client**: Includes a robust client with retry mechanisms and rate limiting (2 requests/second) to handle API interactions effectively.

### Feature Specifications
- **API Endpoints**: Provides endpoints for checking compliance (`/api/compliance/check`), retrieving aggregated statistics (`/api/compliance/stats`), accessing recent and historical queries (`/api/compliance/recent`, `/api/compliance/history`), fetching specific checks (`/api/compliance/check/:id`), re-processing risk analysis (`/api/compliance/reprocess/:id`), and health checks (`/api/health`).
- **Database Schema**: Key tables include `tenants_registry` for multi-tenant management, `datacorp_checks` for storing cached CPF queries with compliance status, risk scores, and expiration dates, and `compliance_audit_log` for tracking all user actions.
- **Automated Classification Rules**: Defines clear rules for assigning statuses (rejected, manual_review, approved, error, pending) based on the calculated risk score and specific lawsuit criteria (e.g., criminal processes).

## Recent Changes

### November 13, 2025 - 100% API Data Transparency Implementation
Implemented complete transparency of all Bigdatacorp API data in the frontend modal:

**Added Fields:**
- ✅ **MatchKeys** - Now displays the API's match keys for query validation
- ✅ **QueryId** - API query identifier for support/tracking
- ✅ **ElapsedMilliseconds** - API response time
- ✅ **QueryDate** - Exact API query timestamp
- ✅ **Status Code & Message** - API status information
- ✅ **Evidences** - Additional API evidence data

**Fixed Data Suppression Issues:**
- ✅ **UpdateTimeline** - Now shows BOTH Date AND PublicationDate when API returns both (no longer uses fallback)
- ✅ **UpdateTimeline** - Now shows BOTH Description AND Content when API returns both (no longer uses fallback)
- ✅ **DecisionList** - Now shows BOTH Description AND Content when API returns both (no longer uses fallback)

**Result:** The frontend now displays 100% of data returned by the Bigdatacorp API. No fields are hidden or suppressed, even when values are identical. Users can see exactly what the API returned for full transparency and debugging.

## Replit Setup (November 13, 2025)

### Environment Configuration
The project has been successfully configured for the Replit environment:

**Development Server:**
- Configured workflow running on port 5000
- Frontend: Vite dev server with HMR enabled
- Backend: Express server with TypeScript via tsx
- Server binds to 0.0.0.0:5000 for Replit proxy compatibility
- Vite configured with proper HMR settings (WSS protocol, port 443)

**Database:**
- PostgreSQL database provisioned and connected
- Schema pushed successfully using Drizzle Kit
- Demo tenant automatically seeded on startup

**Deployment:**
- Configured for Replit Autoscale deployment
- Build command: `npm run build`
- Start command: `npm run start`
- Production-ready with optimized builds

### Required Environment Variables
The following secrets need to be configured in Replit Secrets for full functionality:

**Optional (for Bigdatacorp API integration):**
- `CHAVE_TOKEN` - Bigdatacorp API access token
- `TOKEN_ID` - Bigdatacorp API token identifier
- `ENCRYPTION_KEY` - 32-character key for AES-256 encryption (defaults to dev key if not set)

**Auto-configured:**
- `DATABASE_URL` - PostgreSQL connection string (automatically set by Replit)

**Note:** The app runs without API keys, but compliance checking functionality requires `CHAVE_TOKEN` and `TOKEN_ID` to be configured.

### Project Structure
```
├── client/          # React frontend (Vite + TypeScript)
├── server/          # Express backend (TypeScript)
├── shared/          # Shared schema and types
├── attached_assets/ # Static assets
├── vite.config.ts   # Vite configuration
├── package.json     # Dependencies and scripts
└── drizzle.config.ts # Database configuration
```

## External Dependencies
- **Bigdatacorp API**: Used for judicial process queries.
- **PostgreSQL (Neon)**: Serves as the primary database.
- **Drizzle ORM**: Used for database interaction and schema management.