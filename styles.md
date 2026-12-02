# Booklatch UI style guide

How to style anything in the Booklatch client so it looks consistent and works in light and dark mode.
All design tokens live in [`app/globals.css`](app/globals.css). This guide explains which ones to use, and when.

## The rules

1. **Colors come from tokens.** Use `text-foreground`, `bg-card`, `border-border`, and so on. Never use a raw palette class (`text-gray-500`, `bg-blue-600`) or a hex value.
2. **Text styles come from the type scale.** Use one class such as `text-h1` or `text-body`. Don't combine `text-2xl font-semibold leading-tight tracking-tight` by hand.
3. **Set color and type separately.** `text-h2 text-foreground` means "section title, default text color". The type class never sets a color, so the same `text-h2` works on a white card and on a navy panel.
4. **Don't write `dark:` for colors.** Tokens switch automatically when `<html>` gets the `.dark` class. If you need `dark:` to fix a color, you're using the wrong token.
5. **Import `cn` from `@/lib/utils`**, never from `"cn"` directly (see [Merging classes](#merging-classes-cn)).

## Typography

Each class sets font size, line height, weight and letter spacing together.

| Class | Size | Weight | Use for |
|---|---|---|---|
| `text-display` | 40px | 600 | Hero or marketing headline (public pages only) |
| `text-h1` | 30px | 600 | Page title, one per page |
| `text-h2` | 24px | 600 | Section title within a page |
| `text-h3` | 18px | 600 | Card, panel or dialog title |
| `text-lead` | 18px | 400 | Intro paragraph under a title |
| `text-body` | 14px | 400 | Default text: paragraphs, table cells, descriptions |
| `text-label` | 14px | 500 | Form labels, links, small headings, button-like text |
| `text-caption` | 12px | 400 | Hints, timestamps, footnotes, metadata |

```tsx
// ✅ Do
<h1 className="text-h1 text-foreground">Bookings</h1>
<p className="text-body text-muted-foreground">All confirmed and pending bookings.</p>

// ❌ Don't
<h1 className="text-3xl font-semibold tracking-tight text-gray-900">Bookings</h1>
```

**Pick the HTML tag for meaning and the class for looks.** A card title is often an `<h2>` or `<h3>` for screen readers, but visually it's `text-h3`. Each page has exactly one `<h1>`. Layouts must not add their own (the public layout's headline is a `<p>` for this reason).

**Responsive sizes** work like any Tailwind class: `text-h1 lg:text-display`.

**Overriding weight or spacing** is allowed when a design really needs it. Explicit utilities win over the scale's defaults: `text-body font-medium` is body text at 500 weight. If you find yourself overriding the same way in many places, add a scale step instead.

**Font:** everything uses Geist (`font-sans`, set on `<html>`); code uses Geist Mono (`font-mono`). You don't need to set a font family on headings.

## Colors

### Surfaces and their text

Each surface has a matching text color. Use them as pairs.

| Surface | Background | Main text | Secondary text |
|---|---|---|---|
| Page | `bg-background` | `text-foreground` | `text-muted-foreground` |
| Card / panel | `bg-card` | `text-card-foreground` | `text-muted-foreground` |
| Popover / dropdown | `bg-popover` | `text-popover-foreground` | `text-muted-foreground` |
| Subtle area (hover, tags) | `bg-muted` or `bg-accent` | `text-accent-foreground` | `text-muted-foreground` |
| Brand highlight (navy) | `bg-navy` | `text-navy-foreground` | `text-navy-muted-foreground` |
| Tile inside a navy card | `bg-navy-muted` | `text-navy-foreground` | `text-navy-muted-foreground` |
| Sidebar | `bg-sidebar` | `text-sidebar-foreground` | `text-muted-foreground` |

On navy, use `text-navy-muted-foreground` for secondary text, not `text-navy-foreground/70`. It's tuned for contrast (above 7:1 in both themes).

### Action and feedback colors

| Token | Use for |
|---|---|
| `primary` (+ `primary-foreground`) | Main buttons, active nav item, links, selected state |
| `secondary` (+ `secondary-foreground`) | Secondary buttons, light blue chips |
| `destructive` | Delete actions, errors, failed states |
| `info` | Informational highlights, links on navy |
| `success` | Completed, paid, confirmed |
| `warning` | Issues, overdue, needs attention |
| `border`, `input`, `ring` | Borders, input outlines, focus rings (already applied by the components) |

**Tinted badges and backgrounds:** use an opacity modifier on the token, for example `bg-success/10 text-success` or `bg-warning/15 text-warning`.

**Black ("inverse") button:** for the single most important action on a page, such as Sign in, use `bg-foreground text-background hover:bg-foreground/85` on a `Button`. It's near-black in light mode and turns light in dark mode, so it always stands out. Don't use `bg-black`, which stays black in dark mode and disappears against the dark background.

### Status colors (charts and status cards)

Use these consistently for workflow stages, so the same stage always has the same color across the app:

| Token | Stage |
|---|---|
| `chart-1` | In progress |
| `chart-2` | Development / draft |
| `chart-3` | Complete |
| `chart-4` | Review / QA |
| `chart-5` | Issue |

### Exceptions to the token rule

- **Canvas:** components that draw on a `<canvas>` (such as Magic UI's `FlickeringGrid`) can't read CSS variables, so they take a hex color. Use the hex value written next to the token in `globals.css` (for example `#38BDF8` for dark-mode `--info`), and add a comment saying which token it stands for.
- **Brand logos:** third-party logos keep their official colors, for example the multicolor Google "G" in `features/auth/components/google-icon.tsx`. Don't recolor them to match our palette.

### Coloring decorative components

Many decorative components (icons, Magic UI's `Meteors`) draw with `currentColor`, so you color them by setting a text token on them or on a wrapper: `<div className="text-info"><Meteors /></div>`. If a generated component hard-codes a palette color like `bg-zinc-500`, change it to `bg-current` and add a short `// Booklatch:` comment so the change is easy to spot after a CLI update.

## Spacing, size and shape

- **Spacing:** use Tailwind's scale (`gap-4`, `p-6`, `space-y-2`). Avoid arbitrary values like `p-[13px]`.
- **Corner radius:** use the radius scale, which follows `--radius`:
  - inputs and buttons use their component defaults
  - cards and panels: `rounded-2xl`
  - large page-level surfaces (e.g. the login card): `rounded-3xl`
- **Inputs on auth/marketing pages** use `className="h-10"` for a larger touch target. In the app, keep the component default.
- **Short screens:** use the `short:` variant (viewport 820px tall or less) to tighten full-height pages, for example `gap-6 short:gap-4` or `short:hidden` on nice-to-have content.
- **Shadows:** `shadow-sm` for raised cards in the app, `shadow-xl` only for hero surfaces.

## Components

### Where files go

Check these in order and use the first "yes":

1. Generated by a CLI (`shadcn add`, Magic UI)? → `components/ui/`
2. Used by only one feature? → `features/<feature>/components/`
3. Part of a page frame (backgrounds, sidebar, header, brand mark)? → `components/layout/`
4. A context provider wrapped around the app? → `components/providers/`
5. Reused across features? → `components/shared/`

File names are kebab-case (`brand-mark.tsx`), components are PascalCase named exports (`export function BrandMark`). Import with the `@/` alias, not `../`.

### Generated components (`components/ui/`)

Treat these as library code. If you need a variation, wrap the component in your own file instead of editing it, so the next CLI update doesn't overwrite your change. Use the component's props first (`variant`, `size`), and `className` only for layout (width, margins) or a different type step.

### Merging classes (`cn`)

Always import from `@/lib/utils`:

```ts
import { cn } from "@/lib/utils"
```

That `cn` knows our custom type scale. The plain `cn` package thinks `text-h1` is a *color* and drops `text-foreground` when both are present.

**After running `shadcn add`**, check the new file's import. The CLI writes `import { cn } from "cn"`, which you must change to `import { cn } from "@/lib/utils"`.

### Animated backgrounds

- Add `motion-reduce:hidden` to anything that moves, so users who turn off animations in their OS don't see it. Static patterns don't need it.
- Public pages pick their background in `components/layout/public-background.tsx`, keyed by the first URL segment.

## Adding a new token

1. **Color:** add the variable to both `:root` and `.dark` in `globals.css`, then register it in `@theme inline` as `--color-<name>: var(--<name>);`. The class `bg-<name>` / `text-<name>` then works.
2. **Type step:** add the `--text-<name>` group to the `@theme` typography block in `globals.css` **and** add `<name>` to the list in `lib/utils.ts`.
3. Add a row to the matching table in this guide.
4. If the new class doesn't show up, restart `pnpm dev`. The dev server sometimes caches theme changes.

## Review checklist

Before opening a PR, search your diff for:

- [ ] raw palette colors: `gray-`, `slate-`, `blue-`, `black`, `white`, or `#` hex in classes
- [ ] hand-built text styles: `text-xs` … `text-4xl` combined with `font-*` or `leading-*`
- [ ] `dark:` used to fix a color
- [ ] `import { cn } from "cn"`
- [ ] more than one `<h1>` on a page
- [ ] animated components without `motion-reduce:hidden`

## Known editor warning

VS Code shows "Unknown at rule @theme" in `globals.css`. This is the built-in CSS checker not knowing Tailwind syntax. It's harmless. Installing the Tailwind CSS IntelliSense extension removes it and adds class autocomplete.
