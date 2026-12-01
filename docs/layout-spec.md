# Layout spec (written before building)

The page reads like a timetable of one person: a ruled list with a narrow
figure column on the left and plain sentences on the right. Every section is
the same shape, so the eye learns it once.

## Frame
- White page, margins `max(20px, 5vw)`, content up to 1080px.
- Every section: a label in the 180px left column (bold, 15px), content on the right. On phones the label sits above the content.
- Sections are separated by a full-width 1px rule and 112px of space.

## 1. Nav (shadcn navigation-menu)
- One line. Name left in 500 weight, then Projects, Writing, Links, Email as plain text links on the right.
- No background, no pill, no underline indicator. The hovered link turns signal red.

## 2. Profile
- Left column: "Halifax, NS" and today's figure-style date in pencil grey.
- Right column: a 44px statement in two lines, then one 17px sentence on study and availability.
- One primary button (shadcn button, square, ink fill): "Run my Kazakh model". It opens the dialog. Email is a text link next to it, not a second button.
- Below, three work rows in the same two-column rhythm: dates left in figures, "BoringX, creator" right. Then "full history → LinkedIn" as a pencil-grey text link.

## 2b. Record
- Rows like the work rows: the five facts (Liquid AI repost, NVIDIA grant, MDA Space 3rd, ex-Soup, YouTube channel), one per row, plain text. No strip of boxes.

## 3. This week (live)
- Left: "Commits / week" with a red dot meaning live.
- Right: six weekly figures in a tabular row, newest last and in signal red, each with its week date under it in pencil grey. No bars, no chart: the numbers are the picture, like a departure board.

## 4. Projects (shadcn card as ruled rows, beui input)
- A filter input (beui input, square, bottom rule only, label "Filter") above the list. Typing narrows the rows by name and description.
- Three groups in order: Products, Open source, Models. Each group label is a row in the left column.
- Each project is a card re-skinned into one ruled row: name (500) | one sentence | stat (stars or downloads, tabular) | ↗. No borders on the sides, no background, no radius.
- The LFM3-1.7B-Kazakh row carries a second line in pencil grey with the extraction results.

## 5. Writing
- Rows: date in figures left, title right, source in pencil grey at the far right.

## 6. Links
- Rows: service name left, handle right, ↗. Email row copies the address.

## 7. Footer
- One pencil-grey line: "updated N hours ago from GitHub + Hugging Face", and RSS.

## Dialog (shadcn dialog)
- Square, white, 1px ink border, no shadow, no overlay blur (a flat 40% black overlay).
- Title "Run LFM3-1.7B-Kazakh locally", one sentence of context, the Ollama command in a read-only field, a single "Copy" button, and a pencil note that the model is weak on facts (from the model card).
