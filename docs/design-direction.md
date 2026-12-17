# Design direction: Nordic + Mediterranean

Bitdesal mixes two worlds: the calm of the Finnish years (Kivra) and the warmth of a Mediterranean
workshop in Elche. The site expresses both.

- **Nordic calm**: lots of air, light display weights, slate ink on frost, a lichen horizon line.
- **Mediterranean workshop**: one azulejo motif drawn in thin line, with a single cobalt tile;
  ochre as a small warm accent; sand for warm surfaces.

## Palette (`src/styles/theme.css`)

| Token | Hex | Use |
| --- | --- | --- |
| `--frost` | `#f2f4f3` | Page background |
| `--slate` | `#24303a` | Text, dark bands, footer |
| `--cobalt` | `#2a5aa8` | Primary actions, links |
| `--lichen` | `#7fa597` | Horizon line, tile outlines |
| `--ochre` | `#d9a23b` | Buttons on slate, tile centre |
| `--sand` | `#f1eadb` | Warm sections (`bg-secondary`) |
| `--mist` | `#e8edef` | Muted surfaces |

## Type

- **Bricolage Grotesque** (display, h1 to h4, light weights).
- **Hanken Grotesk** (body and UI).

Both are self-hosted in `public/fonts/` (SIL Open Font License).

## Rules

- One memorable element per page: the cobalt tile on the home page, the faint tile pattern on page heroes.
- No gradients on coloured bands: they are flat slate with the line pattern fading in from the right.
- The single page-load animation is the cobalt tile settling into place; it is off with reduced motion.
