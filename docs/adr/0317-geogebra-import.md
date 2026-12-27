# ADR-0317 • Open 2D GeoGebra constructions as editable figures

## Context

A teacher with an olympiad drawing in a `.ggb` file wants to move the given points
and continue constructing. In particular the second root of an intersection, the
side of a tangent, a slider and a point constrained to a path all matter after a
drag. A worksheet may also contain scripts, a spreadsheet, 3D work and images.

## Decision

Add **GeoGebra Import…** to File and accept `.ggb` in the existing picker.
Read the archive locally on demand. Build the complete candidate in isolation.
Show counts, skipped names with reasons and warnings before explicit confirmation.
Retain the original working document and unsaved draft if conversion fails or the
user cancels. A later file selection or edit invalidates stale work. Use normal
recovery and **Save / Download .geo**. This introduces no new native file version.

### Conversion

- Read one root `geogebra.xml` from a standard stored or deflated ZIP. Check both
  headers, file boundaries, entry sizes, CRC and UTF-8. Stop inflating at the
  declared size or 8 MiB, whichever is smaller. Reject files over 16 MiB. Reject
  encrypted, split, ZIP64 and ambiguous archives. Never extract to disk.
- Reject DTDs, entity declarations and XML stylesheets. Read only the direct
  construction in the XML document. Use inert data and never execute script
  tags, button actions, JavaScript files, macros or external references.
  The importer caps the number of construction elements at 1,000, each algebra
  input at 2,048 characters and the depth of pending dependencies at 128.
- Reserve labels before renaming. Resolve command inputs by label and build
  dependent outputs in topological order. Parse a bounded subset of scalar,
  vector and point expressions with explicit units for angles. Only generated
  tool calls, validated names and numbers reach the language reader. Bound
  expanded expressions and the cost of exact numeric intermediates separately.
- Read anonymous command inputs such as `Point[Circle[A, 5]]` using the same
  translators as named objects. Keep the path inside the native glider. Only
  accept single-result constructors with at most four arguments, twelve levels
  of delimiters and 4,096 characters per expanded inline expression. In three
  [sample worksheets](../geogebra-samples.md), this retained 37 objects that
  depended on unnamed circles. Branches requiring a saved witness still need
  a named result.
- Use the same registry, edit operations, glider parameters, numeric evaluation
  and portable printer as the editor. Compare the result against available
  coordinates, normalized equations and values. Repeat after saving and reading
  the candidate at its final geometric scale. Missing outputs, failed comparisons
  and unsupported dependencies are reported. A dependent point never becomes
  an unconstrained input because its coordinates happen to be known.
- Prefer `other(P)` when a common point is known by construction. Otherwise choose
  between native selectors or tangent sides using the saved geometry. A directed
  angle stored in radians may have a different displayed value under the saved
  minor or reflex setting. Preserve both the appropriate expression and its units.
- Translate basic colors, visibility, labels, layering order, line styles,
  segment ticks and common angle marks. The letter positions, hatching and
  vector arrows can differ. The report warns about omitted features.
- Use the ordinary scene renderer so that a saved import opens with the same
  label placement. When an automatic name would completely cover a point, try
  another clear direction. When an automatic angle value touches a point, look
  along the bisector within the existing drag range for a position clear of
  other labels and dots. Preserve explicit offsets. Partial contact at the edge
  of a name is a weak signal because the bounding box only estimates the ink.
  Retain the preferred position if no better position is available.

### Limits and next steps for olympiad figures

| Construction                                                                                    | Current behavior                                                                        | A useful extension                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A custom tool or a dependent expression outside the supported operators                         | Skip the output and anything that requires it.                                          | Expand a verified, nonrecursive command graph, with explicit placeholders and a size bound. Compare every output against a saved example before enabling a new overload. |
| General conic intersections with several solutions, a tangent or two indistinguishable branches | Import only a branch the native tools can identify. Check the choice after large drags. | Add a unique geometric selector using known common points or isolating intervals. Test crossings and repeated roots on both sides of the singularity.                    |
| Locus, moving region, trace or polygon with varying vertex count                                | Retain the supported inputs. The author can set up a new trace or a fixed-size polygon. | Translate a recognized driver and target to a native trace. Variable output counts need explicit identity rules for objects depending on the vertices.                   |
| Special angle ticks, labels and vector arrows                                                   | Keep the numerical construction. Some decorations have no matching mark.                | Add the missing display primitives independently of the geometric definitions.                                                                                           |

Spreadsheets, CAS, 3D views, scripting, images and media are outside this feature.
Standalone numeric spreadsheet cells are omitted. A numeric input used in a 2D
drawing can survive without spreadsheet behavior. An entirely unsupported sheet
does not replace the document.

## Alternatives and consequences

Importing an image would give no editable relationships. Importing every cached
point as independent would silently change the problem. A server or an embedded
GeoGebra runtime would introduce another execution environment and conflict with
offline use. A bounded local conversion means some files need a manual step.
Use the [manual](../../apps/web/src/manual/pages/geogebra.md) to identify it.

## Write-up displays

The browser could place a vertical scrollbar on MathML even for a superscript.
Let display math take its full intrinsic height and put horizontal overflow on its
HTML wrapper. The browser regression checks every row of a multiline display,
a superscript, editing at the formula and the unchanged Markdown download.
