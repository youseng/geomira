# Troubleshooting

Start by preserving the work you can still see. If the drawing is right and the script is unfinished, keep a `.geo` copy of the drawing and a separate copy of the draft text before trying repairs.

## A command has no effect

[Open triangle ABC](example:manual/triangle). In **Text**, add `D = midpoint(B, Z)` on its own line. Z is absent. The editor flags the name and keeps the previous triangle on the canvas. Change Z to C, then choose **Apply text**. D should appear halfway along BC. This is a quick way to distinguish a script error from a construction with undefined inputs.

![An unknown name Z flagged below the script while the valid triangle remains visible](../manual/diagnostic.png 'Start with the earliest error. One unknown point can account for many later diagnostics.')

- For the command bar, check spelling and input order against [Functions](functions.html). Use **/** to return focus to the bar. Apply multi-line scripts in [Text](commands.html).
- If the current tool seems stuck, read the next pick below the canvas. A line tool can require a line object where a pair of points looks geometrically equivalent. Use **Esc** to abandon the current picks.
- If edits were made in two places, compare the draft and the newer figure before applying. **Revert text** discards the draft.

## A point has disappeared

| Symptom                                    | Try this                                                                                                                                                                        |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Several labels vanish together             | Check the active view, the layer eye, opacity and the individual object eyes in [Objects](objects.html).                                                                        |
| A named point is in Objects but off screen | Use **Fit**. Look for a distant intersection of nearly parallel lines, then zoom back into the part you need.                                                                   |
| An object is undefined                     | Read its reason and follow the first unavailable input. Separate coincident points, make the circles intersect again or restore a noncollinear triangle.                        |
| Two intersections appear to swap           | Inspect the choice of branch, reference point and [second intersection](intersections.html). Test a drag that stays clear of a tangency.                                        |
| An inverted point disappears               | Check whether it passed through the center of inversion. A point on the inversion circle can also coincide with its image. Isolate the [image layer](inversion.html) to see it. |
| A vertex refuses to move                   | Check locks. A dependent point follows its defining objects. Drag a free input, or slide a constrained point along its locus.                                                   |
| The toolbar or panel has gone              | Use [View and the panel controls](workspace.html). On a [phone](phone.html), check the bottom tool strip and the collapsed sheet.                                               |

## A relation changes after dragging

Open **Objects → Claims**. For **Conditions no longer hold**, expand **See conditions** and use **Snap back**. For a false or undefined goal, inspect the actual inputs, order of vertices, inside or outside assumptions and angle conventions. A solution of an unsigned angle equation may be on the opposite arc.

See [claims and assumptions](claims.html), [live conditions versus Move](conditions.html) and [the two archive examples](archive.html#test-the-hypotheses-before-the-goal). A discovery can also depend on a special starting figure. Repeat it after a small, admissible change.

## A file, export or lesson looks different

- If a file will not open, check that you selected the entire `.geo` document. Try a current build. Keep the original untouched and look in [Recovery versions](files.html) for another copy.
- If a printout has extra pages, compare paper size, orientation and margins with the [PDF preview](pdf.html). Check print scale and browser headers and footers.
- If code has a question mark where you expected a label, read [export warnings](exports.html) and inspect the generated source.
- If the board is missing a construction, check the prepared view, its framing and its visible layers. The [Present](present.html) board has temporary marks. Return to the editor to save permanent changes.
- If an update pauses or a link opens an older build, check **Help → About this copy** and follow [the update steps](offline.html). Back up your figures before changing site storage.

## Diagnose a slow drawing

Under **More actions**, turn on **Show object counts**. The readout separates drawn items, undefined objects and items that cannot be drawn at the current zoom. Zoom out and check which count changes. Then hide a dense layer and compare the drawing.

Choose **Measure frame time** to see drag and pan timings in milliseconds. The median describes a typical frame. The 95th percentile (p95) highlights slower ones. Compare the same figure at the same zoom and window size. If a slowdown begins after a particular transformation or trace, keep a small working example from just before that step.

## Report a reproducible problem

1. In a duplicate, keep the smallest construction that exhibits the problem. Write down the starting object, the exact clicks or command, the expected result and what appeared instead. Include the contest code when relevant.
2. Choose **More actions → Debug report**. The report shows the app version and build, browser identification, recent edits and figure text. Choose **Copy debug report** or select the text manually.
3. Review it before sharing. Private view notes are excluded. Public comments, titles, problem text, the write-up and other identifying information can still appear. Remove anything you do not want to publish. Check screenshots too.
4. If you want to report the problem publicly, open [Geomira issues](https://github.com/youseng/geomira/issues). Include the steps and the reviewed report. Say whether you used the site, installed app or downloaded file.
