# Citadel UI

A **copy-paste component library** for React Native and Expo, following the
[shadcn/ui](https://ui.shadcn.com) philosophy. Own your components, own your
styles.

Built with [NativeWind](https://www.nativewind.dev) (Tailwind CSS for React
Native), [class-variance-authority](https://cva.style), and
[Expo](https://expo.dev).

## Packages

| Package                          | Description                                              |
| -------------------------------- | -------------------------------------------------------- |
| [`packages/ui`](packages/ui)     | Component library source — Button, Text, Card            |
| [`packages/cli`](packages/cli)   | shadcn-style CLI for adding components to your project   |
| [`apps/showcase`](apps/showcase) | Expo app with Storybook for on-device component browsing |
| [`apps/docs`](apps/docs)         | Fumadocs + Next.js documentation site                    |

## Quick Start

### Use the CLI

```bash
# Initialize Citadel UI in your Expo project
npx @citadel/cli init

# Add components
npx @citadel/cli add button card text
```

### Manual

Copy component files from `packages/ui/src/components/` into your project and
install peer dependencies (`class-variance-authority`, `clsx`,
`tailwind-merge`).

## Development

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io) 9+

### Setup

```bash
pnpm install
```

### Commands

```bash
# Run all packages in dev mode
pnpm dev

# Build all packages
pnpm build

# Run the Expo showcase app
pnpm --filter @citadel/showcase start

# Run the docs site
pnpm --filter @citadel/docs dev

# Build the component registry (JSON files for the CLI)
pnpm --filter @citadel/ui build:registry

# Lint
pnpm lint

# Format
pnpm format

# Type check
pnpm typecheck
```

## Components

### Button

Pressable element with 6 visual variants and 4 size options.

```tsx
import { Button } from "~/components/ui/button";

<Button variant="default" size="default" label="Press me" />
<Button variant="outline" size="sm" label="Outline" />
<Button variant="destructive" label="Delete" />
```

**Variants:** `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
**Sizes:** `default`, `sm`, `lg`, `icon`

### Text

Styled text primitive that integrates with NativeWind.

```tsx
import { Text } from "~/components/ui/text";

<Text>Base text</Text>
<Text className="text-2xl font-bold">Heading</Text>
<Text className="text-sm text-muted-foreground">Muted</Text>
```

### Card

Composable container with header, title, description, content, and footer.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from "~/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Hello</CardTitle>
  </CardHeader>
  <CardContent>
    <Text>Card body</Text>
  </CardContent>
</Card>;
```

## Project Structure

```
citadel/
├── apps/
│   ├── docs/          # Fumadocs + Next.js documentation
│   └── showcase/      # Expo + Storybook showcase app
├── packages/
│   ├── cli/           # shadcn-style CLI (Commander.js)
│   └── ui/            # Component library source
├── turbo.json         # Turborepo pipeline
├── pnpm-workspace.yaml
├── eslint.config.mjs
└── .prettierrc
```

## Tech Stack

- **Monorepo:** pnpm workspaces + Turborepo
- **Components:** React Native + NativeWind v4 + CVA
- **Showcase:** Expo SDK 52 + Storybook for React Native v10
- **Docs:** Next.js 15 + Fumadocs + Tailwind CSS v4
- **CLI:** Commander.js + Zod + tsup
- **Linting:** ESLint 10 (flat config) + typescript-eslint
- **Formatting:** Prettier

## License

MIT
