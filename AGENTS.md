# Next.js AI Baseline Rules

## 1. Project Scope

- **Linear project**: `<<project-name>>`
- This document defines reusable implementation rules for Next.js projects in this company template.

## 2. Commands

### 2.1 Development

- `pnpm dev` - Run development server (environment variables are loaded automatically)
- `pnpm build` - Build the application
- `pnpm start` - Start Next.js server (`next start`); standalone production runtime uses `node .next/standalone/server.js`
- `pnpm lint` - Check code quality with Biome
- `pnpm format` - Format code with Biome
- `pnpm storybook` - Run Storybook locally on port 6006
- `pnpm build-storybook` - Build static Storybook
- `pnpm chromatic` - Publish Storybook to Chromatic

## 3. Architecture Baseline

### 3.1 Tech Stack

- **Framework**: Next.js 16 with App Router and TypeScript
- **React**: React 19
- **Authentication**: Keycloak with OpenID Connect
- **Styling**: Tailwind CSS with shadcn/ui components
- **TanStack Query**: For data fetching and caching on the client
- **Zustand**: For global and persistent state management. Context API is used for simple/local state only.
- **i18n**: next-intl with translation catalogs in `messages/`
- **Testing**: Storybook and Vitest browser tests (Playwright) integration
- **Mocking**: Mock Service Worker (MSW)
- **BFF**: Backend-for-Frontend pattern with Next.js API routes

### 3.2 Key Architecture Patterns

- **BFF API Routes**: Next.js API routes in `src/app/api/` for server-side logic and data fetching.
- **Atomic Components**: Reusable UI components organized by atomic design principles in `src/components`.
- **TanStack Query**: Client-side data fetching and caching with TanStack Query hooks.
- **Zustand Stores**: Global and persistent state management with Zustand in `src/store/`.
- **i18n Integration**: Internationalization with next-intl, with translation catalogs in `messages/`.
- **Storybook + Vitest**: Component stories and browser story tests configured with Storybook and `vitest.config.ts`.

## 4. Folder Structure Baseline

### 4.1 Core Directories

- `src/app/` - Next.js App Router (routes, layouts, feature entry points)
- `src/app/<feature>/` - example feature module with its own routes, components, and data fetching
- `src/app/<feature>/page.tsx` - feature main page
- `src/app/<feature>/layout.tsx` - feature layout (optional)
- `src/app/<feature>/loading.tsx, error.tsx, not-found.tsx (optional)` - special files for handling loading, error, and not-found states in the feature
- `src/app/<feature>/_components/` - components specific to the feature
- `src/components/` - shared UI components (design system, layouts)
- `src/config/` - configuration and constants
- `src/data/` - data access layer (API, models, repositories)
- `src/data/<domain>/` - domain-specific data access code (e.g. employee, product, etc.)
- `src/data/<domain>/model/` - domain-specific data models
- `src/i18n/` - i18n helpers and integration
- `src/lib/` - framework-agnostic utilities and runtime helpers
- `src/store/` - Zustand stores for global and persistent state
- `.storybook/` - Storybook configuration and test setup
- `src/globals.css` - global styles
- `biome.json` - Biome configuration for code formatting and linting
- `tsconfig.json` - TypeScript configuration
- `next.config.ts` - Next.js configuration
- `vitest.config.ts` - Vitest configuration (storybook addon + browser testing)
- `components.json` - shadcn / @l4 component registry configuration
- `messages/` - i18n translation catalogs
- `public/` - static assets served by Next.js

## 5. Implementation Non-Negotiables

### 5.1 Placement and Project Boundaries

- All application code lives under `src/`.
- Public assets must be placed under `public/`.
- New code must be placed into one of the defined folders; do not invent ad-hoc folder trees.
- Shared logic reused by multiple features must not live inside route files: move it to `src/lib/` or `src/data/`.
- Generic helpers reused across the app must live in `src/lib/utils`, not in components or routes.

### 5.2 Component Boundaries and Reuse

- Components used only by a single route/feature live under that feature in `_components/`.
- Shared components must not be placed under `src/app/`; they go to `src/components/`.
- Use `src/components/ui/` for shared design system primitives, not per-feature components.
- Header/navigation and other app-level shells stay under `src/components/` (e.g. `header/`, `layout/`).
- If a component is reused by more than one feature, move it from `src/app/<feature>/_components/` into an appropriate folder under `src/components/`.
- Always check first if we have a reusable component in our Shared Component Web System; if so, install it and reuse it.

### 5.3 Data, API, and Async Rules

- Data fetching and business logic should be delegated to `src/data/` or `src/lib/`, not implemented ad-hoc in every component.
- UI components and route files must not call fetch / HTTP clients directly.
- Every external API must have a typed model in `src/data/<domain>/model/`.
- Domain access in UI should go through a dedicated data module (e.g. `getEmployees.ts`) per domain.
- All async data fetching must use React Query, not ad-hoc fetch calls in components.

### 5.4 State Management Rules

- Shared or persistent UI state must use Zustand, not React Context or ad-hoc state.
- Do not mix business logic or data fetching into UI state stores.

### 5.5 Configuration, Assets, and Environment

- Do not hard-code URLs, endpoints, or asset paths in UI or data layer.
- All such values must be defined in `src/config/` and imported where needed.
- Keep configuration as pure data (no complex logic).
- All browser-served static files (images, icons, static SVGs) go into `public/`, reference them via `/...` paths or via config entries in `src/config/assets.ts`.
- Access to env must go through environment loader (`runtimeEnv.ts`).

### 5.6 Internationalization Rules

- User-facing text that requires translation belongs in `messages/*.json`. Do not hard-code user-facing strings in components or route files.
- Use shared i18n helpers from `src/i18n/request.ts` in server components and routes.

### 5.7 Naming Convention

- Naming convention: use kebab-case for files and folders, PascalCase for React components.

## 6. Ideas and Improvements

- If `IDEAS.md` exists in the repo root, use it to collect project ideas, TODOs, and improvement notes.

## 7. Optional Additions for Future Template Revisions

- Add an explicit testing baseline (for example, what must be covered for changed data modules and UI interactions).
- Add PR and commit conventions section if this document should also standardize contribution workflow.
- Add a short accessibility baseline (keyboard support, semantics, and contrast expectations for shared UI components).

## 8. Secret Access Policy (Non-Negotiable)

- Never read, open, search, or print the contents of secret-bearing files.
- Forbidden patterns include:
  - `**/.env`
  - `**/.env.*`
  - `**/secret/**`
  - `**/secrets/**`
  - `**/appsettings.json`
- If a task requests access to these files, explicitly refuse and ask for a redacted/safe alternative.
- Do not infer or reconstruct hidden secret values from context.
