# Files, sharing and recovery

A `.geo` file is an editable Geomira document. It stores the construction, styles, layers, views, [write-up](writeup.html), assumptions, claims and the framing of the drawing. When you open it, Geomira recalculates the figure and the claims.

## Keep a working copy

Open the **File** menu at the document name next to the logo. On a phone, use the compact file control.

| Action                      | When to use it                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **New document**            | Start a named drawing. The name is stored in `@title`.                                                                          |
| **Open .geo file**          | Bring a figure from another device or a collaborator into the editor.                                                           |
| **GeoGebra Import…**        | [Import an editable 2D construction](geogebra.html) from a `.ggb` file. Review skipped objects before opening.                  |
| **Save / Download .geo**    | Keep a portable copy of the current figure, including your private view notes.                                                  |
| **Save As / Duplicate**     | Download a copy under a new name and continue with its own local history. The original stays in Recovery.                       |
| **Restore previous figure** | Return to the earlier saved figure, for example after opening an example or a shared link. Availability depends on the session. |

![The document name opens the file menu above a Nagel line construction](../manual/file.png 'Use Duplicate before trying an approach that changes your original construction.')

Try it on [the Nagel line](example:manual/nagel). Duplicate it as `Nagel line — student version`. Remove the worked argument and check the questions, labels and layers. Save again. The first download is still the version from before those edits. Use the most recent copy when you compare the two files.

## Take your handout with you

Changing the [PDF handout](pdf.html) saves its layout in local recovery and in your next **Save / Download .geo** file. Open it with a current copy of Geomira. A document with a saved layout uses version 3. Older versions of Geomira may ask you to upgrade. Unchanged drawings and write-ups without a saved layout keep their earlier file formats.

If a layout is damaged, Geomira reports the problem and uses the default handout. The drawing and write-up still open. Keep the original download in case you need to recover handout-only text.

## Understand the save indicators

- **Browsing** appears when exploring an example. Give your own version a name and keep a download.
- **Saving…** means a local write is pending. Wait for **Saved locally** before closing the tab. That copy lives in this browser profile on this device. Clearing site data can remove it.
- **Download requested** means Geomira has handed the revision to the browser. Check Downloads or the location you selected. **Changed since download** means another save is needed to include your edits.
- **Not saved** calls for a backup. Open **Recovery versions**, choose **Download .geo backup**, check available storage and site permissions, then **Retry local save**.

## Send a figure to another person

Use **Share** in the toolbar or **Export → Share .geo file**. On a phone, use the Export menu. **Include write-up** includes any saved handout layout, including hidden sections, captions and export-only text. Leave it off to exclude all of them. For a lesson with private notes, **Include private notes** is a separate choice, initially off every time you open Share. Choose **Download .geo file** and send that file. The recipient opens it through **File → Open .geo file**.

![The Share dialog with Include write-up cleared](../manual/share.png 'A file without a write-up can still contain questions, comments and hidden construction steps.')

**Check what a student could reveal.** Anyone with the file can read **Text**, show hidden layers, change views and inspect your constructions. Remove sensitive material from public comments, labels, questions and object names. For a fixed page, preview a [PDF handout](pdf.html) with only the sections you intend to give out. A [PNG](exports.html) can contain the figure’s text.

## Distinguish two kinds of link

- An [archive link](../#examples/isl-2008-g3) starting with `#examples/` selects a built-in preview. Copy it to direct a group to the same starting question. It carries none of your later edits.
- A [live example](example:manual/triangle) uses a link with `#s=`. The fragment carries a particular drawing. Geomira checks that the data is complete before opening it. Keep the full address when copying one of these links. For a revised drawing, use **Share .geo file**.

## Recover a version

Select the save indicator beside the document name to open **Recovery versions**. Check the date and time and expand **Inspect figure text** to tell two similar versions apart. Choose **Download this version** for an independent copy or **Restore this version** to bring it into the editor. Restoring keeps the figure it replaces.

![Two dated revisions with controls to inspect, restore or download each one](../manual/recovery.png 'Download both versions before resolving a conflict if they contain work you need.')

When two tabs edit the same document, **Conflict** means their changes diverged. Download both versions, decide which one to continue with and choose **Use this version and resolve this document’s conflicts** on that version. Transfer any extra steps from the other copy yourself. Close the older tabs.

Local history has a size and revision limit. Geomira protects the latest version of each document and unresolved conflicts. Older revisions can disappear as you work. Backups and recovery downloads can include private notes.

## Rescue an unfinished script

A valid pending edit in **Text** can apply when you save. A stale draft or one containing an error is handled separately. Download its raw `.txt` first. Keep the last valid `.geo` as well. Repair the draft, check it against any newer changes, then explicitly apply or revert it. Raw text can contain private notes.

A valid `.geo` file opens immediately on a fresh blank page. If local recovery is still loading, or the page contains work such as an unapplied Text draft, notes or an undo history, choose **Continue** to replace it or **Cancel** to keep the session. For files larger than 2 MiB, inspect the source before choosing **Open anyway**. An unreadable, incomplete or unsupported file leaves your current figure in place. See [Troubleshooting](troubleshooting.html) for the next steps.
