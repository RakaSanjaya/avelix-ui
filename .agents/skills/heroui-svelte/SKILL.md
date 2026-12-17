---
name: avelix-ui
description: >-
  Complete guide, component decision matrix, and MCP workflow for building Svelte 5 + Tailwind CSS v4
  interfaces with the avelix-ui UI library. Use whenever creating UI pages, forms, tables, modals,
  navigation, date pickers, or Light/Dark themed layouts, or when choosing which AvelixUI Svelte component
  and element slots to use.
---

# AvelixUI Svelte UI Agent Skill

Follow this workflow whenever building, editing, or reviewing UI components using `avelix-ui` (Svelte 5 Runes + Tailwind CSS v4).

---

## Step 1: Query the `avelix-ui` MCP Server First

If `avelix-ui` MCP tools are connected, **always query them before guessing prop names or slots**:
1. **`recommend_component`**: Pass your UI requirement (e.g. `"confirm destructive delete"` or `"currency price input with stepper"`) to select the exact right component and see alternatives.
2. **`get_component_docs`**: Inspect exact exports, sub-components, `classNames` slots, variants, `$bindable` props, and Snippets.
3. **`get_component_source`**: Read live source code from `src/lib/components/<slug>/` when customizing slot behavior or complex compositions.
4. **`get_theme_tokens`**: Check Light & Dark semantic color classes and typography tokens (`Inter` default + `FONT_PRESETS`).

If MCP is unavailable, consult [component-decision-guide.md](./references/component-decision-guide.md) and [theming-and-fonts.md](./references/theming-and-fonts.md).

---

## Step 2: Quick Element Selection Matrix

| UI Need | Primary Component | Use This Instead When... |
| :--- | :--- | :--- |
| Single-line text / email / password | `Input` | `NumberInput` for numbers/currency; `SearchField` for search; `InputOtp` for OTP codes; `Textarea` for multi-line |
| Pick 1 from short list (2–5 items) | `RadioGroup` + `Radio` | `Select` for >5 items (`isSearchable` for search inside popover); `Autocomplete` for inline typed combobox |
| Pick multiple choices | `CheckboxGroup` + `Checkbox` | `Select selectionMode="multiple"` for long lists; `TagGroup` for pill tags |
| Instant on/off setting | `Switch` | `ToggleButton` for toolbar/view states; `Checkbox` inside submitted forms |
| Visual numeric / range slider | `Slider` | `NumberInput` for exact typed numbers |
| Date / Time input | `DatePicker` / `TimeInput` | `DateRangePicker` for start–end range; `Calendar` / `RangeCalendar` for inline grids; `DateInput` for popup-free segments |
| Action button / link | `Button` / `ButtonGroup` | `Link` for inline text navigation; `ToggleButton` for stateful toggle |
| Status pill / counter | `Chip` (tags/status) / `Badge` (corner count or inline pill) | `Alert` for persistent page banners; `Toast` (`addToast`) for transient popups |
| Dialog / Confirmation / Command | `Modal` (hairline dividers + blur scrim) | `AlertDialog` (pass `color="danger" \| "warning" \| "primary"` for icon badge) for confirmations; `CommandPalette` for `⌘K` menus; `Drawer` for slide-in panels |
| Hover hint vs Rich menu | `Tooltip` (read-only hint) | `Popover` (interactive content); `Dropdown` (action menu); `ContextMenu` (right-click) |
| Data list / Data table | `Table` (multi-column + sort + checkbox select) | `Listbox` for single-column selectable menus |
| KPI / Metric card | `StatCard` (value + trend + sparkline) | `Card` for general custom content layouts |
| Empty / zero-results panel | `EmptyState` (icon + title + actions) | `Alert` for inline warning/status banners |
| Chronological activity feed | `Timeline` (`Timeline.Item`) | `Stepper` (`variant="solid" \| "flat" \| "bordered"`, horizontal/vertical) for interactive wizard steps |
| AI / Team Chat UI | `Chat` + `ChatMessage` + `ChatInput` + `ChatTypingIndicator` + `ChatToolCall` + `ChatPromptSuggestions` + `ChatAttachment` | `Textarea` alone for plain form multi-line fields |
| Command menu (`⌘K`) | `CommandPalette` (grouped searchable modal) | `Autocomplete` for inline form option selection |
| App sidebar / Wizard steps | `Sidebar` (collapsible rail) / `Stepper` | `Navbar` for top horizontal bars; `Tabs` for in-page view switches |
| Drag-and-drop upload | `Dropzone` (file filter + size limit + list) | `Input type="text"` for plain string inputs |
| Resizable split panels | `SplitPane` (pointer + keyboard resize) | `Surface` / `Card` for non-resizable static boxes |
| Container / Surface | `Card` (Header/Body/Footer) | `Surface` for lightweight content1–content3 containers |

---

## Step 3: Mandatory Svelte 5 & Tailwind v4 Rules

1. **Always use Svelte 5 Runes & Two-Way Bindings**:
   - Use `$state(...)`, `$derived(...)`, and `bind:value`, `bind:isSelected`, `bind:isOpen`, `bind:selectedKeys`, `bind:page`, `bind:sortDescriptor`, `bind:activeStep`, `bind:activeKey`, `bind:files`, `bind:size`.
   - **Never pass `$derived(...)` directly into a `$bindable` prop** (`bind:` or mutating child); pass a mutable `$state` or use change callbacks.
2. **Use `@internationalized/date` for Date & Time Values**:
   - `DatePicker`, `DateRangePicker`, `DateInput`, `TimeInput`, `Calendar`, and `RangeCalendar` expect `DateValue` / `Time` objects (`today(getLocalTimeZone())`, `parseDate('2026-12-08')`, `new Time(10, 30)`), never raw JS `Date`.
   - Pickers use `Portal` + `z-[70]` so they never clip inside `Modal`, `Card`, or `Drawer`.
3. **Never Shadow Snippet Names**:
   - When passing a Snippet like `{#snippet startContent()}`, ensure you don't collide with same-named props inside wrapper components (alias the prop as `startContent: customStartContent` if forwarding).
4. **Never Hardcode Light/Dark Hex Colors**:
   - Use semantic AvelixUI classes so Light and Dark themes adapt automatically:
     - Canvas & surfaces: `bg-background`, `bg-content1`, `bg-content2`, `bg-content3`
     - Text & muted text: `text-foreground`, `text-default-500`, `text-default-400`
     - Borders & dividers: `border-divider/60`, `divide-divider/50`
     - Intents: `primary`, `secondary`, `success`, `warning`, `danger` (plus `-foreground` pairs and `50`–`900` stops)
5. **Customize Inner Elements via `classNames` Slots**:
   - Every composite component accepts `classNames={{ slotName: '...' }}` powered by `tailwind-variants` + AvelixUI-aware `twMerge` (via `cn()`).
6. **Respect User Verification Workflow**:
   - When working in this workspace (`d:\ui-library-svelte-avelix`), check if the user prefers testing directly in their dev server (`http://localhost:5174/`) before running heavy build/test commands unless requested.
