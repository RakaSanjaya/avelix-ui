# AvelixUI Svelte — Element-by-Element Decision & Composition Guide

## 1. Forms & Input Consistency Rules
All 11 form inputs share `inputVariants` (`src/lib/components/input/input.variants.ts`):
- **Default `labelPlacement`**: `'outside'` (clean label above input; supports `'inside'` and `'outside-left'`).
- **4 Variants**: `'flat'` (default), `'bordered'`, `'faded'`, `'underlined'`.
- **3 Sizes**: `'sm'` (`h-8`), `'md'` (`h-10`), `'lg'` (`h-12`).
- **6 Colors**: `'default'`, `'primary'` (default), `'secondary'`, `'success'`, `'warning'`, `'danger'`.

### Form Validation with `<Form>`
```svelte
<script lang="ts">
  import { Form, Input, NumberInput, Select, Button } from 'avelix-ui';

  let email = $state('');
  let qty = $state<number | undefined>(1);
  let role = $state('dev');
  let errors = $state<Record<string, string>>({});

  function onSubmit(e: SubmitEvent) {
    e.preventDefault();
    errors = !email.includes('@') ? { email: 'Enter a valid email.' } : {};
  }
</script>

<Form validationErrors={errors} onsubmit={onSubmit} class="max-w-md">
  <Input name="email" label="Email" variant="bordered" bind:value={email} isRequired />
  <NumberInput name="qty" label="Seats" minValue={1} maxValue={100} bind:value={qty} />
  <Select
    name="role"
    label="Role"
    bind:value={role}
    items={[
      { value: 'dev', label: 'Developer' },
      { value: 'design', label: 'Designer' }
    ]}
  />
  <Button type="submit" color="primary">Save</Button>
</Form>
```

---

## 2. Compound Sub-Components Reference
All structural components support **both** dot-notation (`Modal.Content`) and flat imports (`ModalContent`):

- **`Card`**: `Card`, `Card.Header`, `Card.Body`, `Card.Footer`
- **`Modal`**: `Modal`, `Modal.Content` (exposes `{#snippet children({ close })}`), `Modal.Header`, `Modal.Body`, `Modal.Footer`
- **`Drawer`**: `Drawer`, `Drawer.Content` (exposes `{ close }`), `Drawer.Header`, `Drawer.Body`, `Drawer.Footer`
- **`Popover`**: `Popover`, `Popover.Trigger`, `Popover.Content`
- **`Dropdown`**: `Dropdown`, `Dropdown.Trigger`, `Dropdown.Menu`, `Dropdown.Section`, `Dropdown.Item`
- **`Listbox`**: `Listbox`, `Listbox.Section`, `Listbox.Item`
- **`Select`**: `Select`, `Select.Section`, `Select.Item` (or `items` prop)
- **`Tabs`**: `Tabs`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel` (or `items` prop)
- **`Accordion`**: `Accordion`, `Accordion.Item` (alias: `Disclosure`, `DisclosureItem`)
- **`Breadcrumbs`**: `Breadcrumbs`, `Breadcrumbs.Item`
- **`Navbar`**: `Navbar`, `Navbar.Brand`, `Navbar.Content`, `Navbar.Item`, `Navbar.MenuToggle`, `Navbar.Menu`, `Navbar.MenuItem`
- **`Table`**: `Table`, `Table.Header`, `Table.Column`, `Table.Body`, `Table.Row`, `Table.Cell`
- **`Chat`**: `Chat`, `Chat.Message` (`ChatMessage`), `Chat.Input` (`ChatInput`), `Chat.Typing` (`ChatTypingIndicator`), plus `ChatToolCall`, `ChatPromptSuggestions`, `ChatAttachment`
- **`Sidebar`**: `Sidebar`, `Sidebar.Group`, `Sidebar.Item`
- **`Timeline`**: `Timeline`, `Timeline.Item`
- **`Command & Layout`**: `CommandPalette` (`items: CommandItem[]`), `Stepper` (`items: StepItem[]`), `Dropzone`, `StatCard`, `EmptyState`, `SplitPane`

---

## 3. Toast Imperative API
Mount `<ToastProvider placement="bottom-right" />` once in `+layout.svelte`, then call anywhere:
```ts
import { addToast, toastQueue } from 'avelix-ui';

addToast({
  title: 'Saved!',
  description: 'Settings updated.',
  color: 'success',
  shouldShowTimeoutProgress: true
});

await toastQueue.promise(saveRequest(), {
  loading: 'Saving...',
  success: 'Saved successfully',
  error: 'Failed to save'
});
```

---

## 4. Built-in Svelte Actions
- `use:ripple` — AvelixUI pointer-origin CSS ripple on custom interactive elements.
- `use:autoResize` — Auto-height `<textarea>` growth (`{ minRows, maxRows, disabled }`).
- `use:clickOutside` — Lightweight outside pointer handler.

---

## 5. Date & Time Pattern (`@internationalized/date`)
All Date & Time fields reuse `inputVariants` (`variant`, `color`, `size`, `radius`, `isDisabled`, `isInvalid`, `isRequired`), and pickers portal cleanly at `z-[70]`:
```svelte
<script lang="ts">
  import { today, getLocalTimeZone, Time, type DateValue } from '@internationalized/date';
  import { DatePicker, TimeInput } from 'avelix-ui';

  let date = $state<DateValue | undefined>(today(getLocalTimeZone()));
  let time = $state<Time | undefined>(new Time(10, 30));
</script>

<DatePicker label="Due Date" variant="bordered" color="primary" bind:value={date} />
<TimeInput label="Reminder" variant="bordered" bind:value={time} />
```

---

## 6. Confirmation & Wizard Patterns (`AlertDialog`, `Stepper`, `Modal`)
- **`AlertDialog`**: Always pass semantic `color` (`'danger' | 'warning' | 'primary' | 'success' | 'default'`) for the leading status icon badge, and render action buttons inside `{#snippet actions({ close })}`.
- **`Stepper`**: Supports `variant="solid" | "flat" | "bordered"`, `size="sm" | "md" | "lg"`, `orientation="horizontal" | "vertical"`, `bind:activeStep`, and per-step `status?: 'completed' | 'current' | 'upcoming' | 'error'`.
- **`Modal`**: Uses `shadow="lg"`, hairline `border-divider/70`, `Modal.Header` bottom border, and `Modal.Footer` tinted action bar out of the box.

---

## 7. Full AI & Chat Screen Pattern
Compose standalone exports (`Chat`, `ChatMessage`, `ChatInput`, `ChatTypingIndicator`, `ChatToolCall`, `ChatPromptSuggestions`, `ChatAttachment`) inside `Chat`'s `header`, `emptyState`, default feed, and `footer` slots.

- `use:clickOutside` — Fires handler on pointerdown outside element.
