# Design standard

What "professional" means for this site, agreed 29 December 2026.

**Goal:** within 10 seconds, a visitor knows who John is, trusts the work, and wants to see more. Every page meets all 12 standards on mobile and desktop, in light and dark.

| Standard | Meaning |
| --- | --- |
| Clear UI conviction | One idea leads each page. Everything else is quieter. |
| Attention to the least detail | Sizes, spacing, and corners come from the tokens in `css/style.scss`. |
| Continuity | The same thing looks and behaves the same everywhere. |
| Brand | Recognisable with the logo covered. |
| Perfection | No known defects at release. |
| Humanity | A real person is present, in plain words. |
| Accessibility | WCAG AA. |
| Growth and trajectory | A visitor can see where John started and where the work is heading. |
| Extra mile | One memorable thing per page that helps explain the work. |
| Extensibility | New work appears without a redesign or hand-editing. |
| History | Past work is kept, dated, and credited. |
| Classic | Still looks right in five years. |

When they conflict: release in stages, but publish no known defects; keep layout and type quiet and let the work surprise; do not change the identity again without a strong reason.

## Rules

- **Type:** Instrument Sans, self-hosted, in seven sizes (`--text-1` to `--text-7`). Monospace is for code only.
- **Colour:** `--brand` orange is for the flower mark and the active page marker. Use `--accent` for links and small text, and `--accent-fill` behind white text.
- **Shape:** two corner sizes, `--radius-sm` for controls and `--radius-md` for pictures. Separate content with space and hairlines, not cards or shadows.
- **Arrows:** → stays on John's sites, including the blog. ↗ leaves them.
- **Identity:** the flower mark in the header, the signature in the footer.
- **Lists:** the home page builds its project, career, and writing lists from `data/work.ts`, `data/career.ts`, and `content/`.

The project illustrations and article charts have their own internal sizes and colours.

## Copy

- Write from a real detail: a number, a thing that broke, what the page had on it. If the sentence would fit anyone's portfolio, cut it.
- Say what John did. Name the team when others did part of it.
- No reasons, feelings, or audiences that John hasn't stated.
- A section heading doesn't need a sentence under it unless the sentence adds a fact.
- Say how a thing works, once and plainly. Don't argue with a version the reader hasn't seen ("it isn't X", "that doesn't prove Y").
- Mention a limit when it helps the reader judge the work, in one calm sentence.
- No em dashes. Avoid lists of three nouns that only name categories.
