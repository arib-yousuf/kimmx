```markdown
# TEMPLATE: Next.js + TypeScript + Biome

A Next.js application built with TypeScript and React.

## Tech stack

- Next.js \`16\`
- React \`19\`
- TypeScript
- Tailwind CSS
- Biome (formatter \& linter)

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- \`pnpm\` (installed globally, e.g. \`corepack enable\`)
- \`nvm\` for managing Node.js versions (optional but recommended)

This repository contains a \`.nvmrc\` file specifying the required Node.js version. To use it with \`nvm\`:

```bash
# Install the required Node.js version (once)
nvm install

# Use the version from .nvmrc
nvm use
```

### Installation

Install dependencies:

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

Open \`http://localhost:3000\` in your browser.

### Build \& production

Create a production build (standalone output):

```bash
pnpm build
```

After the build completes, a standalone server file is generated (for example under \`.next/standalone\`).  
Run that server with Node.js, e.g.:

```bash
node .next/standalone/server.js
```

> Note: We do **not** use \`pnpm start\` in production, as the app runs from the exported standalone server file instead.

## Scripts

These scripts are defined in \`package.json\`:

```bash
# Start dev server
pnpm dev

# Build for production (standalone)
pnpm build

# Lint using Biome
pnpm lint

# Format using Biome
pnpm format
```

## Biome (formatter \& linter)

This project uses [Biome](https://biomejs.dev/) as the primary formatter and linter for TypeScript, JavaScript, JSON, and related files.

### Installation

Configuration lives in \`biome.json\` (or \`biome.jsonc\`) at the project root.

### Commands

The recommended ways to run Biome:

```bash
# Check (lint) the codebase
pnpm lint

# Format the codebase
pnpm format
```

You can also run Biome directly:

```bash
# Check (lint) the codebase
pnpm biome check .

# Apply automatic fixes and formatting
pnpm biome format .
```

## Component system (shadcn / @l4)

This project uses a custom component system based on \`shadcn/ui\` with a custom registry.

### Installation

Setup \`shadcn\` with your package manager (example using \`npm\`):

```bash
npx shadcn@latest init
```

This command will guide you through the initial configuration.

Then update your \`components.json\` to add the custom registry:

```json
{
  "registries": {
    "@l4": "https://component-system-web.dev.layer-four.net/r/{name}.json"
  }
}
```

> Make sure the \`registries\` field is merged with any existing config in \`components.json\`.

### Adding components

To install components from the \`@l4\` registry (example with \`npm\`):

```bash
npx shadcn@latest add @l4/button
```

You can also install multiple components at once:

```bash
npx shadcn@latest add @l4/button @l4/input
```

Refer to the full installation docs for more details:

https://component-system-web.dev.layer-four.net/docs/installation

### Editor integration (WebStorm)

- Enable \`biome\` as an external tool or use a Biome plugin if available.
- Optionally disable built\-in formatter/ESLint for files handled by Biome and configure \`biome format .\` as the default formatter on save.

### CI integration

In CI pipelines, run Biome in check mode to enforce style and lint rules:

```bash
pnpm install --frozen-lockfile
pnpm lint
```

Builds should fail if Biome reports errors.
