# AvelixUI

Accessible, modern UI component library for **Svelte 5** and **Tailwind CSS v4**, built with `bits-ui`, `tailwind-variants`, and TypeScript.

---

## Features

- **70+ Components** — Forms, data display, navigation, overlays, date & time pickers, charts, and AI/chat primitives.
- **Svelte 5 Native** — Built from the ground up using Svelte 5 runes and snippets.
- **Tailwind CSS v4 Ready** — CSS-first theme tokens, custom animations, and slot-based styling via `tailwind-variants` and `tailwind-merge`.
- **Accessible by Default** — Keyboard navigation, ARIA attributes, and focus management powered by `bits-ui` and tested with `@axe-core/playwright`.
- **Light & Dark Themes** — Built-in `ThemeProvider` and semantic CSS variables (`--avelix-*`).
- **Built-in MCP Server** — Ships with `avelix-ui-mcp` so AI coding assistants can inspect component props, slots, and theme tokens directly.

---

## Requirements

Peer dependencies:

- `svelte` `^5.0.0`
- `tailwindcss` `^4.0.0`

---

## Installation

```bash
# pnpm
pnpm add avelix-ui

# npm
npm install avelix-ui

# yarn
yarn add avelix-ui
```

---

## Setup

### 1. Import Styles

Import AvelixUI's stylesheet in your root CSS file (e.g. `src/app.css`) or root `+layout.svelte`:

```css
@import "tailwindcss";
@import "avelix-ui/styles.css";
```

### 2. Wrap Your App with `ThemeProvider`

In your root `+layout.svelte`:

```svelte
<script lang="ts">
	import '../app.css';
	import { ThemeProvider } from 'avelix-ui';

	let { children } = $props();
</script>

<ThemeProvider theme="light">
	{@render children()}
</ThemeProvider>
```

---

## Quick Usage

```svelte
<script lang="ts">
	import { Button, Card, Input } from 'avelix-ui';

	let email = $state('');
</script>

<Card class="max-w-md p-6 space-y-4">
	<h2 class="text-lg font-semibold">Sign In</h2>
	<Input label="Email" type="email" placeholder="you@example.com" bind:value={email} />
	<Button color="primary" variant="solid" class="w-full">Continue</Button>
</Card>
```

---

## Component Catalog

### Theme & Layout
`ThemeProvider` · `Surface` · `Divider` · `Spacer` · `ScrollShadow` · `SplitPane`

### Actions & Feedback
`Button` · `ToggleButton` · `Spinner` · `Progress` · `CircularProgress` · `Skeleton` · `Badge` · `Chip` · `TagGroup` · `Code` · `Snippet` · `Kbd` · `Alert` · `Link`

### Data Display & Navigation
`Avatar` · `User` · `ProfileCard` · `Card` · `StatCard` · `Charts` · `EmptyState` · `Timeline` · `Image` · `Breadcrumbs` · `Pagination` · `Tabs` · `Accordion` · `Navbar` · `Sidebar` · `Stepper` · `Toolbar`

### AI & Chat
`Chat` · `ChatMessage` · `ChatInput` · `ChatTyping` · `ChatToolCall` · `ChatPromptSuggestions` · `ChatAttachment`

### Forms & Inputs
`Form` · `Input` · `SearchField` · `Textarea` · `NumberInput` · `InputOtp` · `Checkbox` · `Radio` · `Switch` · `Slider` · `Dropzone`

### Overlays & Collections
`Modal` · `AlertDialog` · `Drawer` · `CommandPalette` · `Popover` · `Tooltip` · `Toast` · `Listbox` · `Dropdown` · `ContextMenu` · `Select` · `Autocomplete` · `Table`

### Date & Time
`Calendar` · `RangeCalendar` · `DateInput` · `TimeInput` · `DatePicker` · `DateRangePicker`

---

## Actions & Utilities

AvelixUI also exports Svelte actions and styling helpers:

- **Actions**: `ripple`, `autoResize`, `clickOutside`
- **Utilities**: `cn` (clsx + tailwind-merge), `tv` (`tailwind-variants`), `resolveSlotClasses`
- **Theme helper**: `avelix-ui/theme`

---

## MCP Server (`avelix-ui-mcp`)

This package includes a Model Context Protocol (MCP) server (`./mcp/server.mjs`) for AI agents to search components, read props/slots, and inspect theme tokens.

```bash
# Run locally
pnpm run mcp
```

Or configure it in your MCP client using the `avelix-ui-mcp` binary or pointing to `mcp/server.mjs`.

---

## Development

```bash
# Install dependencies
pnpm install

# Start the dev showcase server
pnpm dev

# Type-check with svelte-check
pnpm check

# Run unit & component tests (Vitest + Playwright)
pnpm test

# Build & package library
pnpm build
```

---

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request on [GitHub](https://github.com/RakaSanjaya/avelix-ui).

---

## License

Licensed under the [MIT License](./LICENSE).
