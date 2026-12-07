# ADR-0085 Text boxes: prose with $$…$$ formulas, typed in place

## Context

A text object (`text(P, "…")`, ADR-0011) is a one-line label: Geomdraw's Text tool asks for an
anchor, then the string in the tool bar, and draws it in the label face with the label grammar
(`M_a`, `\alpha`). Olympiad figures need notes beside the figure ("Area = πr²", a lemma, a
hint): several lines, real formulas, a font and a background, typed where they go, as in
GeoGebra's text box. Nothing in the document said how such a box looks, so it could not be
saved, undone, exported or written in the text.

## Decision

1. **A text box is a text with the `box` style** (Style `box`, `font` = sans | serif | mono,
   `size` CSS px in [6, 96], `fill` a colour, `boxWidth` CSS px in [40, 2000]; in the language
   `box`, `font=`, `size=`, `fill=`, `box_width=`, after `digits`). Its anchor is its top-left
   corner. A text without `box` is drawn, printed and exported exactly as before; its string
   is still read with the label grammar.
2. **Its string is prose and `$$…$$` formulas** (scene `text-box.ts`, `boxSegments`): line
   breaks kept; an unclosed `$$` (a formula being typed) is prose from there on, character for
   character; an empty formula is prose. The string is the document's, escaped by the
   language's quoting (`\n`, `\\`), so every state reads back.
3. **The board draws boxes as DOM over the canvas** (`TextBoxes.tsx`): KaTeX (MathML output, no
   trust) typesets formulas; a formula KaTeX refuses shows its source. The text is selectable;
   a grip on the top edge drags the box through the editor's drag edits (one undo, the corner
   rounded as a point's). A double-click opens the box in place as a text area of its source.
   The canvas renderer draws a box (plain text, formulas read by `plainMath`) only where no
   overlay is: the PNG export.
4. **Add Text** (tool `text_box`, Marks group, key `_`) opens a draft box at once, focused, at
   the centre of the view (a press on the canvas moves the draft there). The first character
   makes the object (`addTextBox`: `text(point(x, y), "…")` styled `box`, named `txt`, …);
   the typing that follows is `liveText`, coalesced into the same history entry (ADR-0063's
   live session), so one undo removes the box. Leaving the box (a click elsewhere, Escape) is
   `finishText`: an empty text is removed, in the open session (a box created and emptied
   leaves no entry). Reopening a box and typing is one undo per opening. While empty, a text
   has no value (the kernel refuses an empty string); the box stays where it was until it is
   finished.
5. **The style card** shows a text's "Text box" flag and, for a box, its font, size,
   background and width, applied at once (ADR-0063).
6. **Exports**: TikZ writes a node hanging from the corner (`anchor=north west`, `align=left`,
   `text width`, `fill`, `font=\…family\fontsize…`), lines broken by `\\{}`; Asymptote a
   `minipage` label (its width, else the estimated width) filled with `Fill`. Prose is escaped
   as any label (`texText`, with its warnings); a formula is written as `$…$` only when it is
   surely valid LaTeX with amssymb (`safeFormula`: a fixed list of characters and commands,
   balanced braces, one superscript and one subscript per atom, primes right after it, the
   arguments of `\frac` and `\sqrt` present), otherwise as its plain reading, escaped: an
   export never fails to compile on what was typed. SVG writes the background and the wrapped
   plain lines (estimated widths, `wrapLines`), upright, in the box's generic family.

## Consequences

New public subpaths: `@geomira/scene/text-box`, `@geomira/editor/text-box`; new names in
`@geomira/kernel/document` (`TEXT_FONTS`, the size and width bounds). The exports tests of
kernel, scene and editor, the lang law generator (`randomStyle`) and ADR-0009's grammar gained
lines (additive). The editor's DocumentEdit type moved to `document-edit.ts` (re-exported from
`edit.ts`) to keep `edit.ts` under 400 lines. The SVG and TeX widths of a box without a width
are estimates (0.55 em a character), so exports wrap close to, not exactly like, the browser.
The TeX fixture of boxes is `tests/fixtures/export-boxes/text-boxes.geo`, which `scripts/export-tex.ts`
compiles. It is not in `tests/fixtures/export`, whose file list the frozen figure baselines of
Runs 16a and 16b pin. Add Text's key is `_`: `"` would be escaped in the tool's title.

## Alternatives

A separate `textbox` kernel tool was rejected: a box is a text with a look, and every tool that
takes a text (drag, layers, images) would need a second case. Markdown in boxes (as in
write-ups) was rejected for now: the request is prose and formulas, and markdown's own
characters (`*`, `_`, `#`) are common in geometry notes. Writing every formula raw into TeX
would let one typo stop a whole export from compiling.
