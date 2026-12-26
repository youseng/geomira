# ADR-0282: Present the views of the open figure in a disposable editor

## Context

A coach wants to ask a question, try a student's suggestion by dragging, and reveal
the next construction without editing the saved file. Two successive questions may
use the very same figure. In the editor an unlisted layer keeps its visibility when
applying a view. In a presentation this could disclose a later answer.

## Decision

Extend the version 1 view directive with three optional fields. A positive finite
`frame=width,height` records the canvas size in CSS pixels, and requires a viewport.
The quoted `ask` (up to 400 Unicode code points) and `note` (up to 4000) use string
literal escaping. Omission of `ask` inherits the nearest preceding question. The
empty string explicitly clears it. An invalid field rejects the whole view with
a diagnostic. ADR-0009's embedded grammar tracks the generated reference.

Keep order, framing and both strings on the view through all edits. Adding,
updating, duplicating and moving views use the same validations as opening a file.
A patch may remove an individual field with null. Removing the viewport also removes
its dependent frame. A live editing session is identified by view name and field
so that changing a question cannot combine with a note or with object styling in
history. An explicitly chosen row disambiguates equal views while the figure matches.

Use `selectedPreview` for the pressed row and when inferring the opening question.
A view with unlisted layers matches only if they are hidden on the canvas. If no
full match exists, retain a still-valid explicit shortcut choice or start at the
first question. Keep the legacy `selectedView` and `applyView` semantics for editing.

Keep the original editor by reference. Give the board its own session with a
separate editor state, an edit allowlist and no persistence. The drawing surface
takes a small host interface. Presentation visibility is a separate projection
of layer membership, with unlisted layers off. Suppress claims, diagnostics and
saved strokes by default. Derive the question from the destination index on
every jump, including Back. The last and first steps stop. Navigation retains
moved geometry and clears annotations. Reset restores the original positions
and framing at that same index.

## Consequences

Existing files print identically. Old readers can reject an unfamiliar view
attribute, so preserve the original on partial recovery (ADR-0285). The full
file, including private notes, is an authoring artifact. All public outputs
need separate privacy checks before release. The frozen editor exports test gains
the new Present subpath and the explicit view selection helper. The public
editor never obtains a second autosave from presenting.

## Alternatives

A separate lesson format would need its own identity, migration, undo, sharing
and repair mechanisms. Visibility by object id would be invalidated by edits in
the Text panel. Reusing the page's editor and undoing afterwards would still
expose changes to autosave, debug history and other tabs.
