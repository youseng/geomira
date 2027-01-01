# Changelog

What changed for someone using Geomira, newest first. The decisions behind each entry are in
docs/adr/; the test evidence is in docs/STATUS.md.

## 1.0.0 Beta 1

### Check which copy you have (ADR-0330)

- The browser tab, **More actions** menu, **Help → About this copy** and download page show the release. Debug reports identify both the version and the source revision.
- Installed copies show the incoming version when a new release is ready. Download the HTML again to update a standalone copy.

### Classroom reliability and responsiveness (ADR-0324 to ADR-0329)

- Drag large drawings more smoothly and keep nearby circle intersections distinct. Paired GeoGebra intersections retain their identities through a saved tangency.
- Adjust parameters in **Objects** and **Present**, share an image-only PNG and review handouts after editing across hidden answers.
- Search by year and problem number, follow construction steps by name and open guided lessons on demand. All lessons remain available in the offline copy.

### Shared labels on visible layers (ADR-0323)

- When the inverse of C lands on B the diagram and exports show `B/C*`. Primes you enter stay as written.
- Coincident lines, circles and other labelled shapes now share their names too. Hiding a layer or moving the shapes apart updates the labels.

### Inspect special positions (ADR-0322)

- In Discovery, **View** updates the diagram, claim colours and measurements together. **Fit** brings the moved points into view. **Close view** restores the original readout.

### Keep the internal angle bisector through a drag (ADR-0321)

- On segment BC the point Q with BQ / QC = AB / AC keeps its name and connections as A moves through the isosceles position. This also works in previously saved constructions.

### Touch controls and panel sizing (ADR-0320)

- Tap or hold a constructed point without getting a drag warning. Drag an unlocked point out from under a locked point at the same location.
- Keep panel controls within reach on tablets, refit an automatically fitted drawing on rotation and show the angle and current step together on phones.

### Pick points and check constructions in crowded figures (ADR-0319)

- Search the manual by problem number and stay at the requested row as its screenshots load.
- **Move such that** can find a straight angle from either side of the line. The preview explains that a numerical snap can still leave an exact claim false.
- Tap or click the center of a point to choose it even when a second point is close. You can drag a vertex away from a foot that coincides with it.
- A point that only happens to lie on a circle is less likely to become an unintended input to an intersection or tangent. Geomira now checks sliders and points at endpoints too.
- Claim checks flag unreliable results in figures with nearly parallel lines, a very short chord or coordinates too large to resolve the figure. Convexity checks reject self-crossing vertex orders that previously slipped through.
- **Move such that** checks small distances and shared numeric offsets more closely. A conditional point warns when crossings are too close to tangency to distinguish.
- Long Asymptote constructions can include thousands of intermediate steps without exhausting the call stack.

### Save the layout of a PDF handout (ADR-0318)

- Put `---` on its own line in **Write-up** to make a section. In **PDF handout**, select a claim, add a diagram and choose **New page** to start the next claim on a fresh sheet.
- Local recovery and private `.geo` downloads keep the layout, diagram framing and handout-only edits. **Reset layout** restores the defaults after confirmation.
- Sharing a file leaves both the text and the layout out until you choose **Include write-up**. Use a current copy of Geomira to open documents with a saved layout.
- Changing a section break keeps hidden answers out of the printout. Undo in the writing editor restores the previous layout even after leaving the editor.
- Review changes that could put a hidden answer on a student board or in a handout. Geomira also lists images, dependent objects and claims that a layer edit would delete.
- Undoing layer removal restores the diagram's layer choices while retaining later captions. A layer edit that would prevent the layout from being saved now gives an explanation and keeps your work intact.

### Open GeoGebra drawings and read multiline formulas (ADR-0317)

- **File → GeoGebra Import…** opens supported 2D constructions from a `.ggb` file. Review the import report before replacing your drawing. Save your editable copy as a `.geo` file.
- Objects hidden by GeoGebra checkboxes stay hidden on import. The report warns about unreadable conditions and drawings that start entirely hidden. Hidden objects remain editable.
- Long point captions try to stay on the canvas. When several line names would overlap, Geomira looks for a clear spot along each line. Dragged labels keep their chosen offsets.
- Displayed formulas in **Write-up** now grow to their full height. A single superscript no longer gets a vertical scrollbar.

### More ways to explore a contest problem (ADR-0316)

- Choose **Construction** in a problem preview to try another case, move a previously fixed shape or change the size of a polygon. The original question and paper link stay with the drawing, including in the offline edition.
- Several diagrams now keep the required intersections and tangencies when you reflect a triangle, make two sides equal or move a point past the end of a segment. The guided lessons include corresponding corrections.
- The numeric check at a slider endpoint now samples toward the inside of its range. A valid endpoint can be checked without moving the slider away from it first.

### A calmer toolbar (ADR-0315)

- The 82 tools now sit under **20 buttons** that fit a laptop's screen without scrolling. Click a button for the tool it shows. Rest the mouse on it for a menu of related tools and pick one with a single click. Each button remembers the tool you used last. All the shortcuts work as before.
- Buttons no longer move while you draw. Recent tools are in the empty **Find a tool** field, and pinned tools stay above the palette. On a phone each button has its name, and a second tap or a hold opens its menu.
- The zoom buttons, the command line, the Objects list, links and menus got a cleaner, more even look in both themes.

### IGO by level (ADR-0313)

- Teach all 148 geometry entries in the [IGO collection](https://youseng.github.io/geomira/#examples/lesson-igo). The 91 new walkthroughs cover Elementary and Intermediate. Start with the [Isfahan mosaic](https://youseng.github.io/geomira/#examples/walk-igo-2025-e1).
- Search for `IGO 2019 P2` to compare three different questions. Select a level or type `IGO2019I2` to open one. Switching between **Guided lesson** and **Problem** preserves the level, year and number.

### China, Vietnam and Iran lessons (ADR-0312)

- Try 142 more guided problems in **Contest Problems → Lessons**. Search for `CTST2026P23`, `CMO 2027 P10`, `Vietnam TST 2018 P1` or `Iran TST 2015 P18`. Each lesson links back to the original statement. The CMO edition labelled 2027 was held in November 2026.
- [Prepare a discussion about exceptional cases](docs/asia-lesson-notes.md). The coach notes explain how an endpoint, a different angle convention or parallel lines can change an argument.
- In the IMO and Shortlist set, try the [polygon area lesson](https://youseng.github.io/geomira/#examples/walk-imo-2006-p6) before revealing the largest triangle. Look for [exceptional positions](docs/lesson-configurations.md) after the general case. The angle sliders in IMO 2006 P1 and 2022 P4 and their Shortlist counterparts now preserve the hypotheses with the starting vertices.

### More guided contest lessons (ADR-0310)

- Teach 190 more problems from IGO Advanced, APMO, RMM, EGMO, Balkan MO, JBMO and the three US series. [Find a lesson by series](docs/examples-source.md#further-teaching-series).
- Search for a paper by its full competition name or short code inside **Lessons**. Switching from [IGO 2026 Advanced A1](https://youseng.github.io/geomira/#examples/walk-igo-2026-a1) to **Problem** keeps the Advanced paper selected. The number filter uses the level letter on each IGO paper.

### Guided contest lessons (ADR-0309)

- Look up one of 184 IMO and Shortlist problems from 2006–2025 in **Lessons**. Choose **Present** for a sequence of questions and diagrams or **Open example** to adapt the private notes.
- Contest searches still open the problem. Switch between the two previews with **Guided lesson** and **Problem**. [Try a seven-step example](https://youseng.github.io/geomira/#examples/walk-imo-2022-p4).

### Malaysia contests (ADR-0308)

- Choose **Contest Problems → Malaysia contests** to browse 31 plane geometry problems, or pick a paper directly. Each statement links to its source. For construction tasks, the diagram leaves the requested construction to you.

### Curves (ADR-0307)

- Pick two foci and a point for **Ellipse** or **Hyperbola**. Both branches of the hyperbola appear. For **Parabola**, pick a focus and the directrix in either order.
- Find **Focus** under **Circles** or search for `focus` or `foci`. Select a curve once to get all its finite foci.
- Use **Arc midpoint** on a circular arc or on a circle and two endpoints. Add a fourth argument in `arc_midpoint(c, A, B, P)` for the arc through P. See the [interactive examples](https://youseng.github.io/geomira/docs/circles.html).

### Toolbar (ADR-0306)

- Open **Contest Problems** (the book on phones) for the full archive. The shortlist is still the default collection.
- Switch **Discovery (beta)** on or off in **More actions** (⋯). **View → Settings** keeps the theme and script wrapping controls. Existing preferences carry over.

### Documentation and walkthroughs (ADR-0294, ADR-0297)

- Open **More actions → Documentation**. The [manual](https://youseng.github.io/geomira/docs/) covers the workspace, constructions, tools, commands, discovery, lessons and publishing. Press `/` to search for a name, a function or a contest code. Choose a screenshot to enlarge it.
- [Switch from GeoGebra](https://youseng.github.io/geomira/docs/geogebra.html), try any of the 200 indexed triangle centers on a live figure or take the Nagel line from a construction to a printable solution with **Export → PDF handout…**.
- Use the [nine walkthroughs](https://youseng.github.io/geomira/guide.html) to practice. Invert a whole construction and build in the image layer, trace a locus in IMO 2018 P1 or keep the 480° sum in IMO 2023 P6 as you drag.

### Dragging contest figures (ADR-0295, ADR-0296)

- **ISL 2008 G3** keeps both live angle searches on the arcs specified by the vertex order in the question. Dragging a free vertex no longer selects a solution across PQ.
- When a recorded **Move such that** condition fails, see which premise changed and choose **Snap back** to restore the affected inputs. The example’s goal pauses until the premises hold again. You can undo the restoration.

### National contests and selection tests (ADR-0293)

- Browse USAMO, USA TST, USA TSTST, CMO, China TST, Vietnam TST and Iran TST from 2015 through the 2026 sittings. Use `USOMO` for the 2020 online paper. Look for the CMO sitting year under the title.
- Search for `China TST 2017 P28` to go straight to the question. In **Vietnam TST 2018 P1**, switch between the two parts using **Layers**.

### IMO geometry since 1959 (ADR-0291)

- Browse [104 IMO questions](docs/examples-source.md#imo-geometry-19592026) with editable figures. The 87 additions cover 1959 through 2014. The 17 later diagrams now carry the wording of the English papers.
- Open **IMO 1960 P7** to see a problem with three parts. For **IMO 2006 P6**, use **Layers** to compare the five sides of a pentagon.

### Regional geometry problems (ADR-0290)

- Open **Contest Problems** for all three IGO levels, APMO, RMM, EGMO, Balkan MO and JBMO from 2015 through 2026. Search for `IGO2025E1` to preview the Isfahan tilework. All 222 [statements and figures](docs/examples-source.md#regional-contests-20152026) are included in the offline file.
- Look under **Write-up** for the paper link, a warning if the source includes solutions and, where needed, instructions for adjusting the figure.

### Present a figure (ADR-0282 to ADR-0288)

- Choose **Present** in the top bar or **View → Present** on a phone. Try a suggestion by dragging a point, then press **R** to restore the original points in that view. [Try the two-view example](docs/present.md#try-a-two-view-lesson).
- In **Layers → Views**, write questions and private notes, change the order or save the framing. **Ask first** puts the question before the reveal. **Show from view…** lets you choose when a construction appears.
- **Exit** blanks the screen so that you can stop mirroring before you return to the editor. **B** blanks or resumes the board.
- Author saves keep private notes. Shared files omit them unless you ask to include them. If recovery leaves out a damaged view, download the original text from the notice.
- Under **Contest Problems → Lessons**, teach any of six editable lessons without replacing your work. **PDF handout → Add all views** combines repeated diagrams and keeps their questions.
- Try **Pen**, **Laser** or **Focus** while teaching. Turn on **Ghost** to show the previous positions after moving a point.
- Choose **⋯ → Projector** on an extended desktop. Check where the new window is before confirming. **Freeze** holds the audience view while you read ahead on your laptop.

### Your own tools (ADR-0279, ADR-0280, ADR-0281)

- Start from an example in **My tools**: the circle of Apollonius, the medial and orthic triangles, the Simson line, the Miquel point, or nested triangles.
- Repeat steps in a tool, and say what to make when an object does not exist.
- Save your tools to a file, and add the tools of a file or of any saved figure.
- Make a tool from what you have drawn. Select the result, choose **Make a tool**, and give it a name. Geomira works out what to ask for.
- Build or change a tool in a form with a live picture, or as text.
- Find your tools in **My tools** above the palette and in **Find a tool**. This browser keeps them for your next figure.
- Keep a tool from a figure someone sent you, or turn one use into ordinary objects with **Expand to steps**.
- Define a tool in the **Text** panel, for example the circle of Apollonius, and use it like any other: `c = apollonius(A, B, 3)`. It can ask for points, lines, circles, conics, polygons and numbers, and use every tool and your other commands. Files and links carry it. [How to write a command](docs/workspace.md#write-a-tool-as-text)

### New look (ADR-0278)

- Use the same modern buttons, fields, lists and switches in every panel, menu and dialog, in light and dark. On a phone each one is large enough for a finger.
- Find things faster in the top bar. It goes from your file, through undo and the tool search, to **Contest Problems**, **View**, **Share** and **Export**.
- Pick an export format and size from one row of choices. The main button of each dialog is blue.

### Workspace (ADR-0274, ADR-0275, ADR-0276)

- See at a glance whether a claim holds. Its marks are blue when it holds, red and dotted when it fails, and grey and dotted when it is undefined.
- Read labels more easily. Automatic point labels avoid the lines and circles around them.
- Style a selection from the bar beside it: colour, line style, and **Use in…** to start a tool with it.
- Find objects by name, kind or definition in a shorter **Objects** list, and see on the canvas what each one is built from.
- Choose **Show names** to see the names of the tools beside their icons. Each tool card shows where to click.
- Draw on a phone with a one-row header and panels that slide up. The drawing is fitted when a new point lands off screen, until you zoom or pan. A tablet starts with the panels closed.
- Work on a dark canvas when your system uses dark mode. Files and exports keep their colours.
- Choose light or dark yourself in **View → Settings → Theme** (ADR-0277). Geomira remembers it in this browser. **System** follows your device.
- Find **Restore previous figure** in the file menu, **Share** beside **Export**, and the zoom buttons under the drawing.

### Fixes before the public release (ADR-0273)

- Open a shared drawing without the page going blank or freezing on unusual labels and formulas. If the canvas ever fails to draw, the panels stay available and it draws again once the text is corrected or another drawing is opened.
- Remove a point satisfying a condition and enter it again under the same name. Renaming it changes its label on the canvas too.
- Read `X_200` and `A_12` with the whole number as the subscript, on the canvas and in exports.
- Draw the common tangents of a conic close to a parabola and another curve correctly. A few such figures had a line that touched neither curve, or none.
- Read the whole problem code in the header with any system font. A few window widths cut its last digit.
- Compile TikZ exports of text boxes with formulas such as `x^\ldots`, and Asymptote exports of a dashed polygon named `i`.

### Discovery

- Turn on **Discovery (beta)** in **More actions** (⋯) to try both searches. It starts off. Turning it off cancels searches and closes previews. Saved claims and current verdicts stay available.
- Use **Objects → Claims**, the **Discover** palette group or tool search for **What is special?** and **Special positions**, including offline and single-file builds.
- See unexplained relationships first, then longer derivations, recognized centers and folded standard configurations. Inspect the checks and shorter consequences, highlight objects and add findings as claims with one undo.
- Look for **Configuration** beside names such as **Nine-point circle**, **Reim’s theorem** and **Radical axis**. Routine angle consequences stay in the hidden list.
- Look for **Circle from angles**, **Line from angles** and **Parallel from angles** when given angles reveal new structure. The [search guide](docs/discovery.md) includes a movable version of IMO 2026 P2.
- Preview positions and see when results go stale after an edit. Saved figures keep the same format.
- On a fresh start, opening a drawing or choosing **Write-up → Source** while recovery loads now works without a second click. If a saved drawing arrives during import, you can still review it before continuing.

### Upgrading an existing session

- Before reloading an older running copy, back up unfinished Text and Command input. New
  builds protect update transitions, but cannot retrofit that guard into JavaScript already
  running in an old tab. Valid saved figures and inactive claim/assumption data remain compatible.

### Files, source editing and properties (ADR-0069, ADR-0070, ADR-0075)

- Add named New/Open/Save/Save As, canonical `.geo` backups, checked share limits and portable
  HTTPS share links from offline files. Cancelled or invalid Open preserves the current figure.
- Keep rename, Undo/Redo, style fields and inherited visibility synchronized.
- Add script highlighting, line diagnostics, completion and signatures using the existing
  language; preserve source on blur and native Undo for completion/conversion. Command batches
  replace singleton directives atomically.
- Refuse PWA updates that would lose raw Text/IME or Command drafts, with exact backup/review
  actions and checks after awaited saving. Preserve drafts entered during asynchronous startup.

### Geometry and dependent tools (ADR-0071, ADR-0072, ADR-0074)

- Preserve dependent tangent/intersection constructions beside independent coincident objects.
- Accept semantic line pairs in selection-first tools and report failed automatic finishes.
- Apply transformations to supported conics, annotations and panel-selected ideal points.
- Stabilize translated area and conic geometry without weaker numeric tolerances.
- Map pointer input, zoom anchors and raster pixels consistently through fractional CSS bounds.

### Release validation (ADR-0076)

- Require same-revision verification, supported-browser checks and export compilation before
  packaging the tested website and offline file. Record source/run identity and file hashes.
- Advertise the current website's offline file instead of a stale committed HTML snapshot.
- Review changed visual references individually with recorded browser and font inputs.

### Responsive workspace (ADR-0074)

- Keep header actions reachable, including triangle type on phones, with More actions.
- Add tool search/recent tools, keyboard palette navigation, named picks, explicit Pan,
  selected-object Properties and a dismissible guide.
- Collapse/resize desktop panels and use compact phone sheets while preserving drafts.

### Sampling integrity (ADR-0073)

- Preserve exact fixed-radius ratios through sampling and Randomize, including tiny circles beside distant geometry.
- Refuse invalid circle radii and parameter domains with actionable feedback instead of silently repairing them or throwing.
- Require distinct points for strict circular order; public claim testing remains disabled.

### Modal and keyboard safety (ADR-0068)

- Export, Share and Debug report isolate the figure from keyboard shortcuts and background clicks.
- Keep Tab inside dialogs and restore focus on close; Escape preserves unfinished constructions.
- Preserve native text selection, copying and editing, and ordinary canvas shortcuts after closing.

### Local persistence and recovery (ADR-0067)

- Preserve simultaneous stale tab writers as recoverable conflicts using IndexedDB transactions.
- Show persistent local save state and failures; retain edits for retry and canonical `.geo` backup.
- Add inspectable recovery, safe legacy migration and bounded retention without evicting protected figures.
- Wait for durable saving before PWA updates; public claim testing remains disabled.

### Initial public release scope (ADR-0065, amended by ADR-0077, ADR-0093, ADR-0098 and ADR-0111)

- ADR-0065 originally restricted claim evaluation and discovery to internal builds.
  Current-figure results and the two discovery searches are now public. Randomize was
  retired in ADR-0077.
- Existing claim and assumption statements remain in documents, edits, saves, shares
  and exports.
- Local and global Test controls, the Claim tool, counterexample documents and branch
  diagnosis remain internal. See `docs/claims-reactivation.md` for the remaining checks.

### GUI milestone 4: select first, then the tool (ADR-0064)

- **Select, then press a tool.** Select objects (click, Shift+click, a box), then press a tool
  button or its key: they become its inputs. Three points then Circumcenter builds O at once;
  a point and a circle then Tangent builds both tangents. A partial selection becomes the
  first inputs and the tool waits for the rest.
- **Either circle button takes three points** and builds the circle through them.
- If the selection doesn't fit the tool, a notice says why and nothing is built.

### GUI milestone 3: the style card applies at once (ADR-0063)

- **No more "Write to script".** Colour, width, opacity, label, visibility and everything under
  More change the figure and the text as you use them. Dragging a slider or typing a label is
  one undo; each control is its own undo.
- **Reset** applies the default style straight away.
- **Renaming:** type the new name and press Enter, click Rename, or just leave the field.
- **Closing the card keeps your changes** (it used to throw them away).

### GUI milestone 2: the selection box (ADR-0062)

- **Drag a box to select.** In the Move tool, drag on empty canvas with the left button:
  everything wholly inside the box is selected (Shift or Ctrl adds to the selection).
- **Pan with the right button** (or the middle one), in every tool. A right click on an
  object still opens its style card. Touch is unchanged: one finger pans.

### Script milestone: the short notation (ADR-0061)

- **The text panel keeps your short script.** `D = foot(A, BC)`, `O = circumcenter(ABC)` and
  `P, Q = tangents(X, w)` stay as written instead of being rewritten into
  `foot(A, line(B, C))` and two `tangent_from(…, orient(±))` lines. What the tools build
  appears in the same short form.
- **Both results on one line.** The two intersections or the two tangents of one construction
  are shown as `X, Y = intersect(ω, AB)` / `t, u = tangents(P, ω)`.
- **Several statements in the command bar**, separated by `;`, as one step of undo:
  `ABC triangle; O = circumcenter(ABC); D = foot(A, BC)`.
- **Also read now:** `ABC triangle`, and British spellings (`circumcentre`, `incentre`,
  `orthocentre`).
- Saved files, share links and exports are unchanged (the long canonical text), and old files
  open as before.

### GUI milestone 1: several objects at once, layers from the panel (ADR-0060)

- **New layer in the Layers panel.** Type a name (or take the offered `layer1`) and press
  "New layer"; it becomes the layer new objects are built in. A layer's name is now a field:
  click it, type, Enter.
- **Select several objects.** Shift+click or Ctrl+click adds an object to the selection or
  takes it out, on the canvas and in the Objects panel. Ctrl+A selects everything drawn.
- **Selection bar.** While anything is selected, a bar at the top of the canvas offers Hide /
  Show, Label off / Label on, move to a layer, Delete and clear, for the whole selection.
  Each is one step of undo.
- **Eye in the Objects panel.** Every object row has an eye: one click hides the object or
  shows it again.
- **"← selection" in the Layers panel** moves the selected objects to that layer.
- **Fixed:** Delete with several objects selected, one built from another, is no longer
  refused.
