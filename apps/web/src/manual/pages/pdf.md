# Export a write-up to PDF

Choose **Export → PDF handout…** to compose a printable solution from the open figure and its [Write-up](writeup.html). Geomira lays out the pages. The browser’s print dialog saves the PDF.

## Make a one-page solution

[Open the Nagel line](example:manual/nagel) and compare your result with the [finished one-page PDF](../manual/nagel.pdf). The file includes four [Kimberling centers](kimberling.html), two checks and a worked argument.

1. Choose **Write-up → Live** to check the mathematics. Check the labels on the canvas at the scale you want to use.
2. Open **Export → PDF handout…**. Under **Title block**, keep the document title. Clear **Include author** and **Include date** for the anonymous version shown here.
3. Choose **A4**, **Portrait**, **20 mm** margins, **Classic serif**, **11 pt** type and **1.4** line spacing. Leave page numbers on. Select the diagram and set **Figure width** to **85%**.
4. Read the page count above the preview. Choose **Print / Save PDF…**. In the system dialog select **Save as PDF** or the system’s PDF destination. Use matching paper and orientation at 100% scale. Turn off browser headers and footers if they add a URL or a second page number.

![The PDF handout preview with its own title, page, section and diagram controls](../manual/pdf-dialog.png 'The preview combines a drawing and its mathematical write-up on one A4 page.')

## Place an inverted diagram between two claims

1. In [Write-up](writeup.html), write **Claim 1**, a new line containing only `---`, then **Claim 2** on the next line. In **Live** look for **Section break**.
2. Open **Export → PDF handout…**. The **Edit section** list starts with a diagram and a preview of each claim. Select the diagram and choose **Move down** once.
3. Under **Diagram layers**, select the inverted layer and clear the original one. If you prepared a view earlier, use **Apply saved view**. Add a caption and check the framing.
4. With the diagram selected, choose **New page**. Check that the diagram follows the first claim on page one and the second claim starts page two.

A section break divides the text into editable pieces. It prints no dashes or rule. Only **New page** forces another page. Leading, trailing and consecutive page breaks add no blank sheets.

## Put a diagram inside the argument

Click **Pass to the medial triangle** on the preview page. Geomira selects the write-up section and places the caret by the heading in **Section Markdown**. You can also place the caret directly in that field.

![A paragraph selected in the handout and the Insert diagram at cursor control beneath Section Markdown](../manual/pdf-insert.png 'The insertion point belongs to the export copy. The Write-up panel keeps the original text.')

Choose **Insert diagram at cursor**. The text is split around a new diagram. Add a **Figure caption**, then select the relevant layers. A good place for the second picture is just before the first line that refers to it. Insert between paragraphs to keep equations, lists and headings together.

## Give each figure its own framing

- Click the diagram, drag inside it to pan or focus it and use the arrow keys. Use **Zoom in**, **Zoom out** or **Fit layers**. **Reset framing** restores the starting frame.
- Drag the lower-right corner or use **Figure width** to change the printed size. Zoom changes what is visible within the frame.
- Choose **Diagram layers** or **Apply saved view** when available. For an inversion handout, show the source in Figure 1 and the image layer in Figure 2. [Try the two-view inversion](example:guide/lesson).
- Set **Freehand drawing**, **Diagram text boxes** and **Claim marks** for each diagram. Check **Diagram warnings** if a drawing is incomplete.

## Arrange several sections

Choose **Edit section** or click the corresponding section on a page. Use **Add diagram**, **Add write-up** or **New page** to insert a section after the selection. A file with saved views also offers **Add all views**. Reorder with **Move up** and **Move down**. Clear **Include diagram**, **Include write-up** or **Include new page** to omit a section temporarily. **Remove section** deletes it from this layout.

**Add all views** uses the framing and layers from [Present](present.html). Consecutive views with identical drawings and framing share a diagram, with their questions together in its editable caption. The views replace an untouched starting diagram if it is selected. Otherwise they follow the selected section. Saved drawing and claim marks start off. Private view notes stay out of the handout.

For a student version, keep the problem and starting figure. Remove the solution from the **export copy**, check every remaining page and save. Keep the editable original for a teacher’s version.

## Check what students can see

If you split a hidden solution with a new section break, both pieces stay hidden. If you remove the break between a question and its hidden answer, Geomira leaves the combined section out of print. Use **Undo** in the writing editor to restore the break and the earlier layout. You can also select the combined section, check its contents and turn on **Include write-up**.

When you insert a diagram inside a paragraph and hide the answer after it, rewriting both sides of the split can move the answer into the question. Geomira leaves the affected text out of print and asks you to review it. Inspect **Section Markdown** before turning on **Include write-up**. To edit a question and answer independently, separate them with a line containing `---` in **Write-up**.

Removing a layer moves any objects that belonged only to it to the main layer. Check the warning for saved views and handout section numbers before confirming. Cancel to keep the layer. For a student handout, inspect the printed pages after changing the drawing.

## Keep a copy you can revise

Changing the handout saves its layout in local recovery and in the next [private .geo download](files.html). Simply opening it leaves the document unchanged. Page settings, diagram framing, layers, captions and export-only text travel with the layout. The date follows the day of export until you edit it.

An edit in **Section Markdown** affects the handout only. It stays in place when you correct a different claim. Changing the corresponding claim in **Write-up** replaces its handout copy and displays a notice. Removing a section leaves its source in Write-up. A new claim appears before the next matching claim or at the end. Diagrams and new pages keep their order.

If you swap two whole claims in **Write-up**, the printed claims follow the new order in their existing slots. Any handout edit moves with its claim. A claim you removed from the handout stays out. If you already changed the order in the dialog or split a claim around a diagram, the handout keeps that arrangement. Check the preview when two claims have identical text.

**Reset layout** asks for confirmation before discarding the arrangement and handout-only edits. It restores the starting diagram, current write-up sections and default page settings.

If you remove a layer and use **Undo** in the same session, each diagram that used it gets it back. Changing **Diagram layers** for a diagram takes precedence. Undo and Redo preserve your captions, page settings and section order. Adding a new layer with an old name leaves it out of saved diagrams until you select it.

When sharing a file, **Include write-up** includes the entire saved layout, even hidden sections and private teaching captions. Clear it to share the drawing alone. Keep the editable version for yourself when giving students a printed excerpt.

The hosted and downloaded editions can both compose a handout offline. To deliver a diagram by itself, choose [SVG, PNG or drawing code](exports.html). To deliver just the text, use **Download .md**.

If the viewer adds a blank page, first match the paper size, scale and margins in the print dialog. For a tall diagram, reduce its figure width or try a landscape page. If printing is disabled, read the message at the top of the preview and resolve any pending editor changes.
