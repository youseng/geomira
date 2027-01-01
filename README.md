# Geomira

[**1.0.0 Beta 1**](https://github.com/youseng/geomira/releases/tag/v1.0.0-beta.1) · Check your version in **More actions → About Geomira** or **Help → About this copy**.

Dynamic geometry for olympiad geometry (IMO, ISL, national olympiads): build a figure with the
mouse or in a short text language, drag it, take measurements, and
export it for an AoPS post or a handout.

**Open it:** <https://youseng.github.io/geomira/> · about page:
<https://youseng.github.io/geomira/about.html>

[**Documentation**](https://youseng.github.io/geomira/docs/) ·
[From GeoGebra](https://youseng.github.io/geomira/docs/geogebra.html) ·
[Invert a whole figure](https://youseng.github.io/geomira/docs/inversion.html) ·
[Export a write-up to PDF](https://youseng.github.io/geomira/docs/pdf.html) ·
[Teach with Present](https://youseng.github.io/geomira/docs/present.html)

Press `/` in the documentation to look up a tool, center, function or contest code.
Follow the [nine illustrated walkthroughs](https://youseng.github.io/geomira/guide.html) for a practice session.
If an older installation opens the editor at a documentation address, save your work and use
**Reload to update** to open the article.

**Upgrading an older running tab:** back up unfinished Text and Command input before its
first reload. The new update guard cannot retrofit already-running older JavaScript.
See [document and update safety](docs/document-files.md).

## Features

Use **Find a tool**, **Pan**, **Panels** and **Guide** above the canvas; select an object
for **Properties**. See the [workspace guide](docs/workspace.md) for keyboard and phone controls.

- **[Present a figure](docs/present.md)**. Ask a question, drag a point to try a suggestion, then reveal the next view. Press **R** to restore the figure at that view. [Try one of six foundations lessons](docs/present.md#teach-a-ready-made-lesson) or [project to a second screen](docs/present.md#use-a-second-screen) while keeping notes private.
- **[Teach a contest problem](docs/present.md#teach-a-contest-problem)**. Open [IMO 2022 P4](https://youseng.github.io/geomira/#examples/imo-2022-p4) for the question, then choose **Guided lesson** to ask the class which triangles to compare. [Lessons](https://youseng.github.io/geomira/#examples/lesson) includes guided problems from the IMO, the Shortlist, all three levels of IGO, regional competitions and national papers. [Find a series](docs/examples-source.md#further-teaching-series) or [try an IGO lesson](https://youseng.github.io/geomira/#examples/walk-igo-2026-a1).
- **[IMO Shortlist geometry, 2006–2025](https://youseng.github.io/geomira/#shortlist) and [IMO geometry, 1959–2026](https://youseng.github.io/geomira/#examples/imo).** Choose **Contest Problems** in the top bar. Switch to IMO for 104 main-paper diagrams, including [the three-part 1960 P7](https://youseng.github.io/geomira/#examples/imo-1960-p7). Search by code or topic and preview the diagram or statement. Read the problem in **Write-up** and check the stated goal in [**Objects → Claims**](docs/examples-source.md#claims-in-the-examples) where available. [Diagrams and official sources](docs/examples-source.md).
- **[Iranian Geometry Olympiad](https://youseng.github.io/geomira/#examples/igo), APMO, RMM, EGMO, Balkan MO and JBMO, 2015–2026.** Find 222 more editable diagrams in **Contest Problems**. Type `IGO 2025 E1` for the Isfahan tilework, or [open its preview](https://youseng.github.io/geomira/#examples/igo-2025-e1). The questions and diagrams work offline.
- **[Malaysia contests](https://youseng.github.io/geomira/#examples/malaysia).** Search the Malaysian IMO and Squad Selection Tests, Junior Olympiad of Mathematics, and APMO Camp Selection Test by year and problem. See [paper dates and sources](docs/examples-source.md#malaysia-contests).
- **[National contests and selection tests](docs/examples-source.md#national-contests-and-selection-tests) since 2015.** Browse USAMO, USA TST and TSTST, CMO, China TST, Vietnam TST and Iran TST. Try [USA TST 2020 P6](https://youseng.github.io/geomira/#examples/usatst-2020-p6) to explore the diagonals of a cyclic 100-gon.
- **Point satisfying a condition.** In Points, enter a location and condition, or type `P lies on segment BC such that ∠APB = 45°`. Add `, closest to B` to select the nearest solution. When the valid locations form a curve, choose **Place P** and click the highlighted locus. [Conditions and examples](docs/adr/0087-point-satisfying-a-condition.md).
- **Draw during a lecture.** Choose **Draw** from Marks or Find a tool. Pick a pen colour and width, then drag on the canvas or tap for a dot. Undo removes one stroke. Marks follow the figure as you pan or zoom and travel with **File → Save / Download .geo**.
- **Portable documents.** File offers named New/Open/Save/Save As using `.geo` files.
  [Document and sharing guide](docs/document-files.md) explains drafts, local recovery and link limits.

- **Kimberling triangle centers.** In **Triangle centers → Kimberling center**, enter a number from 1 to 200 and pick three vertices. For example, `X_200 = kimberling(A, B, C, 200)` follows the triangle as you drag. Each selected center is computed locally and works offline. [Open any of the 200 centers on a live triangle](https://youseng.github.io/geomira/docs/kimberling.html#number-index).

- **Edit and share a construction.** Enter commands such as `M_a = midpoint(B, C)` in the Text panel or command line.
  Choose **Export → Share .geo file** to send the construction and its ink. You can include the write-up and private notes separately.
- **Every tool under twenty buttons.** Related tools share a button and its menu, the button
  remembers the one you used, and each tool has a one-key shortcut: click A, B, C for the circumcenter O,
  incenter I, orthocenter H, centroid G, nine-point center N, excenter I_a, or the
  circumcircle and incircle ω, the excircle and the nine-point circle; intersections and tangents ask which of two points you mean
  and write a selector that keeps that choice when the figure moves.
- **Focal conics and circular arcs.** Choose two foci and a point for an ellipse or both branches of a hyperbola. Select a focus and a directrix for a parabola. Find the foci of a five-point conic, bisect an arc, or try the [worked examples](https://youseng.github.io/geomira/docs/circles.html).
- **Honest about degeneracy.** An object that cannot be constructed is shown as undefined with
  its reason (“the circles are apart”), never drawn as garbage, and a point never jumps.
- **Measurements.** Display distances and angles as the figure changes. Exploring a figure
  does not establish a general theorem.
- **Transformations and layers.** Reflections, rotations, homotheties, translations and spiral
  similarities; a layer can hold the image of another layer and follows it.
- **Colors by name** (`color=red`, `blue`, `green`, `orange`, `purple`, `grey`, …) in
  Geomdraw's palette, the same on the canvas and in every export; hex colours as written.
  Polygons are outlines unless they are coloured.
- **PDF handouts.** Choose **Export → PDF handout…** to arrange a title, author, date, diagrams and typeset write-up. Insert a second diagram between claims and select its layers independently. [Handout guide](docs/document-files.md#pdf-handouts).
- **Exports** of what you see: SVG, PNG (with the figure's text inside), TikZ, and Asymptote,
  constructive where possible, with an AoPS form that uses `olympiad.asy`.
- **On a phone** too: a tool strip, the panels as a drawer, pan, pinch and drag by touch.
- **Offline.** After one visit the site opens and works without a network, and can be installed
  as an app; a new version is offered in a banner and applied when you reload. There is also a
  single-file copy, [Download Geomira](https://youseng.github.io/geomira/geomira.html),
  delivered from the same validated revision as the website. Save that HTML file and open it
  from disk in Chromium, Firefox or Safari. [Release provenance](releases/README.md) explains
  its source identity and checksums; `pnpm build` also produces a local candidate at
  `apps/web/dist-single/index.html`.

## An Asymptote export

The construction from the Euler line example (`examples/euler-line.geo`):

```text
A = (1, 4)
B = (-2, 0)
C = (5, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
G = centroid(A, B, C)
H = orthocenter(A, B, C)
e = line(O, H) [color=red, dash=dashed]
```

exports (Export → Asymptote, standalone) as a file that compiles with `asy` on its own. Its
objects are built from each other, not written as coordinates (helper functions such as
`gm_circumcenter` are defined at the top of the file; an excerpt):

```asy
pair A = (1, 4);
pair B = (-2, 0);
pair C = (5, 0);
path abc = A--B--C--cycle;
pair O = gm_circumcenter(A, B, C);
pair G = gm_centroid(A, B, C);
pair H = gm_orthocenter(A, B, C);
gmline e = gm_line(O, H);

draw(abc, gmc0 + linewidth(1.125));
draw(gm_path(e), gmc1 + linewidth(1.125) + linetype(new real[] {6.75, 5.25}, false));
gm_dot(A, 0.04375, gmc0, 1);
label("$A$", (1.07955, 4.07955), (1, 1), gmc0); // label of A
```

CI compiles every example's TikZ and Asymptote and checks Asymptote's coordinates against
Geomira's own values.

## Development

The specification is [docs/SPEC.md](docs/SPEC.md); progress is in
[docs/STATUS.md](docs/STATUS.md); decisions are in [docs/adr/](docs/adr/); project rules are in
[CLAUDE.md](CLAUDE.md); the language is described in [docs/language.md](docs/language.md).

```sh
pnpm install
pnpm verify   # typecheck + lint + depcruise + rules + test
pnpm build    # apps/web → apps/web/dist
pnpm e2e      # Playwright against the built app
```

Type `claim angle ABC = angle DEF`, `claim AB = CD`, or `claim ABCD cyclic` to mark the
figure. Entering a claim shows **True**, **False**, or **Undefined** for three seconds.
The marks stay on the figure. A change in that claim’s result shows it again for three seconds.
Open **Objects → Claims** at any time to see each statement and its current result, including
the reason for an undefined value. Claims survive saves, shares and reopening.
Turn on **More actions (⋯) → Discovery (beta)** to try **What is special?** and
**Special positions**. Discovery starts off and can miss useful relations. [The workspace guide](docs/workspace.md#explore-a-drawing) explains the checks,
limits and claim edits. Local and global Test controls remain internal.
See [the Olympiad evaluation](docs/benchmarks/discovery-results.md) for the results on
the bundled diagrams, including comparisons with published solution steps.

Internal engine development only (never release these output directories):

```sh
pnpm --filter @geomira/web dev:claims
pnpm --filter @geomira/web build:claims
pnpm --filter @geomira/web e2e:claims
```

These explicitly opted-in modes write `dist-claims/` and `dist-single-claims/`; normal
`pnpm build` writes the public workspace. Unit tests run both public-default assertions
and the existing engine suite. `pnpm e2e` covers the public builds; `e2e:claims` retains the
legacy interface and worker flows against the internal builds. See
[ADR-0065](docs/adr/0065-retire-public-claim-testing.md).

Add `?dev=1` to the address for the developer readouts (object counts, frame timing); it cannot enable claim testing.

Geomira is free software under the MIT licence ([LICENSE](LICENSE)).
