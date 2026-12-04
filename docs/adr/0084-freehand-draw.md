# ADR-0084 Freehand lecture annotations

A presenter needs to underline a construction, circle a detail or handwrite a note while keeping the figure usable. Draw records one figure-space polyline per completed pointer gesture. A tap produces a dot. Each stroke stores its own six-digit colour and width in logical pixels. Pan and zoom move its centres with the figure while the pen width stays legible. Moving a construction point independently leaves the handwriting in place.

The Marks palette, tool search and keyboard shortcut activate the same tool. Four colour presets, a custom colour picker and six widths are available while drawing. A live preview follows the primary pointer. Release commits one undoable edit. Pointer cancellation, Escape, a second touch or a changed document or view discards the preview.

A repeatable `@stroke "#215dcc" 3 0 0 1 1` directive carries ink through text, recovery, links and portable files, including files with write-ups. Earlier readers report an unknown directive on annotated files. Existing files with no strokes retain their representation. The shared scene clips each stroke, includes ink in Fit and gives the exporters its paths. Ink stays outside the construction dependency graph and hit tests.

The reader and editor accept up to 4,096 samples per stroke and 32,000 samples or 1,024 strokes per figure. The pen samples after two logical pixels of movement and keeps the release point. A capacity refusal leaves earlier work intact. Adding a stroke also checks that the combined portable document can be reopened within the file-size limit.

A bitmap overlay would offer natural paint and pixel erasure for a fixed lecture slide. It would need an embedded image, an anchor and a separate undo strategy. A construction made of points and segments would support constraints and individually editable vertices, but handwriting would populate the object list and compete with geometry for selections. A vector annotation records the information this use case needs and shares the existing display and file paths.
