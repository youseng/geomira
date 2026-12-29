# Portable documents and sharing

Use **File → New document** to start a named figure, **Open .geo file** to open a portable
figure, and **Save / Download .geo** to request a canonical copy. **Save As / Duplicate**
creates a new named document with a distinct local recovery identity and downloads it.
The original stays in Recovery. The document name is its `@title` metadata.
Both saves and local recovery keep every view's question, framing and private note.
Download a current copy of Geomira before opening a lesson offline. An older copy
may reject a view with a question, note or saved frame.

`.geo` files use Geomira's existing versioned language. They preserve geometry, styles,
layers, views, viewport, metadata, claims and assumptions. When a file opens, Geomira
recalculates each claim for the current drawing and shows the result in **Objects → Claims**.
Local files larger than 2 MiB show a warning before Geomira reads them. Choose
**Open anyway** to continue. Every file must parse in full before it replaces the current figure.
Malformed/truncated files, unavailable reads and unsupported versions leave the figure open.
The existing language migration chain is used; the first format is version 1, so there is
currently no genuine version-0 format to migrate. Unversioned legacy text remains readable.

The portable envelope uses version 2 for a write-up and version 3 for a saved
PDF layout. Version 3 adds one validated `@handout` JSON object beside the
`@writeup` JSON string. It is independent of geometry Undo. Layout errors
produce a warning and a fresh default layout. An older reader rejects a newer
envelope so a save cannot silently drop the layout. See
[ADR-0318](adr/0318-handout-layout.md) for limits and recovery.

Current valid pending text is applied before saving. A draft with errors, or written against
an older figure, is presented separately. Download its raw `.txt` text, explicitly apply a
valid stale draft, or download the last valid figure. No download silently pretends an invalid
draft was saved. New/Open show a replacement confirmation; Cancel before Continue keeps the session. Continue
discards any explicitly disclosed unapplied draft and first preserves the valid figure in
local recovery. While the confirmed operation is saving, a visible progress message replaces
cancellable choices; Cancel and all other file actions are disabled, and Escape leaves the
dialog open. A failed operation unlocks the choices. A storage failure keeps the editor open and offers a backup or explicit discard.

**Saved locally** means an IndexedDB transaction completed in this browser. **Download
requested** means the browser was asked to download the displayed revision. The browser API
cannot confirm a disk write or whether the user kept the file. Further edits change that
message to **Changed since download**. An unapplied draft has a separate visible label and
is never included in a downloaded-revision acknowledgement. Downloads and clipboard copies do not resolve conflicts.
Keep independent copies of important work; clearing browser storage can remove local recovery.

Choose **Export → Share .geo file** to download a copy for someone else. It includes the
construction, drawing, views and questions. Select **Include write-up** to add the text
from the Write-up panel and the full handout layout, including hidden text,
captions and export-only edits. **Include private notes** is a separate choice that starts off
each time you open Share. The recipient opens the file with **File → Open .geo file**.

Private notes stay out of image metadata, handouts, links and debug reports.
Keep draft downloads and backups private. They contain the original text, including any
notes. Comments, labels and questions remain public even if they contain a copy of a note.

For a PNG to give to students, choose **Export → PNG → Image only**. This leaves
out the embedded construction and keeps the chosen resolution. By default PNG
metadata includes the construction, even hidden objects, questions and comments.
The write-up, handout layout and private view notes stay out of both copies.

Figures sent previously as `#s=` links still open. The reader checks the encoded payload,
checksum, and decompressed size before loading the figure.

Implementation contracts: `EditorStore.textDraft` is the shared TextApplier. Its `hold()` method
returns a release callback for a pending automatic apply while file choices are open. FileSession
coordinates intent, validation and explicit replacement; `replaceDocument` awaits existing
recovery and checks the figure did not change. `downloadGeo` is shared with storage-error backup.
New file dialogs reuse Modal.

PWA updates also protect transient source and unfinished commands. **Reload to update**
pauses if there is an unapplied/stale/invalid draft, active IME composition, an unfinished
command, failed saving or an unresolved recovery conflict. Download the exact draft text,
then explicitly Apply/Revert source or finish/clear the command and retry. The update checks
again after asynchronous saving, so work entered while saving cannot be silently dropped.

An already-running older copy still uses its older Reload handler. Before its first upgrade,
copy or download unfinished Text and Command input and keep a `.geo` backup of the valid
figure. Installing the new build does not retroactively protect drafts held only by old
JavaScript. Subsequent updates initiated from the new build use the guard described above.

Save As downloads a portable copy and starts a new local editing identity. Its completion
alone does not acknowledge the duplicate's local durability: wait for **Saved locally** to
confirm that independent write. Storage-denied sessions can still keep the downloaded copy.

## Write-ups

Open **Write-up** in the figure panels to type Markdown and LaTeX. The live preview updates as you type. Use `$…$` for inline formulas and `$$…$$` for display math. An invalid formula remains editable and autosaves. Select its diagnostic to return to the formula.

A document with a write-up downloads as version 2 with one JSON-quoted `@writeup` field. Geometry alone continues to use version 1. **Download .md** saves just the write-up source. The local save indicator covers geometry and write-up together.

## PDF handouts

Choose **Export → PDF handout…** to lay out the current figure and write-up on printable pages. The title, author and date have separate switches. Change paper, orientation, margins, type size, spacing and page numbers in the settings. Click a heading or paragraph on a page to edit that section’s Markdown. These edits belong to the handout. Reopening the preview restores the layout in the same tab while the source document is unchanged.

Choose **Add all views** under **Sections** to make a diagram for each view. Consecutive views with the same drawing and framing share a diagram. Their questions appear together in the editable caption, including formulas. The diagrams use the layers and framing from Present. Saved drawing and claim marks start off, and private notes stay out of the handout. **Reset framing** returns a diagram to its prepared view.

If the selected diagram is the untouched one Geomira started with, the views take its place. Otherwise they follow the selected section. Your writing and edited diagrams stay in place.

For an inversion argument, click the claim that needs the second diagram, then choose **Insert diagram at cursor**. This splits the write-up there. In the new diagram, select the inversion layer or apply a saved view. Drag to frame a detail, zoom or use **Fit layers**. Each diagram has its own width, caption, layers, labels, drawing, text boxes and claim marks. Use **Move up** and **Move down** to reorder sections.

**Print / Save PDF…** opens the browser’s print dialog. Choose **Save as PDF**, use the preview’s paper size and 100% scale, and turn off browser headers and footers. Both the hosted app and the downloaded HTML can compose handouts offline.

If one side of a cursor split is hidden or removed, a rewrite across the split
can make the division between question and answer unclear. Geomira holds
the affected text out of print for review. Check **Section Markdown** before
turning **Include write-up** back on. See [ADR-0325](adr/0325-classroom-exports.md).

## Import a GeoGebra drawing

**File → GeoGebra Import…** and the ordinary picker accept a local `.ggb` file.
The preview lists warnings and skipped names before the user chooses to replace
the current drawing. An invalid archive, an empty import or a cancelled preview
leaves the current document in place. Save the result as a new `.geo` file.

The importer supports common 2D point, line, conic, transformation, polygon and
measurement commands, including a subset of typed expressions. Spreadsheet behavior,
3D objects, macros, scripts, arbitrary symbolic calculations, loci and media are outside
the import. See the [transfer guide](../apps/web/src/manual/pages/geogebra.md) and
[ADR-0317](adr/0317-geogebra-import.md) for examples and recovery suggestions.

Saved checkbox values set initial visibility. Unreadable conditions leave
the object hidden and trigger a warning. The checkboxes are not interactive.
Hidden objects remain in the editable file.

The file limit is 16 MiB. The single root `geogebra.xml` must be at most 8 MiB
uncompressed, UTF-8, stored or deflated, with at most 1,000 construction elements.
Split, encrypted and ZIP64 archives are rejected. Imported coordinates, expressions
and geometry use the ordinary language limits as well.
