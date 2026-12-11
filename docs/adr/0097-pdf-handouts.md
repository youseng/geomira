# ADR-0097 Printable geometry handouts

Olympiad solutions often use a second view of a construction partway through the argument. The handout composer takes a snapshot of the current document, evaluated geometry, canvas view and write-up. Its title block and ordered writing and figure sections are editable for export. Each diagram uses its own viewport and visible layers, including derived layers. Inserting a diagram at a text cursor preserves the source on either side. Export edits are retained in the tab for the same source document.

The web host uses the existing export frame and SVG writer, board text-box MathML, Markdown parser and bounded KaTeX renderer. Static pages have physical dimensions. The browser measures the article at that width, splits long text, and prints copies of the same page elements. The composer reports a block that cannot fit and keeps its controls available. This approach supports the offline file, selectable text and vector figures with no server or PDF library. A print service would require sending a document off-device. TeX source export would require the reader to compile it.

The article uses the Roman typeface supplied with the existing KaTeX dependency and the browser’s native MathML layout. The browser’s print destination, extra headers, scaling and physical printer margins remain user settings.
