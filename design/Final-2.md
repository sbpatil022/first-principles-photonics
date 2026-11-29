# Final 2 — First Principles Photonics

Approved name: **Final 2**. Approved on 29 November 2026.

Visual reference: [Two-panel FPP logo with softened corners.png](https://chatgpt.com/library?file_id=libfile_0815885aa2dc8191a085a8d44a1f4b40&account_id=personal).

The SVG master is a vector reconstruction of the approved image. Use the saved SVGs for consistent future reproduction, rather than generating another image or substituting a font.

## Exact source files

- `src/assets/brand/final2.svg`: adaptive, transparent, fully outlined master used in the header.
- `public/brand/final2/fpp-final2-light.svg`: transparent light-theme export.
- `public/brand/final2/fpp-final2-dark.svg`: transparent dark-theme export.
- `design/final2.json`: version, reference identity, paths, proportions, colours and preservation rules.
- `scripts/generate-final2.mjs`: deterministic generator. Run `node scripts/generate-final2.mjs` from the repository root after an intentional specification change.
- `src/components/BrandLogo.astro`: imports the adaptive master directly.

## Appearance

| Element | Light | Dark |
| --- | --- | --- |
| Circuit gradient, lower left → upper right | `#0751FF` → `#8D36FA` | `#D95B32` → `#FF8738` |
| Detached square | `#FF7A2C` | `#8D36FA` |
| FPP and full name | `#081830` | `#F5F7FC` |
| Reference background (not included in SVG) | `#F7F8FB` | `#081321` |

FPP uses the original F2 geometric proportions and subtle corner easing. The custom letters are outlined, so no installed font is needed. The thin uppercase full name is also outlined.

The FPP bounds are x=206–526, y=27–130, giving width 320 and height 103 units. The caption is centred at x=366 with the same width of 320, y=138–150. It fits below the letters only. The symbol including its detached square is 140×103 units at x=53.4, y=27. Its gap to FPP is 12.6 units. The SVG viewBox is `45 19 489 140`. All elements scale together.

Corner easing uses a 2.8-unit tangent inset on the outer letter polygons and 1.4 on their counters; the circuit keeps its sharp bends. The descriptor outlines were made from Century Gothic Regular and frozen into the specification. The SVG is the source for future use.

## Site behaviour and future changes

The header keeps its existing accessible home-link label. Explicit `data-theme="light"` and `data-theme="dark"` select the palette; the system preference applies when no explicit light choice exists. Switching themes changes colours without replacing paths or moving the logo. No new browser script, dependency or font download is added.

Keep the descriptor, symbol and lettering together. Preserve their relative positions, gradient direction, aspect ratio and colours. Do not stretch, substitute live text, widen the descriptor, round the circuit tracks, or change the dot colour independently. Future redesigns should use a new named version so Final 2 remains recoverable.

Favicons and social previews remain separate existing assets; this update applies the full Final 2 lockup to the shared site header.
