# ADR-0318 • Persistent PDF handout sections

## Context

A coach can arrange an inverted diagram between two claims for a seminar, then
correct a typo, reopen the file in class and print the same arrangement. The old
preview cache depended on the exact drawing and source string. It lost the whole
layout on a change or reload. The handout can contain an answer that is absent
from the main write-up.

## Decision

### Use Markdown block boundaries

Use the same Markdown-it block parser for Live editing and for handout parts.
Recognize a top-level rule of three or more contiguous dashes, including the
underline token in a Setext heading. In the second case keep the preceding prose
as a paragraph. Respect fenced and indented code, display math, lists, quotations,
escapes, headings made with equals signs and drawn rules made with asterisks.
Recover slices from original source offsets, including CRLF. Preserve unbroken
source verbatim. The Live marker is editable and never appears in print.

### Save the private author copy

Extend the portable envelope in ADR-0082. Geometry alone still prints version 1.
A write-up without a layout still prints version 2. A changed layout prints
version 3 with exactly one `@writeup` JSON string, possibly empty, and one
`@handout` object. The geometry grammar stays at version 1. Earlier readers see
an unsupported newer envelope. This avoids a silent downgrade by a reader that
only understands the earlier fields.

- Save the reference surface dimensions and page options, including a date only
  after explicit editing. The preview uses the current day for an absent date.
- Save ordered, individually visible writing, diagram and page break sections
  with positive, unique integer ids. An optional starter id identifies an
  untouched initial diagram for **Add all views**.
- Store layer names, viewport, optional prepared viewport, caption, width and
  switches for labels, freehand ink, text boxes and marks. Resolve live ids at
  hydration. Drop a missing layer and retain all other choices. Never serialize
  the editor, a document snapshot or private notes inside a section.
- A writing reference has a zero-based Markdown part number and, after a cursor
  split, two UTF-16 offsets into that part. Store text only for a manually
  inserted section or an explicit override, including an intentionally blank
  one. Store the layout beside the original text in the same recovery revision.
- Validate the entire object before use, including exact field sets, supported
  choices and ranges, finite sizes and cameras, unique ids and bounded strings.
  Allow at most 256 sections, 256 layers per diagram, 4,096 characters in short
  fields and 1,048,576 UTF-16 code units in the JSON. Reject missing parts,
  overlapping source ranges and out-of-bounds offsets in the web host. Report a
  damaged layout and restore the default without discarding the valid drawing
  or write-up. Refuse an out-of-budget dialog change with the old layout intact.

### Reconcile source edits

Anchor unchanged parts using a longest common subsequence. Pair any remaining
identical parts before matching replacements in the gaps. This retains the
references to a moved claim, including the absence of a reference if the author
removed the section. If whole claims followed the source order, fill their
existing printing slots in the new order. Keep a manually rearranged sequence
and the positions of individual fragments after a split. Insert an unmatched new part
before the next surviving part in Markdown order, even when the coach has moved
that part in the handout. Append it if no successor remains. Remove references to
deleted parts. Unrelated diagrams, manual writing and page breaks stay in order.
A changed part discards its export override and the dialog reports this.

Some browsers deliver a selection replacement as a deletion followed by one
or more insertions. Save each step for recovery. During the same editing session
reconcile each value against the layout from the start of the edit so an
intermediate empty editor cannot erase an unchanged claim's export copy.
End that session on blur, a document switch or an external writing or layout
change. An unrelated status notification does not change the starting layout.

Cursor splits use the same monotone offset map for all adjacent fragments. Keep
the common prefix and suffix in place and interpolate offsets inside a replaced
span. If a mapped offset falls between the two halves of a UTF-16 surrogate
pair or CRLF newline, keep the pair together in the first fragment. Reject
stored offsets that divide such a pair. This preserves the partition through
a typo or a longer rewrite. A major rewrite can change the best place for
the picture. Identical text in multiple
parts has no intrinsic identity, so matching is deterministic and order-based.

### Persist separately from geometry history

Build the preview lazily without marking the document edited. A layout change
uses the same durable save path and pending-replacement guard as a write-up edit.
Strip both fields before creating the editor and its undo stack. Reset asks for
confirmation, removes the saved layout and uses the current document and
Markdown. Changing documents always reads a fresh snapshot.

**Share .geo file** excludes the entire layout unless the author selects
**Include write-up**. View note consent is independent. Both link encoders
strip layouts even when passed a complete portable document. Image metadata and
debug output receive only the underlying drawing. Private view notes, history
and earlier drags stay outside the preview snapshot.

### Print the preview

A page break requests a fresh sheet for the next printable content. An empty,
hidden, repeated, leading or trailing break cannot create an extra page. Use the
same rendered sheets for preview and print. Guard native printing while a
preview is incomplete so dialog fields cannot become printed output.

## Alternatives and consequences

A separate local preferences key would strand the layout when downloading a
file and risk stale data on recovery. Copying Markdown into every section would
duplicate solution text and force a manual merge after each change. Section
markers embedded as identifiers would modify users’ Markdown. Source references
leave text exports unchanged and keep the complete authoring state portable.

The frozen public-exports test is extended to include the layout validator. All
previous assertions remain. The new format and limits are exercised in
`packages/lang/test/portable-handout.test.ts`. See `apps/web/test/handout-*.test.ts`
for storage, section matching and pagination and `apps/web/e2e/handout-*.spec.ts`
for the desktop and phone workflows.
