# primus

## Theming

All design tokens live in `src/app/globals.css`:

- **Colours** ? edit the brand palette (`--brand-*`, `--accent-*`) in `:root`. Components only use semantic utilities such as `bg-primary`, `text-heading`, `text-body`, `border-line`, `bg-surface-inverse`.
- **Corner radius** ? the `@theme` radius scale controls `rounded-sm/md/lg/xl` site-wide.
- **Spacing & type** ? fluid `--section-y`, `--hero-y`, `--gutter`, `--text-display`, `--text-title`, `--text-lead` (used via `section`, `hero-y`, `container-x`, `text-display`, `text-title`, `text-lead`).
- **Aspect ratios** ? `aspect-square`, `aspect-video`, `aspect-photo`, `aspect-card`, `aspect-portrait`, `aspect-story`, `aspect-wide`, `aspect-banner`, `aspect-golden`; combine with `media` to crop images/videos to any ratio.
- **Screen shape** ? media queries adjust tokens for short landscape screens, portrait tablets and ultra-wide (21:9) displays.
