# Forge Design System

Tokens, icons and React components of Forge products, documented in Storybook.

## Work on the system

| Command | What it does |
|---|---|
| `npm run storybook` | Opens the documentation at http://localhost:6006. |
| `npm run tokens` | Builds `src/tokens/tokens.generated.css` from the JSON files in `src/tokens`. |
| `npm run icons` | Builds `src/icons/icons.generated.ts` from `src/icons/svg` and `src/icons/usage.json`. |
| `npm run lint` and `npm run lint:css` | Check the code and the styles of components. |
| `npm run build:lib` | Builds the package into `dist`. |
| `npm pack` | Builds the package and packs it into `forge-design-system-<version>.tgz`. |

## Use the system in a product

A product installs the packed file and never copies sources:

```bash
npm install ../forge-design-system/forge-design-system-<version>.tgz
```

```tsx
import 'forge-design-system/styles.css';
import { Button, PlusIcon } from 'forge-design-system';
```

The package carries a guide for AI agents with the rules, every component and every token: `dist/AGENTS.md`, in a product `node_modules/forge-design-system/dist/AGENTS.md`. The guide is generated from the sources by `npm run build:lib`.

## Release a version

1. Change `version` in `package.json`.
2. Run `npm pack`.
3. In the product, install the new file. A product keeps its version until someone installs another one.
