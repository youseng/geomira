# ADR-0103 Shortlist problems and the example browser

## Context

The maintainer requested the geometry problems in the 2006–2025 IMO Shortlists, the original English statements in Write-up, and a way to choose among the resulting figures. The single menu from [ADR-0098](0098-imo-examples-and-object-claims.md) would put more than 170 figures in one unsearchable list.

## Decision

The [source index](../examples-source.md) records the official booklets, selected G numbers, exclusions and limitations. Each Shortlist entry is a complete portable document with the requested English problem text, with mathematics typeset for Write-up and line breaks adjusted for narrow panels. Solution text, answer keys and pre-entered claims are excluded. The existing IMO entries retain their restatements. When a problem also appeared on the IMO, a test compares both constructions so that each document can travel independently with its correct heading and source.

Bundle the files with both web builds. Index their titles, captions and Write-ups on opening the browser. Evaluate only the selected preview. Use the calculator's renderer and the existing safe Write-up formatter. The preview never takes ownership of the open document. A committed selection follows the usual [example recovery policy](0028-pre-beta-review-round-2.md). The `#shortlist` fragment opens the browser with the collection selected and consumes no share data.

The source link is built from an allowlist of catalogue titles and physical PDF pages. Some older volumes put the problem directly above its solution. Only a deliberate click opens the external booklet. Every sample with a numerical placement includes a repeatable Move command, checked at its starting position and from four nearby positions by the editor.

Nine commands use `dist(P, l) = 0` for a point on a line. The distance has a cusp at zero, which can hide the line from the contour plot and prevent refinement after a small drag. In the [Move search](0099-four-move-conditions.md), use the side of the line to sign that sample, including when the equality is reversed. Keep the original kernel magnitude and check the original conditions again after the edit. The measurement itself, point-to-point distances, nonzero offsets and saved documents keep their existing meaning.

## Consequences and alternatives

A separate network catalogue would leave offline users unable to browse the full set. Bundling adds text to the download but avoids a separate data source, images and import machinery. The filters and preview survive closing the modal until the current session ends. The existing quick menu keeps its keyboard protections and familiar choices.

The initial fit for the 2010 G7 arcs uses the visible points and inscribed circles. The 2023 G8 framing follows IMO 2023 P6. The board and preview both draw the full scene. Manual Fit still uses every object.
