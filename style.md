# style.md

The one page every component is re-skinned against. Three references from
outside the web, described in words (the agent never sees them). Swap any of
them for your own and re-run the loop in `docs/design-loop.md`.

## Reference 1: a 1970s Swiss railway pocket timetable (SBB, printed)
- Space: dense on purpose. Rows are tight, about one line of air between groups, and margins are narrow but always the same.
- Space: columns line up so precisely that the alignment does the work boxes would do. Nothing is enclosed.
- Type: one grotesk in two weights. Regular for data, bold only for station names.
- Type: every number is tabular, so times stack in perfect columns. Sizes barely change; weight carries the hierarchy.
- Contrast: black on white. Red appears only for exceptions (cancelled, changed, today), never for decoration.

## Reference 2: a 1960s Braun product manual (printed, A5)
- Space: big white margins, especially at the top of each page. One idea per spread.
- Space: a strict left edge. Text hangs from it, and illustrations sit on the same grid.
- Type: small text sizes (about 9pt) with one large heading per page, set close to the text it introduces.
- Type: lowercase-friendly, no italics, no decoration, captions in the same face, only smaller.
- Contrast: mostly grey and black. A single signal colour marks the one control you should press.

## Reference 3: a land surveyor's field book (ruled, pencil and ink)
- Space: every entry sits on a ruled line; the rules divide content instead of boxes or cards.
- Space: a narrow left column for dates and station numbers, a wide right column for notes.
- Type: the left column is all figures; the right column is plain sentences.
- Type: headings are just the first entry of a page, written slightly larger, never centered.
- Contrast: ink for facts, pencil grey for annotations and metadata.

## Tokens (replace every default with these)
- Typeface: Archivo, one family only (400, 500, 600). Tabular figures for every number. No monospace.
- Colour: paper #ffffff, ink #111111, pencil #6e6e6e, rule #dedede, signal #e5231b (the only accent).
- Radius: 0 everywhere.
- Shadow: none, anywhere. Separation comes from 1px rules.
- Spacing: 4px base. Row padding 14px top and bottom, section gap 112px desktop and 72px phone, page margin max(20px, 5vw).
- Type scale: 13 / 15 / 17 / 44. Hierarchy comes from weight before size.
- Layout: a 180px left column (dates, labels, figures) and a single right column; content max 1080px.

## Banned
- More than one typeface (no mono fallback for "techy" labels either).
- More than one accent colour. Signal red is for "live", "now" and the one primary action.
- Card grids. Lists are ruled rows.
- A hero with two buttons. One primary action, everything else is a text link.
- Rounded corners, drop shadows, gradients, pill tabs, centered body text.
- Emoji and icon decoration; arrows (↗, →) are the only glyphs allowed.
