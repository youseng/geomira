# ADR-0285 · Private view notes and recovery of damaged lessons

## Context

The version 1 view extension in ADR-0282 travels in the canonical document.
The PNG contains that text. A debug report can also contain earlier text,
a cached parse, a view or a patch, even after the author deletes the note.
The sharing dialog already asks separately about write-ups (ADR-0096).

On startup, a parse can omit a damaged view. The old recovery code looked
through every revision for the resulting text. If a different figure matched,
subsequent edits belonged to its document. The original of that other figure
could be pruned after ten saves under ADR-0067.

## Decision

Project a document with the kernel's `withoutNotes` before printing or exporting
a public copy. Remove just the optional note fields. Keep questions, including
the explicit empty string, framing, geometry, annotations, claims, comments
and write-ups whenever the output includes them. Use this projection for both
share encoders before size checks and compression, the shared file by default,
debug text, image metadata and the documents supplied to exporters.

Sharing a file with private notes takes a separate, initially unchecked choice.
File saves, duplication and local recovery keep every field. Warn about private
copies, including verbatim draft downloads. An old reader can reject an extended
view. Open a lesson with a current copy of Geomira.

Keep the debug report's edit order and 50-entry limit. Summarize view edits
and sensitive source edits by kind. Process edits inside batches with the same
rules, excluding labels and parse caches. This decision applies independently
of the current document. It preserves the distinction between private notes
and public text that an author puts in a question, label or comment.

Use the actual selected revision and document identities from initialization
or a completed restore. Refreshing the list cannot change this selection.
Only a successful whole parse can adopt it. Partial startup opens a fresh
working copy with no base revision, names discarded views and offers the exact
original text. Recovery versions also offers the original after a reload.
Normal file opening and restoring still require a complete parse.

Browser Print also omits the private screen, raw source and view editing fields.
Printing the private screen produces a blank page because the displayed step
may be ahead of a frozen audience. The PDF handout has its own public layout.

## Consequences

A public link round trip reproduces the projected document (law L5). Existing
links remain readable. Local saves, undo and file round trips keep all notes.
The recovery schema, transaction boundary, capacity and retention policy
are unchanged. Both original documents keep their own heads. The working
copy counts toward the same storage limits as other documents.

The exact public API test in `packages/kernel/test/exports.test.ts` gains
`withoutNotes` in its existing single-line list for the views module.
Every prior name and the exact equality assertion stay in place.

## Alternatives

Filtering printed text would require handling escapes, nested edits and old
source even when a note no longer exists. Suppressing notes in the language
printer itself would destroy them during ordinary saves. Looking up a revision
by content confuses independent identical drawings even with a perfect parse.
