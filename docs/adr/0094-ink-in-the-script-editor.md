# ADR-0094 Keep freehand ink out of the script editor

Draw records pen samples as document annotations. A single gesture can produce a long line of coordinates. Those coordinates made it difficult to find and edit constructions in the Text panel.

The Text panel shows the construction script without generated `@stroke` directives. Applying or formatting the script preserves the figure’s ink. Drawing, undoing and redoing strokes update the canvas. Opening an annotated file restores its drawn strokes while the Text panel shows the construction.

Portable `.geo` files use the stroke representation specified in [ADR-0084](0084-freehand-draw.md). Full-document downloads and local recovery include the pen samples, colours and widths.
