# Design loop log

Method: fetch parts from the libraries, replace every default token with
`style.md` before placing anything, write `docs/layout-spec.md` first, build,
screenshot, then list 5 things in the screenshot that a default shadcn page
also has. Fix each, repeat until the list is empty.

## Parts
| Part | Library | Registry file |
|---|---|---|
| Button | shadcn/ui | ui.shadcn.com/r/styles/new-york-v4/button.json |
| Card | shadcn/ui | ui.shadcn.com/r/styles/new-york-v4/card.json |
| Navigation menu | shadcn/ui | ui.shadcn.com/r/styles/new-york-v4/navigation-menu.json |
| Dialog | shadcn/ui | ui.shadcn.com/r/styles/new-york-v4/dialog.json |
| Input | beui | beui.dev/r/input.json |

rareui.com returned a Vercel bot checkpoint (HTTP 429) to every request, so no
parts came from it.

## Token replacement (before placing anything)
- Font: Geist / system → Archivo only (no mono anywhere).
- Colour: `primary`, `muted-foreground`, `border`, `ring`, `destructive` → ink, pencil, rule, signal.
- Radius: `rounded-md`, `rounded-xl`, `rounded-full`, `rounded-lg` → `rounded-none`.
- Shadow: `shadow-xs`, `shadow-sm`, `shadow-lg`, focus rings → none (1px rules, 2px signal outline on focus).
- Spacing: shadcn `px-6 py-6 gap-6` card padding → 14px row padding on a 4px base.

## Round 1: what a default shadcn page also has
1. A black filled primary button with a white label next to a quieter link (the stock default + ghost pair). **Fix:** the one control to press takes the signal colour, per the Braun manual reference.
2. Muted grey description text on every row, so the whole list reads washed out. **Fix:** facts in ink, pencil grey only for dates, figures and meta, per the field book.
3. A stacked form field: label above, placeholder inside. **Fix:** the label sits inline on the rule, like a field-book entry.
4. A large headline with tight negative tracking (the stock hero heading). **Fix:** tracking 0, hierarchy from weight.
5. Brand left, links right, full-width rule (the stock site header). **Fix:** the nav sits on the section grid: name in the label column, links in the body column, like a timetable header.

Also fixed: the proof line under LFM3-1.7B-Kazakh didn't line up with the description column, and the link labels were inconsistently lowercased.

## Round 2
1. The dialog auto-focuses its field and selects the text, clipping the command. **Fix:** focus moves to the Copy button.
2. The dialog is centred on a dimmed overlay (the stock modal position). **Fix:** it hangs from the body column under the nav with a 2px ink top rule, like a manual page.
3. Muted grey description under the dialog title. **Fix:** ink.
4. A left-heavy hero with a dead right side (copy capped near 34em). **Fix:** the statement, lede and work rows run the full body column.
5. Grey role text after company names. **Fix:** ink.

## Round 3
1. The dialog anchoring didn't apply, because Tailwind v4 moves with the `translate` property, not `transform`. **Fix:** `translate: none`.
2. The Record list repeated the Soup line from the work rows, with inconsistent casing. **Fix:** removed the duplicate and wrote each fact as a full phrase.

Only two items were left, so this list stopped short of five.

## Round 4
- Phone dialog: the command was clipped in the field. **Fix:** the label stacks above the field below 560px.
- Nothing left that a default shadcn page also has. The list is empty.
