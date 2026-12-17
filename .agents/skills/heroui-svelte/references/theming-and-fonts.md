# AvelixUI Light & Dark Theme Tokens & Typography Guide

## 1. Setup in Consumer App
In `src/app.css` / `layout.css`:
```css
@import 'tailwindcss';
@import 'avelix-ui/styles.css';
```
Wrap root layout in `<ThemeProvider defaultTheme="system">`, and optionally include `getThemeInitScript()` (or inline `<script>`) in `src/app.html` for zero-flash Light/Dark & Font restoration.

---

## 2. Core Surface & Semantic Color Classes

| Token Class | Light Value | Dark Value | Intended Usage |
| :--- | :--- | :--- | :--- |
| `bg-background` | `#FFFFFF` | `#000000` | Page canvas |
| `text-foreground` | `#11181C` | `#ECEDEE` | Primary headings & body text |
| `bg-content1` (`bg-surface`) | `#FFFFFF` | `#18181B` | Cards, Modals, Popovers, Tables |
| `bg-content2` | `#F4F4F5` | `#27272A` | Nested panels, Table headers |
| `bg-content3` | `#E4E4E7` | `#3F3F46` | Deeper tracks / Skeletons |
| `border-divider` | `rgba(17,17,17,0.15)` | `rgba(255,255,255,0.15)` | Hairline borders & separators |
| `text-default-500` | `#71717A` | `#A1A1AA` | Muted labels, secondary text |
| `text-default-400` | `#A1A1AA` | `#71717A` | Placeholders, helper descriptions |
| `bg-primary` / `text-primary` | `#006FEE` | `#006FEE` | Primary brand actions & focus |
| `bg-secondary` / `text-secondary` | `#7828C8` | `#9353D3` | Secondary brand accents |
| `bg-success` / `text-success` | `#17C964` | `#17C964` | Positive states |
| `bg-warning` / `text-warning` | `#F5A524` | `#F5A524` | Cautionary states |
| `bg-danger` / `text-danger` | `#F31260` | `#F31260` | Destructive actions & errors |

> **Inverted Scales:** `50`–`900` color stops automatically invert between Light and Dark mode (`bg-default-100`, `bg-primary-50`, etc.), so components never need `dark:` overrides for semantic scales.

---

## 3. Typography & Font Presets
Default font is **`Inter`** (`--avelix-font-sans`) paired with **`JetBrains Mono`** (`--avelix-font-mono`).

Switch theme or font programmatically using `useTheme()`:
```ts
import { useTheme, FONT_PRESETS } from 'avelix-ui';

const theme = useTheme();
theme.toggle(); // light <-> dark
theme.setTheme('dark'); // 'light' | 'dark' | 'system'
theme.setFont('geist'); // 'inter' | 'geist' | 'plus-jakarta-sans' | 'dm-sans' | 'manrope'
```
