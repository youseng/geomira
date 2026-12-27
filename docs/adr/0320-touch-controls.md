# ADR-0320 Touch controls, panels and fitting

## Context

On a phone, holding a midpoint to open its properties produced a drag refusal on the initial touch. The rotation angle and the next required pick were sometimes off screen. On tablets, labels for the tools and an open panel could push the visibility controls beyond the right edge of the window.

## Decisions

### Pick and move on a touch screen

Check eligibility with the editor's drag operation before choosing among coincident dots (ADR-0319). This includes the lock of a source behind a managed image. A visible locked dot cannot prevent an unlocked vertex at the same location from moving. The host still starts the actual drag. Defer a touch refusal until the drag crosses the click threshold. Taps, pinches, holds and successful label drags do not acquire a spurious refusal.

Use the actual icon or labeled palette width and the drawing column's minimum when limiting the side panel. Apply the same function to the separator's reported range, key presses and pointer moves. The stored width survives a temporary reduction.

When a fitted canvas changes size on a phone or small tablet, fit the drawing again. Include the transition from a small to a larger layout on rotation. Preserve deliberate pans and zooms. Going back to a previous canvas size can reuse its fitted view when the construction still has the same objects.

On phones a map tool shows the prompt beside zoom and the parameter field first in a second row. Reserve that row before the first pick. Keep **Transformation only** as the accessible name of **Map only**. Give the checkbox a normal square inside a touchable label. Shorten the visible cancel action to a cross with the accessible name **Cancel picks**.

At 320 × 648 the command bar could fall below the viewport with the sheet open. Reserve the measured toolbar and command heights, then flex the drawing row above a minimum sheet size. Keep at least 120 pixels of drawing visible above the footer. The expanded sheet retains a usable panel body.

On a phone, show “Pick known point” after choosing both curves in Second intersection. Repeating the tool name pushed the curve names below the three-line prompt at 320 pixels with some system fonts. Long user names remain scrollable. Render a single version of each control label so that opening or closing a dialog preserves the text of the pending picks.

In the narrow Move preview, a single condition shares the title row with its line sample. This leaves the locus below the centre of the canvas available for taps and drags while keeping the warning about numerical accuracy visible.

## Checks

- `gestures-coincident.test.ts` and `gesture-derived.test.ts` cover locks, taps, holds, attempted drags and selection at a shared location.
- `responsive-panel-mobile.spec.ts`, `responsive-fit-mobile.spec.ts`, `responsive-sheet-mobile.spec.ts` and `rotate-controls-mobile.spec.ts` cover labeled tools, tablet widths, the fitted and manual cameras and phone rotation controls.
- No new document fields or runtime dependencies.
