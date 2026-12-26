# ADR-0284 • Author questions and reveals in Layers → Views

## Context

A teacher must be able to ask about a drawing before revealing the construction that
answers the question. Two adjacent views can show the same objects and ask different
questions. A view written before a layer existed leaves its visibility alone in the
editor (ADR-0031). Present hides it (ADR-0282). Moving an object out of a source layer
can remove its image and anything built from that image (ADR-0007).

## Decision

Keep the existing controls, names and shortcuts. Opening a row shows the saved view
on the canvas and hides visible unlisted layers in the same undoable edit. This leaves
the saved layer list intact. The kernel's `applyView` and the editor's bracket shortcuts
retain their existing semantics. Changing a switch writes that one membership and
changes the canvas at once. Save view and Use this framing record the canvas's logical
size in CSS pixels. The latter also updates the document viewport.

The row number gives the order. Dragging and the arrow buttons both commit one
`moveView`. Duplicate opens the copy, including when the drawings are identical.
Question and Private note use one live edit per field and focus session. An omitted
question keeps the previous one. An explicit empty question clears it. Ask first needs
a previous row and a question of this row's own. It copies the preceding drawing and
framing into a new view before the answer, moves the question to it and leaves the
answer to inherit it. Each note stays with its original view.

Show from view moves the entire selection to a single ordinary layer. Reuse a layer
that explicitly has the requested visibility in every view. Otherwise create one and
record its visibility in every view. Use the normal Show action for individually
hidden members. Preserve the open view on the canvas. A locked, transparent, derived
or source layer is ineligible as a destination. Refuse a selection with any member
on a derived layer or its source, including objects on multiple layers. The normal
lock checks still apply to the entire batch.

Thumbnails and warnings share Present's projection, including its treatment of
questions, omitted layers, annotations and saved ink. Compare adjacent views by the
visible drawing order, opacity, framing and effective question. Report empty views
and name unlisted layers. For a movable point on a hidden line or circle, warn that
dragging can disclose it. Follow the curve through derived layers for movable images.

Draw a 56 × 36 thumbnail at twice its displayed size. At three times the size,
a horizontal segment through its centre can fall between sampled rows and disappear.
Check the displayed pixels in both themes on a screen with one device pixel per CSS pixel.

## Consequences

Each action passes through the editor and takes at most one undo. A refused action
leaves the input intact. Explicit row selection disambiguates otherwise identical
views. No additional lesson data, document version or dependency is needed.

The frozen editor export list gains the authoring helpers. The anchored Save view
assertion in `apps/web/e2e/flows-views.spec.ts` also checks the exact measured frame.
Existing files without frames continue to round trip unchanged.

## Alternatives

A list of object ids would become stale during text edits. Reusing a derived layer
or its source would change which images exist. Hiding the unlisted layers in the
kernel would change old documents that rely on partial view application.
