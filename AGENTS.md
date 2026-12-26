# bildhauer-volkmar-kuehn.de

Website of the sculptor Volkmar Kühn.

## Commands

```bash
pnpm dev                           # frontend only; PHP on Herd or `composer start`
pnpm build
pnpm lint
pnpm format:check
pnpm test:types
scripts/sync-content.sh --upload   # dry run; --apply rsyncs storage/content (not in git), --download pulls
```

## Conventions

- A style goes into the markup as classes; equal chains of four or more classes in one file share a PHP variable. Exceptions:
  - Whole markup that repeats across files becomes a snippet.
  - A chain in several files becomes a shortcut in `uno.config.ts` when a change in one must reach the others, and moves back once a single file uses it. A shortcut name that starts with a variant, such as `hover-` or `link-`, generates nothing.
  - `src/styles/components/*.css` holds styles for markup outside `cli.entry.patterns` (a lone utility goes in the safelist), selectors that need another file's element beyond `group`, `@keyframes`, `@supports`, `@starting-style`, `::highlight()`, vendor pseudo-elements beyond hiding one, and any single class over about 200 characters.
- `style` attributes hold only values PHP computes.
- UnoCSS class order: shortcuts/marker utilities (`hyphenate`,
  …) → `[--var:…]` assignments → position/layout → display/flex/grid → spacing →
  sizing → typography → colors/background → border → effects/transitions →
  `after:`/`before:` block → state variants → breakpoint block last. Everything
  with a breakpoint prefix (`md:p-5xl`, `max-md:text-sm`) gathers at the very end
  of the string: `max-*` first, then ascending `sm:` → `md:` → `lg:` → `xl:`;
  within one breakpoint loosely follow the base group order, with breakpoint+state
  combos at the end of that run. Loose ordering within groups.
- The UnoCSS scanner misses a class glued to `<?php` or built from parts. A running `unocss --watch` sees a new file only after a restart.
