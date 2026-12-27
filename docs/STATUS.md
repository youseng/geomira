# STATUS

## Olympiad construction and solver checks (ADR-0319 to ADR-0322) • ACCEPTED

### Done

- Choose the point under the pointer and preserve the intended selection while dragging or inspecting overlapping points → `gestures-coincident.test.ts`, `gesture-derived.test.ts`, `olympiad-picking.spec.ts` and `choice-free-motions.test.ts`.
- Check assumptions, polygon winding, angles, incidence and distances at difficult scales → `precision-screen.test.ts`, `convex-winding.test.ts`, `translation-resolution.test.ts`, `angle-resolution.test.ts`, `angle-derived-range.test.ts`, `incidence-resolution.test.ts` and `metric-precision.test.ts`.
- Preserve a segment's internal ratio point across symmetry and check the accuracy of Move → `segment-ratio-branch.test.ts`, `condition-tangency.test.ts`, `move-straight.test.ts`, `move-scale.test.ts` and `move-preview-accuracy.spec.ts`.
- Keep the fitted view and tool controls usable on phones and tablets → `responsive-fit-mobile.spec.ts`, `responsive-panel-mobile.spec.ts`, `responsive-sheet-mobile.spec.ts` and `rotate-controls-mobile.spec.ts`.
- Match discovery measurements and claim results to the previewed figure and restore the original on close → `claim-draft.test.ts` and `flows-draft.spec.ts`.
- Avoid overflowing the stack when exporting deep constructions and preserve archive scroll positions as diagrams load → `asy-long-chain.test.ts` and `archive-images-about-page.spec.ts`.
- Keep the diagram resize handle and keyboard focus when a handout loads its fonts → `handout-reflow.spec.ts` and `flows-handoutpdf.spec.ts`.

### Not done

The checks cover numeric results for individual figures. They do not establish a theorem for all positions.

### Known bugs

A poorly conditioned figure can yield an inconclusive result or an unavailable snap. The hosted checks passed with their original time limits. Local timing results are recorded below.

### Uncertain

The touch checks use browser emulation. A physical keyboard or browser toolbar can further limit the drawing area.

### Changed frozen tests

None. All regression tests for these changes are in new files.

### Acceptance command output

Local focused checks of numerical conditions, edits and preview state

```text
 Test Files  5 passed (5)
      Tests  63 passed (63)

 Test Files  8 passed (8)
      Tests  54 passed (54)
```

Desktop and mobile Chromium checks of selection, Move, archive links and responsive controls

```text
  16 passed (18.9m)
```

Local browser runs covered discovery, layers, small screens, the second intersection and the selection toolbar on return from Present. The construction replay covered 1,754 documents. The last two browser runs cover the Move plot, mobile controls and diagram resizing during font loading.

```text
  12 passed (7.5m)
  13 passed (7.7m)
  10 passed (6.1m)
  5 passed (4.2m)

{ inputs: 1754, failures: 0 }
Failures 0 []
SVG_IDENTICAL
CSV_IDENTICAL
```

During local verification on this host, some tests exceeded their time limits. In a separate single-worker run of `job.test.ts`, all 200 trials of the 150-object case held, but the best time was 2,215 ms against a 1,500 ms budget. The same branch and PR checks on GitHub took 614 ms and 862 ms respectively. The tests and their time limits are unchanged.

The [complete candidate run](https://github.com/youseng/geomira/actions/runs/52147614919) produced the following results.

[pnpm verify](https://github.com/youseng/geomira/actions/runs/52147614919/job/161250843917)

```text
All matched files use Prettier code style!
✔ no dependency violations found (1737 modules, 10497 dependencies cruised)
ok   tolerance: 4537 files scanned, 0 violation(s)
ok   file-length: 4537 files scanned, 0 violation(s)
ok   test-count: 12548 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 4537 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 4537 files scanned, 0 violation(s)
 Test Files  1054 passed (1054)
      Tests  12548 passed (12548)
   Duration  1297.37s (transform 59.85s, setup 0ms, import 743.89s, tests 2738.80s, environment 163ms)
All files          |   95.54 |    90.37 |   99.13 |   98.14 |
```

[Public browsers, offline copy and PWA](https://github.com/youseng/geomira/actions/runs/52147614919/job/161250843456)

```text
  ✓  1081 [desktop] › e2e/handout-reflow.spec.ts:4:1 › handout keeps the resize handle on an unchanged diagram when fonts arrive (1.8s)
  ✓   622 [mobile] › e2e/handout-reflow.spec.ts:4:1 › handout keeps the resize handle on an unchanged diagram when fonts arrive (1.5s)
  ✓   689 [mobile] › e2e/move-such-that.spec.ts:53:1 › refines a click on a single locus and reports a failed search in the visible view (1.4s)
  ✓   707 [mobile] › e2e/modal-safety.spec.ts:357:1 › Escape closes one modal without cancelling a pending two-pick construction (1.7s)
  ✓  1078 [desktop] › e2e/handout-editor-startup.spec.ts:5:1 › Undo and Redo still reach typing done before the write-up editor loaded (1.3s)
  ✓   619 [mobile] › e2e/handout-editor-startup.spec.ts:5:1 › Undo and Redo still reach typing done before the write-up editor loaded (1.3s)
  ✓  1924 [file-webkit] › e2e/present-board-cross.spec.ts:38:1 › Present leaves the authored geometry, draft, camera, selection, storage and undo history alone (6.9s)
  ✓   987 [desktop] › e2e/flows-draft.spec.ts:48:1 › special positions show the draft verdict and measurements together, then restore the original (2.8s)
  ✓   810 [mobile] › e2e/responsive-sheet-mobile.spec.ts:21:1 › the known point prompt and both picked curves fit on a narrow phone (1.5s)
  ✓   811 [mobile] › e2e/rotate-controls-mobile.spec.ts:5:3 › Rotate keeps the angle, next pick and cancel action in sight at 320 (1.3s)
  ✓   807 [mobile] › e2e/responsive-fit-mobile.spec.ts:22:1 › a phone Fit survives rotation into a wide layout and respects a later manual zoom (1.1s)
  ✓  1179 [desktop] › e2e/olympiad-picking.spec.ts:4:1 › the first point selection offers the next tool on its first render (959ms)
  ✓   723 [mobile] › e2e/olympiad-picking.spec.ts:4:1 › the first point selection offers the next tool on its first render (790ms)
  ✓  1143 [desktop] › e2e/move-preview-accuracy.spec.ts:4:1 › Move distinguishes numerical snaps from exact checks before and after placement (1.4s)
  ✓    52 [desktop-webkit] › e2e/archive-images-about-page.spec.ts:3:1 › a contest link stays in view when the earlier screenshots arrive late (888ms)
  ✓   929 [desktop] › e2e/archive-images-about-page.spec.ts:3:1 › a contest link stays in view when the earlier screenshots arrive late (378ms)
  ✓   620 [mobile] › e2e/handout-layer-history.spec.ts:4:1 › undoing a layer removal restores the handout drawing and respects later caption edits (2.6s)
  ✓  1092 [desktop] › e2e/handout-visibility.spec.ts:4:1 › a student handout keeps a hidden answer out across a broken divider, blur and Undo (3.0s)
  2039 passed (43.7m)
```

[Internal browser run](https://github.com/youseng/geomira/actions/runs/52147614919/job/161250843901)

```text
  1830 passed (47.4m)
```

[Export checks](https://github.com/youseng/geomira/actions/runs/52147614919/job/161250843817)

```text
89 inputs: 83 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

### Requests

None.

## Saved handout layouts and page breaks (ADR-0318) • ACCEPTED

### Done

- A broken divider or a newly split solution cannot silently make that answer visible. Undo restores the prior layout across a blur. Later manual changes win → `apps/web/test/handout-visibility.test.ts` and `apps/web/e2e/handout-visibility.spec.ts`.
- Removing a layer and undoing restores diagram membership. A rename beyond the layout budget is refused → `apps/web/test/handout-layer-history.test.ts` and `apps/web/e2e/handout-layer-history.spec.ts`.
- Warn before layer controls could reveal a hidden answer, leave a diagram with no layers or remove dependent work → `apps/web/test/layer-audience.test.ts`, `apps/web/test/image-review.test.ts`, `apps/web/e2e/handout-audience.spec.ts` and `apps/web/e2e/flows-images.spec.ts`.
- A top-level dash divider creates two writing sections. The Live marker remains editable and preserves the Markdown → `apps/web/test/writeup-breaks.test.ts` and `apps/web/e2e/writeup-breaks.spec.ts`.
- A numbered list lets the author place, hide, move and remove writing, diagrams and new pages. Preview and printing use the same sheets → `apps/web/test/handout-sections.test.ts` and `apps/web/e2e/handout-sections.spec.ts`.
- Save layout changes in local recovery and a version 3 private file. Validate untrusted layout data and warn when defaults are needed. Keep version 1 and 2 output for drawings without layouts → `packages/lang/test/portable-handout.test.ts`.
- Reconcile source references and splits, retain unrelated edits, keep layout changes out of geometry Undo and protect handout text in sharing → `apps/web/test/handout-reconcile.test.ts`, `handout-session.test.ts` and `apps/web/e2e/handout-persistence.spec.ts`.
- A browser can replace a selection in several input events. Persist each intermediate source and reconcile against the original layout until the edit ends. Recover moved claims by their text before matching replacements. Two regressions cover omissions and manually reordered sections.

### Not done

The layout stores at most 256 sections and 1,048,576 JSON characters. The host does not recover the contents of corrupt layout JSON. It opens the figure and original write-up with a warning.

### Known bugs

None identified in the tested examples so far.

### Uncertain

Identical claims have no intrinsic identifier in the Markdown. Matching uses text and order. After a large rewrite, check where a diagram inserted inside a paragraph now falls. The next source revision can suggest a different break.

### Changed frozen tests

[ADR-0318](adr/0318-handout-layout.md) adds `validateHandout` to the expected portable module surface in `packages/lang/test/exports.test.ts`. The diff only adds lines. All other new tests use separate files.

### Acceptance command output

The handout changes were tested with the merged import work in #88. After
the first full run, a coach found that removing a hidden layer could expose
a solution, Undo could leave a diagram blank and editing a divider could
show hidden writing. The focused checks below cover the additional fixes.

```text
Test Files  7 passed (7)
     Tests  45 passed (45)
```

The seven files cover reconciliation, sections, session handling, visibility,
Undo, layer exposure and image loss. In a browser
the deletion warning identified the affected view and print section.
Canceling left the student drawing unchanged.

The [internal browser run](https://github.com/youseng/geomira/actions/runs/52132345750/job/161202030570) caught a divider edit in the temporary text box before the full write-up editor loaded. Opening the preview replaced the text box and lost the Undo history. The editor now transfers this draft and its original audience as one edit. The slow-load regression in `handout-editor-startup.spec.ts` exercises the handoff. The local run of writing, session and visibility tests produced

```text
 Test Files  4 passed (4)
      Tests  51 passed (51)
```

Initial local runs

```
apps/web/test/handout-reconcile.test.ts apps/web/test/writeup.test.ts
 Test Files  2 passed (2)
      Tests  13 passed (13)

apps/web/test/handout-session.test.ts
 Test Files  1 passed (1)
      Tests  4 passed (4)
```

Desktop and mobile Chromium results from local builds, including the inverted diagram, page breaks, privacy and persistence checks

```text
handout-persistence.spec.ts handout-sections.spec.ts writeup-breaks.spec.ts
  20 passed (24.7m)

handout-persistence.spec.ts (debug reports and PNG metadata)
  2 passed (2.9m)
```

The first [offline Firefox run](https://github.com/youseng/geomira/actions/runs/52098777278/job/161094642340) lost the first export override during replacement of the second claim. A test that clears and refills the selection reproduced the failure in Chromium. The new input handler retains the layout at the start of the edit while saving each intermediate document.

A separate enumeration checked all 120 orders of five distinct claims, each with 32 choices of omitted claims, a private edit, hidden text, a diagram and a page boundary. A second exercise checked every safe offset across all 225 pairings of 15 strings containing mathematical symbols, other characters and line endings.

```text
{"safeOffsets":825,"permutationsAndOmissions":3840,"errors":0}
```

Local reruns for browser input and claim matching

```text
handout-persistence.spec.ts (an export edit, selection replacement)
  4 passed (4.6m)

apps/web/test/handout-reconcile.test.ts apps/web/test/handout-session.test.ts apps/web/test/handout-sections.test.ts
 Test Files  3 passed (3)
      Tests  20 passed (20)
```

The [handout run](https://github.com/youseng/geomira/actions/runs/52107569658) tested [0471b6e0](https://github.com/youseng/geomira/commit/0471b6e021e72c009f9cd5dc957519d17b15850c) with an earlier revision of the importer. [PR #89](https://github.com/youseng/geomira/pull/89) records the integration with the final importer. The excerpts below are from that handout run.

[pnpm verify](https://github.com/youseng/geomira/actions/runs/52107569658/job/161122805399)

```text
All matched files use Prettier code style!
✔ no dependency violations found (1713 modules, 10409 dependencies cruised)
ok   tolerance: 4487 files scanned, 0 violation(s)
ok   file-length: 4487 files scanned, 0 violation(s)
ok   test-count: 12412 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 4487 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 4487 files scanned, 0 violation(s)
 Test Files  1033 passed (1033)
      Tests  12412 passed (12412)
   Duration  953.67s (transform 47.48s, setup 0ms, import 561.35s, tests 1968.16s, environment 99ms)
All files          |   95.55 |    90.37 |   99.13 |   98.13 |
```

[Public browsers, offline copy and PWA](https://github.com/youseng/geomira/actions/runs/52107569658/job/161122805819)

```text
  ✓  1642 [file-firefox] › e2e/handout-persistence.spec.ts:208:1 › a selection replacement can clear the editor before reinserting a retained claim (3.1s)
  ✓  1637 [file-firefox] › e2e/handout-persistence.spec.ts:144:1 › an export edit lasts until its own claim changes and the dialog explains the replacement (3.9s)
  ✓  1056 [desktop] › e2e/handout-persistence.spec.ts:171:1 › the recovered handout stays out of debug reports and PNG metadata (3.0s)
  ✓   622 [mobile] › e2e/handout-persistence.spec.ts:171:1 › the recovered handout stays out of debug reports and PNG metadata (3.1s)
  ✓  1047 [desktop] › e2e/handout-persistence.spec.ts:77:1 › an inverted handout survives source corrections, reload, private save and reopen (5.2s)
  ✓   613 [mobile] › e2e/handout-persistence.spec.ts:77:1 › an inverted handout survives source corrections, reload, private save and reopen (5.4s)
  ✓  1051 [desktop] › e2e/handout-persistence.spec.ts:113:1 › opening a preview is clean and sharing an export-only answer requires consent (2.4s)
  ✓   620 [mobile] › e2e/handout-persistence.spec.ts:144:1 › an export edit lasts until its own claim changes and the dialog explains the replacement (3.6s)
  ✓  1049 [desktop] › e2e/handout-sections.spec.ts:51:1 › inserts an inverted diagram and a new page between claims, with identical preview and print (1.5s)
  ✓   614 [mobile] › e2e/handout-sections.spec.ts:51:1 › inserts an inverted diagram and a new page between claims, with identical preview and print (1.3s)
  ✓   976 [desktop] › e2e/flows-handoutpdf.spec.ts:4:1 › the PDF uses the preview page count, paper dimensions and content in the same order (2.8s)
  ✓   881 [mobile] › e2e/writeup-breaks.spec.ts:5:1 › Live mode reveals a section break at the cursor and downloads the original dashes (1.2s)
  ✓  1388 [desktop] › e2e/writeup.spec.ts:31:1 › write-up typesets during input and retains malformed source across tabs, download and reload (2.8s)
  ✓   996 [desktop] › e2e/flows-persist.spec.ts:43:1 › opening a share link keeps the autosave; Restore previous figure brings it back (2.7s)
  ✓  1283 [desktop] › e2e/recovery-layout.spec.ts:78:1 › Recovery activation reveals its focused control after a retained native Text scroll (1.3s)
  ✓   815 [mobile] › e2e/startup-recovery-layout.spec.ts:8:3 › first successful local save preserves canvas bounds during point input (1.2s)
  2001 passed (41.6m)
```

[Internal browser run](https://github.com/youseng/geomira/actions/runs/52107569658/job/161122805620)

```text
  1792 passed (46.9m)
```

[Export checks](https://github.com/youseng/geomira/actions/runs/52107569658/job/161122805719)

```text
89 inputs: 83 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

A local run hit a worker startup timeout in `vitest list` for `packages/claims/test/exports.test.ts` and `packages/claims/test/figure-hypotheses.test.ts`. Both files passed on an isolated retry.

```text
 Test Files  2 passed (2)
      Tests  29 passed (29)
   Duration  12.51s (transform 8.79s, setup 0ms, import 11.36s, tests 80ms, environment 0ms)
```

I also tested local recovery in two offline sessions on the combined build. The browser went offline before loading either GeoGebra Import or the typesetter. The four phone files and three desktop files covered accepting and cancelling a replacement, preserving hidden objects, keeping the two-page layout after reloading, and preserving both claims after a layout error. A separate two-tab run kept two different solutions with private notes, captions and handout edits through conflict resolution and download.

```text
PASS. Four additional real files, live formulas, a persisted handout, 2 preview pages, cancellation, document isolation.
PASS. 3 real files, live formulas, a persisted handout, 2 preview pages, cancellation, document isolation.
PASS. Saved work unchanged after sharing and export.
```

### Requests

None.

## GeoGebra Import and full-height formulas (ADR-0317) • ACCEPTED

### Done

- The File menu and standard picker read a local 2D `.ggb`. Conversion and skipped names are shown before replacement. The original file is never overwritten → `apps/web/e2e/geogebra-import.spec.ts` and `apps/web/test/geogebra-session.test.ts`.
- Stored and deflated archives have size, checksum and structure checks → `apps/web/test/geogebra-archive.test.ts`.
- Resolve live dependencies, angle units, selectors and marks. Reopen the result through the ordinary reader and test edits → `apps/web/test/geogebra-convert.test.ts`, `geogebra-commands.test.ts` and `geogebra-command-cases.test.ts`.
- Expand MathML vertically and keep horizontal overflow on the wrapper → `apps/web/e2e/writeup.spec.ts`.
- Keep automatic labels off point dots where possible, including dots without names. Retain deliberate offsets → `packages/scene/test/imported-labels.test.ts`. See the [layout check](geogebra-samples.md#visual-spacing) for residual contacts on dense figures.
- In a separate interoperability exercise, all 31 worksheets from [four public collections](geogebra-samples.md) opened. Of 988 objects, 981 imported. G in China MO 2020 P2 had non-finite saved coordinates. Six hidden pen strokes in USEMO 2019 P1 were skipped. An independent exercise made 158 small free-point edits and 134 glider edits. All 134 glider positions passed the incidence and path bounds checks.
- In [26 additional constructions](geogebra-samples.md#additional-2d-constructions), 540 of 632 objects imported. A saved checkbox condition keeps each of 121 solution objects in six files hidden. Unreadable conditions are reported and hidden → `apps/web/test/geogebra-visibility.test.ts` and `apps/web/e2e/geogebra-import.spec.ts`. Separate macro files are detected without reading their contents.
- All 560 small edits across both groups moved the requested point and left the imported geometry defined. All 204 path checks passed, including 18 conic positions.
- Keep simple mathematical captions legible. Turn colliding default line names and look along the line if the midpoint is crowded. The [additional examples](geogebra-samples.md#additional-2d-constructions) include a pencil of lines and a symmedian figure with coordinate captions.

### Not done

- See [ADR-0317](adr/0317-geogebra-import.md) for unsupported constructions, suggestions for 2D geometry and visual differences. There is no GeoGebra writer, macro runtime, spreadsheet, CAS or 3D importer.

### Known bugs

All 57 files opened. Across the 285 sample views, 17 still have at least one estimated label box touching a visible point or overlapping another name. No box extends past the surface. Use the Move tool to reposition labels if needed.

### Uncertain

Large drags across a singularity can produce different branch choices between the two applications. The movement exercise checked the recovered figures in Geomira. It did not replay each edit in GeoGebra.

### Changed frozen tests

Added the display formula regression at the end of `apps/web/e2e/writeup.spec.ts`. No assertions or earlier lines changed.

### Acceptance command output

The local combined run passed 97 tests. The 8 MiB stream test took 6.08 seconds on the loaded host and hit the five-second timeout. Rerunning the complete archive file with `--testTimeout=60000` produced

```
 Test Files  1 passed (1)
      Tests  27 passed (27)
```

Local reruns after adding inline paths and label spacing. The two Playwright results cover the picker and the formula display in desktop and mobile Chromium.

```text
apps/web/test/geogebra
 Test Files  5 passed (5)
      Tests  115 passed (115)

packages/scene/test/*label*.test.ts packages/scene/test/angle-spacing.test.ts packages/export/test/snapshots.test.ts
 Test Files  12 passed (12)
      Tests  72 passed (72)

e2e/geogebra-import.spec.ts
  12 passed (6.9m)

e2e/writeup.spec.ts (vertical overflow)
  2 passed (7.4m)
```

A separate check ran the same renderer on 1,060 contest figures at five sizes. All 43,480 labels stayed on the surface and clear of one another and of visible points.

Initial full run on [50e5ae08](https://github.com/youseng/geomira/commit/50e5ae081cc175177aa86423b24ba9963940187e) before the additional visibility, caption and line placement changes

[pnpm verify](https://github.com/youseng/geomira/actions/runs/52106568663/job/161119715979)

```text
All matched files use Prettier code style!
✔ no dependency violations found (1705 modules, 10379 dependencies cruised)
ok   tolerance: 4467 files scanned, 0 violation(s)
ok   file-length: 4467 files scanned, 0 violation(s)
ok   test-count: 12348 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 4467 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 4467 files scanned, 0 violation(s)
 Test Files  1028 passed (1028)
      Tests  12348 passed (12348)
   Duration  1265.03s (transform 57.65s, setup 0ms, import 713.37s, tests 2690.63s, environment 161ms)
All files          |   95.55 |    90.34 |   99.12 |   98.13 |
```

[Public browsers, offline copy and PWA](https://github.com/youseng/geomira/actions/runs/52106568663/job/161119715572)

```text
  ✓  1018 [desktop] › e2e/geogebra-import.spec.ts:42:1 › previews a GeoGebra figure on a blank canvas and saves its editable definitions (1.0s)
  ✓   595 [mobile] › e2e/geogebra-import.spec.ts:42:1 › previews a GeoGebra figure on a blank canvas and saves its editable definitions (1.5s)
  ✓   310 [desktop-webkit] › e2e/writeup.spec.ts:370:1 › display formulas expand to fit x² and every row without a vertical scrollbar (1.8s)
  ✓   553 [desktop-firefox] › e2e/writeup.spec.ts:370:1 › display formulas expand to fit x² and every row without a vertical scrollbar (2.1s)
  ✓   894 [mobile] › e2e/writeup.spec.ts:370:1 › display formulas expand to fit x² and every row without a vertical scrollbar (1.4s)
  1962 passed (39.7m)
```

[Internal browser run](https://github.com/youseng/geomira/actions/runs/52106568663/job/161119716055)

```text
  1768 passed (36.3m)
```

[Export checks](https://github.com/youseng/geomira/actions/runs/52106568663/job/161119715863)

```text
89 inputs: 83 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

The regression for an unchecked teaching checkbox also passed locally on desktop and mobile after the additional changes.

```text
apps/web/test/geogebra-*.test.ts
 Test Files  6 passed (6)
      Tests  139 passed (139)

e2e/geogebra-import.spec.ts -g 'unchecked teaching'
  2 passed (1.3m)
```

At 390 × 664, a long report showed only part of the action row. The mobile test failed with `Received: viewport ratio 0.53125` for **Import and replace**. The report can now shrink to keep all the actions visible. The two focused browser tests cover draft recovery, scrolling and the controls at 390 × 664, 360 × 566, 320 × 568 and 568 × 320.

```text
packages/scene/test/*label*.test.ts packages/scene/test/angle-spacing.test.ts packages/export/test/snapshots.test.ts
 Test Files  12 passed (12)
      Tests  75 passed (75)

e2e/geogebra-import.spec.ts -g 'long import report'
  4 passed (2.1m)
```

The [independent relation check](geogebra-samples.md#relations-after-a-save-and-an-edit) passed in a second run in offline Chromium with the same 57 archives.

The [final GeoGebra run](https://github.com/youseng/geomira/actions/runs/52114695447) tested [d3a2e728](https://github.com/youseng/geomira/commit/d3a2e728f6fd08c9e448c2bcde8876bdc8b5790f).

[pnpm verify](https://github.com/youseng/geomira/actions/runs/52114695447/job/161145596314)

```text
All matched files use Prettier code style!
✔ no dependency violations found (1707 modules, 10387 dependencies cruised)
ok   tolerance: 4470 files scanned, 0 violation(s)
ok   file-length: 4470 files scanned, 0 violation(s)
ok   test-count: 12375 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 4470 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 4470 files scanned, 0 violation(s)
 Test Files  1029 passed (1029)
      Tests  12375 passed (12375)
   Duration  1136.16s (transform 58.86s, setup 0ms, import 706.90s, tests 2332.73s, environment 116ms)
All files          |   95.55 |    90.34 |   99.12 |   98.13 |
```

[Public browsers, offline copy and PWA](https://github.com/youseng/geomira/actions/runs/52114695447/job/161145596102)

```text
  ✓  1020 [desktop] › e2e/geogebra-import.spec.ts:42:1 › previews a GeoGebra figure on a blank canvas and saves its editable definitions (2.1s)
  ✓   595 [mobile] › e2e/geogebra-import.spec.ts:42:1 › previews a GeoGebra figure on a blank canvas and saves its editable definitions (1.8s)
  ✓   309 [desktop-webkit] › e2e/writeup.spec.ts:370:1 › display formulas expand to fit x² and every row without a vertical scrollbar (2.8s)
  ✓   554 [desktop-firefox] › e2e/writeup.spec.ts:370:1 › display formulas expand to fit x² and every row without a vertical scrollbar (3.0s)
  ✓   895 [mobile] › e2e/writeup.spec.ts:370:1 › display formulas expand to fit x² and every row without a vertical scrollbar (1.9s)
  1966 passed (57.2m)
```

[Internal browser run](https://github.com/youseng/geomira/actions/runs/52114695447/job/161145596357)

```text
  1772 passed (51.8m)
```

[Export checks](https://github.com/youseng/geomira/actions/runs/52114695447/job/161145596485)

```text
89 inputs: 83 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

### Requests

None.

## Contest constructions and their hypotheses (ADR-0316) • ACCEPTED

### Done

- All 710 papers and their 637 lessons retain their titles and write-ups. The preview offers other constructions under the same paper. A choice opens and saves with its instructions → `apps/web/test/construction-variants.test.ts`, `apps/web/e2e/contest-variants.spec.ts`.
- Corrected missing roots, forbidden side extensions, valid line extensions, symmetric inputs and reflected tangencies. Added constrained alternatives to numerical placements → `apps/web/test/contest-fidelity.test.ts`, `contest-solvers.test.ts`, `imo-branches.test.ts`, `regional-igo-repairs.test.ts` and `regional-asia-branches.test.ts`.
- Variable polygon sizes, vectors, disjoint disks and returning paths have independent measurements → `apps/web/test/contest-families.test.ts`, `imo-families.test.ts`, `regional-igo-families.test.ts`, `regional-asia-families.test.ts` and `contest-solvers.test.ts`.
- Extended visible lines to their defining intersections and exercised both outcomes of the ISL 2015 G7 incircle problem → `apps/web/test/contest-strokes.test.ts`, `shortlist-2023-intersections.test.ts` and `imo-strokes.test.ts`.
- At exact slider endpoints the numeric check samples toward the interior. Existing tolerances and invalid base cases are unchanged → `packages/claims/test/slider-ends.test.ts`.
- IGO 2022 Intermediate P5 also locates the common point when the lines coincide. CMO 2022 P5 offers a separate nine-object solution with both lines counted → `apps/web/test/igo-incidences.test.ts` and `cmo-nine-objects.test.ts`.

### Not done

- Some questions quantify over infinitely many configurations. The menu offers finite editable examples. A placement recovered with Move is still a placement. The original commands remain available.
- Some external comparisons use published transcriptions. The five 2025 Malaysian entries in [Bariz](https://github.com/Hakkush-07/bariz/blob/0154e24d26eaf1d5f9df435766defdcfc4f887c0/data/bariz.sqlite3.xz) are examples. Many contest papers have no figure.

### Known bugs

None newly known in the opening positions. A free edit can leave the hypotheses. For example, move B in the standard ISL 2015 G4 diagram. Use Snap back to recover the recorded position, or select Moving parallelogram to keep the circle through M while both side cuts exist.

### Uncertain

A numeric claim reports its current configuration. Trial placements, inequalities, point orders and open endpoints require checking the stated domain.

### Changed frozen tests

See [ADR-0316](adr/0316-construction-fidelity.md).

- `apps/web/test/contest-claims.ts` records the two incidences of ISL 2006 G6, including the coincident-line case, both roots in ISL 2010 G1 and a product for ISL 2016 G3.
- `apps/web/test/lesson-parameters.test.ts` exercises the former positions under the two adaptive angle controls and adds wider samples.
- `apps/web/test/regional-igo-2020.test.ts` follows the booklet's y and z labels in Elementary 3.
- `apps/web/test/historical-index.test.ts` puts IMO 1966 P6 on page two of the linked English paper and checks both questions.
- `apps/web/test/regional-labels.test.ts` adds five sizes for 152 Shortlist entries and every alternative, and checks presentation framing on ISL 2010 G7.

### Acceptance command output

Initial targeted runs

```
packages/claims/test/slider-ends.test.ts
 Test Files  1 passed (1)
      Tests  6 passed (6)

e2e/contest-variants.spec.ts
  2 passed (48.5s)
```

For [87025c1c](https://github.com/youseng/geomira/pull/87), merged in 29cd0d8b. Output excerpts from the full pull request run follow.

[pnpm verify](https://github.com/youseng/geomira/actions/runs/52098062860/job/161092277768)

```text
All matched files use Prettier code style!
✔ no dependency violations found (1681 modules, 10289 dependencies cruised)
ok   tolerance: 4433 files scanned, 0 violation(s)
ok   file-length: 4433 files scanned, 0 violation(s)
ok   test-count: 12231 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 4433 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 4433 files scanned, 0 violation(s)
 Test Files  1022 passed (1022)
      Tests  12231 passed (12231)
   Duration  1241.41s (transform 55.96s, setup 0ms, import 701.76s, tests 2648.14s, environment 153ms)
All files          |   95.54 |    90.33 |   99.12 |   98.13 |
```

[Public browsers, offline copy and PWA](https://github.com/youseng/geomira/actions/runs/52098062860/job/161092278054)

```text
  ✓   895 [desktop] › e2e/contest-variants.spec.ts:4:1 › a different construction keeps the question and opens with its own instructions (2.6s)
  ✓   554 [mobile] › e2e/contest-variants.spec.ts:4:1 › a different construction keeps the question and opens with its own instructions (2.4s)
  1945 passed (56.5m)
```

[Internal browser run](https://github.com/youseng/geomira/actions/runs/52098062860/job/161092278178)

```text
  1751 passed (44.4m)
```

[Export checks](https://github.com/youseng/geomira/actions/runs/52098062860/job/161092278204)

```text
89 inputs: 83 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

### Requests

None.

## The palette as twenty family buttons (ADR-0315) • ACCEPTED

### Done

- The palette has 20 buttons in place of 82. Each stands for a family of tools and opens a menu of them. Every tool is in exactly one family and every family lies inside one of the older groups → `packages/editor/test/tool-families.test.ts`.
- A button shows the active tool of its family, else the last one used there, else the first. The last tools are read back validated from this browser's preferences → `apps/web/test/palette-notices.test.tsx`.
- The arrow, a second click, a right click, a held touch and the keyboard open the menu. A press on the canvas closes it and still counts as the pick. A key or a search changes the button too, over a reload, and no button moves → `apps/web/e2e/palette-families.spec.ts`.
- The menu also opens when the mouse rests on a button, sooner on its arrow, so another tool takes one click. Passing over the palette opens nothing, the menu takes no focus from what is being typed and it closes when the mouse leaves → `apps/web/test/menu-hover.test.ts`, `apps/web/e2e/palette-families.spec.ts`.
- With nothing pinned and no own tools, the whole palette is in view at 1366 × 768 and 1366 × 630 → `apps/web/e2e/palette-families.spec.ts`.
- Pinning from a menu's row, with recent tools only in the empty **Find a tool** field → `apps/web/e2e/palette-workspace.spec.ts`.
- Search, tool cards and the manual's reference name the family where a tool is found → `apps/web/test/discovery-commands.test.tsx`, `apps/web/e2e/flows-findtools.spec.ts`.
- A pass over the rest of the interface (ADR-0315, decisions 9 to 13): zoom control, command-line focus, panel divider, selected rows, link colour and first-use card. These are looks only. The screenshot baselines cover the ones in view and I reviewed light, dark, tablet and phone screenshots by eye.

### Not done

- Four manual pictures are retaken (`pin`, `recipe-steps`, `number`, `phone`). The other pictures that include the palette still show the old one beside their figure. The text of the pages is up to date.
- The waits of 300 ms, 120 ms and 400 ms are estimates. No student or coach has tried the palette yet.

### Known bugs

- On the checking machine these fail with and without this change: `document-files` (named duplicate), `present-visual-coach` desktop, `present-visual` mobile, `flows-design` claim field width and `flows-review` canvas pixel ratio. The base revision passed CI, so they come from this machine.

### Uncertain

None. No mathematics changed.

### Changed frozen tests

All under [ADR-0315](adr/0315-palette-families.md). Checks that a tool exists, is named and described, and builds the right object are kept and read through the menus.

- `packages/editor/test/exports.test.ts`: the new module's names.
- `apps/web/test/design.test.tsx`: every tool once, now in the menus.
- `apps/web/test/palette-notices.test.tsx`: the tests of folding are replaced by tests of the families, since folding is gone.
- `apps/web/test/discovery-commands.test.tsx`: two searches follow the families.
- `apps/web/e2e/helpers.ts`: `tool()` opens the menu when the button shows another tool.
- `apps/web/e2e/`: `flows-findtools`, `palette-workspace`, `workspace-layout`, `flows-centers`, `flows-projective`, `flows-design`, `design-mobile`, `discovery-interface` and `placement-notes` specs, for the new places and names.
- Baselines from the CI render ([GUI review](https://github.com/youseng/geomira/actions/runs/52057831386), `fef85063`, artifact `17955438703`): `public-layout` desktop and phone, `flows-design` main and claims, `design-mobile` phone. Only the phone one was over its limit. The others passed under the limit of 1 % while showing the old palette, so they are replaced too. No limit changes. The drawings in them are the same. `apps/web/public/screenshots/main-desktop.png` is the exact `public-layout` desktop image, SHA-256 `c19485121448b52a7dc78620b6103fe0a3518c7c13da65e2619c1ccc7af64e09`.

### Acceptance command output

- `pnpm typecheck`, `pnpm lint` and `pnpm depcruise` passed.
- `pnpm exec vitest run --shard=1/2` `Test Files 496 passed (496)`, `Tests 4341 passed (4341)`
- `pnpm exec vitest run --shard=2/2` `Test Files 496 passed (496)`, `Tests 6538 passed (6538)`
- `pnpm rules`: `test-count: 10879 tests, floor 4863`, `add-only: frozen tests compared with run-16c, 0 violation(s)`. All six rules passed.
- [CI on `bd5277f5`](https://github.com/youseng/geomira/actions/runs/52061151704), the last commit that changes the app
  `verify`: `Test Files 993 passed (993)`, `Tests 10887 passed (10887)`, all six rules, coverage 95.55 % of statements
  `web`: `1943 passed (41.5m)`, `web-internal`: `1749 passed (36.6m)` in Chromium, Firefox and WebKit. `exports` and `candidate` passed.
- The runs below were made while working. Except where noted they are from before the menus opened under a resting mouse.
- Public build, Chromium desktop, phone and file: 999 passed, 9 failed. Six are the machine's failures above, two are the `public-layout` baselines, one is `release-download`, whose packaging step was not run here.
- Internal build, design, flows, palette, workspace and drawer suites: 238 passed, 6 failed. Three are baselines, two are the machine's, and the last named a button that is now in a menu. That test is updated and passes.
- After the last change, public build, Chromium desktop: 486 passed, 2 failed, both the machine's failures above.

### Requests

- Please try the new palette on a classroom laptop and a phone. The families and their order are one table in `packages/editor/src/tool-families.ts`.

## Malaysian classroom walkthroughs (ADR-0314) • ACCEPTED

### Done

- [Malaysia contests in Lessons](https://youseng.github.io/geomira/#examples/lesson-malaysia) has 30 guided diagrams. These pair with 12 IMO TST, 5 Squad Selection, 7 JOM and 6 APMO Camp problems. The original 31 problem files are unchanged. The [manual](https://youseng.github.io/geomira/docs/archive.html) explains how to select between two 2025 P5s.
- Ask for a pairing before revealing D in [TST 2026 P12](https://youseng.github.io/geomira/#examples/walk-mytst-2026-p12). The final angle slider illustrates a family of quadrilaterals. New tests also check that all four tangent segments in TST 2025 P12 contain the required vertices and that both positions of Squad 2025 P2 meet the givens.

### Not done

- Squad 2025 P7 has only the original question and the supplied points. No solution or lesson accompanies it. The unpublished 2026 Squad paper and withdrawn 2022 TST P3 remain outside the catalogue.

### Known bugs

- Dragging X in the 2026 TST P2 lesson may temporarily show its supporting line. No board step requires a drag. As with other series, enlarged text on crowded diagrams may overlap.

### Uncertain

- [Malaysian classroom notes](malaysia-lesson-notes.md) discuss the distinction between lines and rays in Squad 2025 P2 and the equal-radius case in TST 2025 P12. Both lessons keep the original wording. The second Squad diagram meets the givens but has angles 45° and 135°.

### Changed frozen tests

- [ADR-0314](adr/0314-malaysia-lessons.md) → `apps/web/test/contest-lessons.test.ts` and `apps/web/test/regional-lessons.test.ts`. Check specific new companions and preserve negative cases with absent years, a withdrawn problem and the compass question.

### Acceptance command output

- `pnpm --filter @geomira/web typecheck`, ESLint with zero warnings on the changed files, and `git diff --check` passed.
- `pnpm exec vitest run` with fourteen suites for lessons, geometry, archive search, placements and the public manual
  `Test Files 14 passed (14)`, `Tests 795 passed (795)`.
- The thirty Malaysian files matched the original Write-ups after a round trip. The separate audit covered 224 prompts, 220 distinct drawings summed per lesson, 80 numerical claims and 900 combinations of size and board controls at standard text size.
- `pnpm exec playwright test` on the public build, desktop and phone, lesson, archive, presentation and manual suites
  `51 passed (4.9m)`.

### Requests

None.

## IGO at all three levels (ADR-0313) • ACCEPTED

### Done

- [All 148 IGO lesson links](https://youseng.github.io/geomira/#examples/lesson-igo) now pair to their own statements. There are 40 Elementary, 51 Intermediate and 57 Advanced lessons. Use `IGO 2019 P2` in Lessons for all three papers or the letter E, I or A for just one. The [teaching notes](igo-lesson-notes.md) give six ways to lead a discussion and eight cases to check before class.
- The [Isfahan panel](https://youseng.github.io/geomira/#examples/walk-igo-2025-e1) starts whole before isolating four tiles. A search for Isfahan in All examples used to return the same problem twice after adding the lesson. The original archive-only search test caught this and now passes without edits.
- `apps/web/test/igo-lessons.test.ts` checks the full list in catalogue order, class-specific searches, direct links and switching levels. `apps/web/e2e/igo-lessons.spec.ts` changes the 2019 P2 selection across three levels, opens the matching statement and projects a public prompt on desktop and phone.

### Not done

- This change covers the existing IGO archive. It adds no other contest papers. The physical projector rehearsal remains deferred.

### Known bugs

- At least one stage in 85 of the 607 contest lessons can show a normally hidden support while dragging. Advancing a lesson requires no dragging. On dense figures enlarged text may still overlap.

### Uncertain

- The [classroom notes](igo-lesson-notes.md) document the signs in 2020 Intermediate P4 and a parallel configuration in 2023 Intermediate P4. The teaching copies keep the stated questions intact and explain which assumptions yield the indicated conclusions.

### Changed frozen tests

- [ADR-0313](adr/0313-igo-levels.md) → `apps/web/test/regional-lessons.test.ts` and `apps/web/e2e/regional-walkthroughs.spec.ts`. Keep the 57-paper Advanced check under its level filter, check the new E1 and I1 companions, and use the absent 2018 E1 to test a missing entry.

### Acceptance command output

- `pnpm exec vitest run` with eleven lesson, archive, manual and placement suites and one worker
  `Test Files 11 passed (11)`, `Tests 729 passed (729)`. One USA TST 2025 P3 case had timed out under parallel load. The rerun used the original limit.
- `pnpm exec playwright test` on the public build, desktop and phone, lesson, archive, presentation and manual suites
  `37 passed (5.0m)`.
- The read-back and framing audit covers 4,111 steps, 4,039 distinct drawings summed per lesson, 1,060 claims and 18,210 size and control combinations at standard text size. The final 91 IGO files alone cover 557 steps, 550 distinct drawings and 172 claims. Independent checks covered ten mathematical identities at 250 positions each, the six pocket counts in the 2019 billiard problem and the counterexample in 2020 Intermediate P4.

### Requests

None.

## National contest lessons and classroom review (ADR-0312) • ACCEPTED

### Done

- `apps/web/test/asia-lessons.test.ts` and `apps/web/test/contest-lessons.test.ts` pair 52 China TST, 17 CMO, 23 Vietnam TST and 50 Iran TST entries with their original problem files. Each teaching copy retains the exact Write-up. The 142 new lessons bring the contest total to 516.
- `apps/web/e2e/asia-walkthroughs.spec.ts` switches between China, Iran and Vietnam, opens the statement and then presents the first question with the private note withheld. It runs on desktop and phone.
- The [coach notes](asia-lesson-notes.md) give 28 reproducible checks. The [Shortlist notes](lesson-configurations.md) now include the distinct-point convention in 2022 G4. The review of all 184 IMO and Shortlist entries led to changes in 60 teaching files. Students see symbols defined in the question and have time to predict the largest triangle in IMO 2006 P6 before the reveal.
- `apps/web/test/lesson-parameters.test.ts` checks opposite slices in that lesson and ISL 2006 G10. It also checks two angle sliders with both archive and teaching files, including the Shortlist aliases. These ranges apply to the starting vertices. Seven of the eight slider tests failed with the former ranges. The three affected paper files change only their slider bounds.

### Not done

- This batch has no Malaysian teaching copies. The compass exercise still opens only its statement and the two given points. The browser checks used virtual displays.

### Known bugs

- In 68 of the 516 contest lessons, dragging a point can reveal a supporting line or circle in at least one view. No such drag is needed to advance. The earlier caveat about larger text on crowded boards still applies.

### Uncertain

- Official solutions and published diagrams sometimes require a distinct point, a particular ray or a finite intersection. The linked checks explain what changes under other readings. A numerical claim only checks the displayed configuration.

### Changed frozen tests

None.

### Acceptance command output

- Focused lesson, archive, index, placement and parameter tests with `pnpm exec vitest run` in nine files
  `Test Files 9 passed (9)`, `Tests 625 passed (625)`.
- Public desktop and phone tests with `pnpm exec playwright test` in the lesson, archive and manual suites
  `35 passed (5.2m)`. The new test selects **Statement** before inspecting the article.
- The read-back and framing audit covered 3,554 steps, 3,489 distinct drawings summed per lesson, 888 numerical claims and 15,480 size and control combinations at standard text size. The new 142 files contributed 1,036 steps, 1,028 distinct drawings and 342 claims.

### Requests

None.

## Regional and US contest lessons (ADR-0310–0311) • ACCEPTED

### Done

- [IGO Advanced 2025 A1](https://youseng.github.io/geomira/#examples/walk-igo-2025-a1) is one of 190 new guided lessons. The original 57 IGO Advanced problems, 15 APMO, 22 EGMO, 13 RMM, 12 Balkan, 12 Junior Balkan, 15 USAMO, 17 USA TST and 27 TSTST statements remain separate. `apps/web/test/{regional-lessons,contest-lessons}.test.ts` check the series, exact statements, drawings and guide links.
- Search distinguishes A1, I1 and E1 and recognises the alternative USOMO and IGO Free names. `apps/web/e2e/regional-walkthroughs.spec.ts` checks opening, returning to the right level and keeping notes off the public display. `apps/web/e2e/present-lessons-mobile.spec.ts` also exercises the original Miquel lesson in the larger collection.
- [References](lesson-references.md) and [six worked configuration checks](regional-lesson-notes.md) are separate from the first preview. A classroom can follow the given order or use the second diagram to test the wording.

### Not done

- The IGO Elementary and Intermediate collections remain available as problems. This batch teaches the Advanced set. The checks used virtual displays.

### Known bugs

- In the 374 contest lessons, 55 have at least one step where dragging a point can expose a hidden construction line. The saved presentations do not need those drags. The previous large-text caveat still applies.

### Uncertain

- The reading of an angle bisector as a ray versus a line, symmetry and coincident or parallel objects can change the answer. The linked configuration checks specify the conventions used. The archived wording is unchanged.

### Changed frozen tests

- [ADR-0310](adr/0310-more-lesson-series.md) covers `apps/web/e2e/present-lessons-mobile.spec.ts`. The test now uses the full accessible name of the Foundations lesson. A substring also selected USA TSTST 2019 P5. All existing phone actions and assertions remain.
- [ADR-0311](adr/0311-release-bytes.md) covers `apps/web/e2e/release-download.spec.ts`. Compare both complete files with `Buffer.equals`. The public file browser checks, test count and 30-second limit are unchanged.

### Acceptance command output

- Focused lesson, placement and index suite with `pnpm exec vitest run` in seven files
  `Test Files 7 passed (7)`, `Tests 466 passed (466)`.
- Public desktop and mobile tests with `pnpm exec playwright test` in the contest, regional, Present lesson, archive and manual suites
  `33 passed (4.6m)`.
- The diagram audit opened and round-tripped 374 lessons, 2,518 stages, 2,461 different drawings summed within lessons and 546 claims. The 11,220 framing samples covered 15 screen sizes, the shared view and the Presenter controls at standard text size.
- `pnpm exec vitest run packages/discovery/test/derivations.test.ts` passed all 31 cases after a loaded local run exceeded the 120-second limit for the nine-point figure. The time limit and mathematical tolerances are unchanged.

- On a 7,164,639-byte sample under load, generic deep equality took 64 seconds and exact buffer equality took 5.5 milliseconds. The latter also rejected a change in the last byte.

### Requests

None.

## Guided contest lessons for the IMO and Shortlist (ADR-0309) • ACCEPTED

### Done

- Open [IMO 2022 P4](https://youseng.github.io/geomira/#examples/imo-2022-p4) to set a problem. Choose **Guided lesson → Present** for a sequence of questions. **Problem** brings the original statement back. The first teaching preview draws only the opening scene. Private notes stay off the board and out of search.
- [Lessons](https://youseng.github.io/geomira/#examples/lesson) contains 33 IMO and 151 Shortlist entries from 2006–25, in addition to the six Foundations lessons. A problem appearing in both contests is accessible under both codes. An [illustrated example](https://youseng.github.io/geomira/docs/present.html) shows the workflow. The contest files are unchanged.
- Across 1,274 steps, the notes explain why to choose a construction and how to justify the next step. The six lessons that retain recorded **Move such that** placements pause their dependent checks and support **Snap back** even after export and reopen.

### Not done

ISL 2015 G8 counts triangulations. It remains a problem in the archive. The four discrete geometry exclusions in the source catalogue are unchanged.

### Known bugs

At a large text size on a narrow screen, neighbouring labels can overlap. In particular check ISL 2009 G3, 2017 G7 and 2021 G8 at 150%. The standard text setting passed the checks below.

### Uncertain

- [Configuration notes](lesson-configurations.md) give explicit examples for four questions where a diagram or solution uses extra point order or ray information. The lessons identify the relevant hypotheses and keep the printed questions intact.
- Dragging a point can reveal a hidden supporting line in 32 lessons. The rehearsed steps do not require such a drag. The mathematical checks below sample configurations and complement the arguments in the notes.

### Changed frozen tests

[ADR-0309](adr/0309-contest-lessons.md) covers these changes.

- `apps/web/test/present-example-browser.test.ts` and `regional-index.test.ts` check the six original lessons within the expanded collection. `placement-notes.test.ts` retains all 31 problem placements and checks that the corresponding lesson resolves to its source. `contest-placement.test.ts` runs the same drag, restore, undo and reopen assertions on the lessons and checks an independent claim after a rename.
- `apps/web/e2e/{documentation-pages-smoke,present-lessons-cross}.spec.ts` select Foundations to check the original material. `shortlist.spec.ts` distinguishes the 725 previous entries from the new lessons.

### Acceptance command output

- `pnpm install --frozen-lockfile --offline && pnpm verify` passed 10,362 tests in 985 files. Coverage was 95.55% statements, 90.32% branches, 99.12% functions and 98.13% lines.
- The lesson audit read and round-tripped 184 files. It found 1,228 different stage drawings summed within lessons. All 167 embedded claims held. All 5,520 standard-size layout cases passed across 15 screen sizes and two camera settings, including 320 × 514 and 720 × 405.
- Targeted checks passed 242 placement and lesson tests in three files. The desktop and mobile lesson, manual and shortlist run passed 29 cases. The configuration notes show how to reproduce four order-sensitive checks.

### Requests

No dependencies or decisions requested.

## Focal conics, circular arc midpoints and Malaysia contests (ADR-0306–0308) • ACCEPTED

### Done

- **Contest Problems** opens the existing archive with the same preview, focus restoration and phone shortcut. Switch **Discovery (beta)** on and off in **⋯**. The [manual](https://youseng.github.io/geomira/docs/custom.html) illustrates deleting a saved tool.
- [Ellipse, Hyperbola, Parabola and Focus](https://youseng.github.io/geomira/docs/circles.html#draw-a-conic-from-its-foci) have command and canvas examples. Both branches of a hyperbola are drawn. Search for `focus` or `foci` to recover the finite foci together in one action. The editor reuses the defining points.
- [Arc midpoint](https://youseng.github.io/geomira/docs/circles.html#bisect-the-right-arc) accepts a circular arc or a circle and its endpoints. A fourth point selects either arc, including either semicircle of a diameter. The new kernel, editor, browser and numeric export tests exercise these tools.
- [Malaysia contests](https://youseng.github.io/geomira/#examples/malaysia) adds 12 IMO team selection, 6 squad, 7 JOM and 6 APMO camp entries. The [source list](examples-source.md#malaysia-contests) records the dates and positions. The archive now has 710 problems. The [compass problem](https://youseng.github.io/geomira/#examples/msst-2025-p7) opens with the paper and the two given points alone.

### Not done

Arc midpoint is for circles only. The withdrawn 2022 TST P3, the unpublished 2026 squad selection, mock papers, combinatorial problems and spatial geometry are outside this selection.

### Known bugs

No outstanding failure in the new examples or tools. A diameter without an arc witness has two possible midpoints. The tool reports that ambiguity. Degenerate conics and square roots outside the selected exact field can be undefined.

### Uncertain

The first identified public team and squad papers are 2022 and 2023. The dated source table makes it possible to check coverage if earlier papers surface. The 2025–26 squad paper is filed under 2025.

### Changed frozen tests

- [ADR-0306](adr/0306-contest-and-discovery-controls.md) → `apps/web/e2e/{controls,discovery-interface,flows-keyboard,imo-examples,present-lessons-cross,present-lessons-mobile,present-review-draft,regional-shortlist,shortlist,workspace}.spec.ts`, `helpers.ts` and `apps/web/test/examples-keys.test.ts` follow the renamed archive button. `discovery-setting.ts` and `discovery-beta.spec.ts` use the new menu, check its description, absence from View, keyboard operation and focus return.
- `flows-design.spec.ts` adds width 1279 to the internal header checks. The two desktop references in its snapshots directory and the desktop workspace reference for `public-layout.spec.ts` show the changed toolbar and palette. Masks and pixel tolerances are unchanged.
- [ADR-0307](adr/0307-focal-conics-and-circular-midpoints.md) → `packages/kernel/test/{degenerate,radical,registry,tools.property}.test.ts`, `helpers/{conic-samples,l3-plans}.ts` and `packages/discovery/test/guarantees-hold.test.ts` cover the new signatures, undefined cases, exact and floating evaluation and construction guarantees.
- `packages/editor/test/{olympiad-search,tool-groups-task}.test.ts` retain the two-step recipe alongside the direct tool. `apps/web/test/{manual-examples,manual-snippets}.test.ts` exercise the new examples and the earlier chord of contact. `design.test.tsx` encodes punctuation in the expected HTML. The new browser test checks the decoded shortcut. `flows-keyboard.spec.ts` checks exact completion names because the two commands share the word “midpoint”.
- [ADR-0308](adr/0308-malaysia-contests.md) → `apps/web/test/{public-manual-catalogue,regional-archive,regional-labels}.test.ts` and `apps/web/e2e/shortlist.spec.ts` extend the existing checks to the new series. Earlier cohorts and all five label sizes remain covered.

### Acceptance command output

- `pnpm install --frozen-lockfile --offline && pnpm verify` on `1b6da047`. 984 files, 10,166 tests passed. Coverage 95.54% statements, 90.31% branches, 99.12% functions and 98.13% lines.
- [Validation on the final implementation](https://github.com/youseng/geomira/actions/runs/51977049177) at `a192c6a4` after the compact header and completion changes. All 10,166 tests passed with the same coverage. 1,907 public and 1,713 internal browser checks passed. The export check passed.
- Local browser exercises passed on 48 toolbar and construction cases, 38 Malaysian archive cases and both focused internal regressions. [The selector and layout decisions](adr/0306-contest-and-discovery-controls.md) record the keyboard and header cases.

### Requests

No new dependencies or decisions.

## Geometry, notation, Discovery, files, shared labels and placement notes (ADR-0298–0305) • ACCEPTED

### Done

- [ISL 2013 G2](https://youseng.github.io/geomira/#examples/isl-2013-g2) uses `near(T)` on both bisectors. In `apps/web/test/shortlist-2013-drag.test.ts`, A passes the two old switches. The test follows the labeled intersections, the lines through K and the original goal KA = KT.
- [ISL 2008 G3](https://youseng.github.io/geomira/#examples/isl-2008-g3) follows the moving arcs through A and B. A known excluded common endpoint can round back into the candidate list on a shallow arc. Reflecting that exact endpoint in the line of centers recovers the other root. `packages/kernel/test/condition-arc-endpoint.test.ts` and `apps/web/test/shortlist-2008-wide.test.ts` cover both orientations, near-flat angles and collapsed inputs. The live equations, cyclicity claim and tolerances are unchanged.
- `apps/web/test/contest-intersections.test.ts` checks ordering and branch changes beyond the two reproducers. The [audit notes](adr/0298-contest-branches.md) describe the scan of 181 targets in 102 examples and how to reproduce the remaining boundary cases. The intersection audit changed 26 archive files including ISL 2013 G2.
- `packages/lang/test/call-repair.test.ts` and `contest-notation.test.ts` cover `orthocenter(ABC)`, `∩`, `||`, `3OG` and two-angle equations. `packages/claims/test/angle-linear.test.ts` checks ordinary angles and degeneracies. `apps/web/e2e/notation-visible-claims.spec.ts` enters the incenter identity and a false variant in the public editor. `packages/editor/test/claim-tool-angle.test.ts` and `apps/web/e2e/flows-claimtool.spec.ts` check both numerical inputs and repeated vertices in the internal editor.
- `apps/web/test/shortlist-discovery-incidence.test.ts` shows [ISL 2022 G4](https://youseng.github.io/geomira/#examples/isl-2022-g4) once as `on(O, s_5)`, with `collinear(O, D, Z)` expandable as a consequence. A point on the opposite ray keeps the collinear result on its own.
- `apps/web/test/file-open-empty.test.ts` and `apps/web/e2e/document-files.spec.ts` open a validated file directly on an untouched page. They protect drafts, notes, history, recovery, ink, large-file warnings and the second open.
- [IGO 2023 Elementary P1](https://youseng.github.io/geomira/#examples/igo-2023-e1) matches the [printed diagram on page 6](https://matematickitalent.mk/uploads/books/-8CaoM3RmEWz9oe_vxWVoA.pdf#page=6). The short base is BC. The two squares carry A and D. The first saved view presents the six polygons alone. The next adds ABCD. This resolves the earlier uncertainty about the reconstruction. The statement is unchanged.
- The [placement note](../apps/web/public/manual/placement-note.png) names the points in **Statement** and **Write-up** and shows the group and shortcut from the tool palette. It covers all 35 placements in 31 problems, including IMO 2013 P3, 2018 P6, 2026 P2 and 19 Shortlist examples. It is separate from the statement, source download and handouts. `apps/web/test/placement-notes.test.ts` compares all previews against the Move commands and checks reopened files. `apps/web/e2e/placement-notes.spec.ts` also presses **+** and selects X in the actual tool.
- The [manual exercise](https://youseng.github.io/geomira/docs/claims.html#check-three-relations-on-one-triangle) checks all four short forms on one triangle. The [Discovery guide](discovery.md) lists the kinds that require input.
- [Shared point labels](adr/0305-shared-point-labels.md) join visible names in drawing order. At a fixed point there is still only one dot. The [three-view exercise](https://youseng.github.io/geomira/docs/inversion.html#read-shared-point-labels) swaps B and C twice. `packages/scene/test/layer-labels.test.ts` covers selection, offsets, caption conflicts and the existing coincidence band. `apps/web/test/present-layer-labels.test.ts` checks dragging, narrow boards and reveal privacy. `packages/export/test/shared-labels.test.ts` and `apps/web/e2e/layer-labels.spec.ts` check the printed names.

### Not done

Existing saved copies keep the constructions the author saved. Open a fresh copy from Examples to use the new intersection choices. The two-angle notation accepts two ordinary angles in total and up to two terms on each side. Discovery does not try to invent arbitrary factors or offsets.

### Known bugs

No remaining instance of the six reports was found within the tested hypotheses. A large drag can still collapse a carrier or take a point off the required arc or segment. In IGO 2024 Intermediate P3 move D to A to collapse AD. In Iran TST 2016 P7 a right angle leaves the stated acute case. These boundaries remain visible.

### Uncertain

Sampling cannot cover every drag path. The stress runs include positions beyond the stated hypotheses. They check numerical behavior, while the original statements still determine admissibility.

### Changed frozen tests

- [ADR-0296](adr/0296-contest-placements.md) → `apps/web/test/contest-placement.test.ts` exercises the original IMO comment format with both the original and renamed title. All checks of current saved placements remain.

- [ADR-0301](adr/0301-angle-equations.md) → `packages/claims/test/kinds.test.ts` and `packages/lang/test/notation.test.ts` include the new kind. `packages/discovery/test/find.test.ts` and `scan-rounds.test.ts` check its exact position in the list of skipped kinds. The previous 12 omissions remain, as do the searched kinds and budgets. `packages/editor/test/claim-tool-kinds.test.ts` requires exactly two numeric inputs here and retains the single-input limit for all prior kinds. `apps/web/test/manual-snippets.test.ts` supplies the triangle for the new worked example. `apps/web/e2e/flows-claimtool.spec.ts` adds one case.
- [ADR-0302](adr/0302-position-consequences.md) → `packages/discovery/test/join-order.test.ts` adds an ordering check. No prior assertion changed.
- [ADR-0303](adr/0303-opening-empty.md) → `apps/web/e2e/document-files.spec.ts`, `handout.spec.ts`, `lecture-ink.spec.ts`, `move-such-that.spec.ts`, `present-disclosure.spec.ts`, `present-privacy-mobile.spec.ts`, `present-privacy.spec.ts`, `public-release.spec.ts`, `share-recipient.ts` and `helpers.ts` now check the initial open directly after startup. A hosted recipient from an offline sender starts blank. A tab that recovered the sender's work and later replacements still require confirmation. The 2 MiB boundary fixture has an identifying title and keeps its exact byte count.
- [ADR-0304](adr/0304-igo-mosaic.md) → `apps/web/test/regional-igo-2023-e1.test.ts` relabels every check according to the published diagram, locates all four vertices and checks the hidden and revealed outline.
- [ADR-0305](adr/0305-shared-point-labels.md) → `packages/export/test/__snapshots__/{fixture-display,reflection-layer}` now record joined names in each of `figure.svg`, `snippet.tikz.tex`, `standalone.tex`, `standalone.asy` and `aops.asy`. The two formerly separate labels at H and at its reflection each have a single placement. The ten references keep the original geometry and comparison thresholds. `packages/scene/test/opacity.test.ts` found the old lookup by the single caption B with both layers visible. Check B/B′ by source id with both layers, then hide the reflection and require the original B. Both labels must still have exactly 0.25 opacity.

### Acceptance command output

- Local `pnpm install --frozen-lockfile --offline` and `pnpm verify` passed on `d4860e5a`. All 971 files passed with 9,954 tests. Coverage was 95.50% statements, 90.26% branches, 99.12% functions and 98.09% lines.
- [Branch validation](https://github.com/youseng/geomira/actions/runs/51961340739) on the same revision passed verify, exports, 1,885 public browser checks, 1,691 internal checks and release packaging. [GUI review images](https://github.com/youseng/geomira/actions/runs/51961340684) passed too.

- Local Chromium, public build. All 35 recorded placements in 31 examples reopened out of position, displayed the warning and restored with a single click, Undo and Redo. The same checks passed after actual canvas drags of 15 inputs across the 13 original examples with claims. No affected goal flashed False.
- Independent drag trials after serializing and reopening both Shortlist files. Of 20,000 small and wide trials, 20,000 returned True and followed the expected sides. Of these, 11,824 also passed additional position checks. The rest are stress trials only. On a 2,480-position grid in ISL 2013 G2, false verdicts fell from 279 to zero.
- Chromium, public Discovery. Both the completed and time-limited lists displayed one card for membership in DZ. Expanding it showed one collinearity consequence. Both had 200/200 checks.
- Read [the example](../examples/manual/swapped.geo) after a portable round trip. All 1,920 steps in 640 randomized triangles had the expected labels. For each even width from 216 to 1,280 at four heights, all three views kept the estimated boxes on screen and disjoint (6,396 layouts). The exercise checks the default fitted framing. A hand-set offset can still place a label outside the canvas.
- Loaded archived files from before the archive expansion. All 25 recorded placements in 21 originals show the correct notice on reopening, including the older comment format and the renamed IMO 2026 P2.

### Requests

No new dependencies or decisions.

## Geomira documentation (ADR-0294, ADR-0297) • ACCEPTED

### Done

- [Documentation](https://youseng.github.io/geomira/docs/) links from the editor, Help, About and the [nine illustrated walkthroughs](https://youseng.github.io/geomira/guide.html). The 33 pages include one Basics page, a GeoGebra migration path, whole-layer inversion, every public palette group, commands and files, plus worked construction, investigation, teaching and publishing workflows.
- `apps/web/test/public-manual-catalogue.test.ts` checks public coverage and destinations. The index covers 77 tools, 10 recipes, 96 registered functions, 200 live triangle centers and 679 contest previews. In X(30), the line through A and the ideal center has the direction of the Euler line.
- `apps/web/test/manual-examples.test.ts`, `manual-snippets.test.ts` and `guide-examples.test.ts` exercise the files, public share path, worked geometry and every fenced construction in the authored pages. The Nagel example includes a [one-page handout](../apps/web/public/manual/nagel.pdf).
- `apps/web/e2e/manual-about-page.spec.ts`, `guide-about-page.spec.ts`, `guide-pwa.spec.ts` and `apps/web/test/manual-routing.test.ts` cover navigation from drafts, search, previews, images, phone and desktop layouts, reading without scripts, and the installed app offline.

### Not done

Publication and the live Pages check follow the merge.

### Known bugs

An installed older build can open the editor at a new documentation address until the update is activated. In an existing Firefox installation the update banner appeared, and **Reload to update** loaded the requested article at the same address. The offline chapter and README cover this upgrade.

### Uncertain

A screenshot records a particular viewport and theme. Compare against the controls in the article when reproducing a step on a different display. The single HTML file opens the hosted documentation. The installed app caches it.

### Changed frozen tests

[ADR-0297](adr/0297-documentation-site.md) → `packages/editor/test/exports.test.ts` includes the three read-only catalogues exposed through `./tool-search` in its exact export set. All former names and checks remain.

### Acceptance command output

- [Combined verification](https://github.com/youseng/geomira/actions/runs/51939096047) at `94189a79`, `pnpm verify`. Test Files 957 passed (957), Tests 9867 passed (9867), Duration 1141.59s. Coverage 98.07% lines, 90.17% branches. No dependency violations (1643 modules, 10093 dependencies). The export checks passed.
- Vitest, the five guide and manual suites plus the editor public interface. 51/51 passed.
- The Pages project passed 3/3 checks against the local production build. `apps/web/e2e/documentation-pages-smoke.spec.ts` follows a documentation search to the IGO 2025 tilework statement and starts the reflection lesson. The deployment workflow runs the same check against the live site.
- Chromium, built public site. 27/27 targeted desktop, phone, About, guide, manual and PWA cases. A separate width sweep exercised all 33 pages at 19 widths from 320 to 1920 px.
- Firefox and WebKitGTK on Linux. Both read every chapter at 1320 and 347 px, jumped to X(30), X(8), ISL 2008 G3, a function and a palette tool, enlarged a screen capture and opened the Nagel line and Euler direction in separate editor tabs.

### Requests

No new packages or services.

## Live contest goals (ADR-0295, ADR-0296) • ACCEPTED

### Done

- [ISL 2008 G3](adr/0295-shortlist-vertex-order.md) uses the existing three-point arcs for the searches for D and C. All 1,000 sets of five drags (seed 200803, independent offsets from −0.6 to 0.6 for P, Q, A, B and E) retained the angle equalities before and after. Before the change, 437 had a wrong side and failed the goal. These were exactly the same 437 cases. After the change none failed. The claim and tolerances are unchanged. Commit `f7f42b13` reproduced the two failures in `apps/web/test/shortlist-2008-drag.test.ts` before `3eaa3308` corrected the carriers.
- [Move premises](adr/0296-contest-placements.md) have a persistent warning, a list of affected conditions and a one-click, undoable restoration. Commit `d0c53f0e` first reproduced the false report on moving Q in ISL 2007 G3. The check covers 35 placement commands in 31 examples. This includes the 13 original examples with claims, five more with claims and 13 without. Tests in `apps/web/test/contest-placement.test.ts` include every target, editing other objects, changed ids, exact rational positions, multiple placements, undo, redo, cancellations, locked inputs and portable files.
- `apps/web/e2e/contest-move-conditions.spec.ts` checks the message before pointer release, an independent worker fallback, two placements together and one without a goal on a 320-pixel phone. An initial local test counted all options including filters, then targeted the matching results. A mobile review found that a floating card could cover part of the figure or zoom controls with a panel open. It now docks above the panel tabs.

### Not done

No open implementation tasks. CI exercised direct file URLs, which are restricted in the local Chromium environment.

### Known bugs

Previously downloaded copies of G3 retain their original construction. Open a fresh copy to use the corrected arcs. Snap back checks the recorded numerical premises. Other hypotheses, including vertex order in an arbitrary construction, remain the reader’s responsibility.

### Uncertain

A copy from which the identifying comments have been removed is an ordinary drawing. After reopening a changed file without edit history the original example can supply the affected input positions.

### Changed frozen tests

[ADR-0296](adr/0296-contest-placements.md) → `packages/editor/test/exports.test.ts` adds `checkMove` to the exact list for `./move-such-that`. Existing names and checks remain.

### Acceptance command output

The G3 regression and original 2008 checks, then all placement checks locally.

```text
 Test Files  2 passed (2)
      Tests  8 passed (8)
   Duration  8.89s
 Test Files  1 passed (1)
      Tests  42 passed (42)
   Duration  10.14s
```

The local Chromium checks included 48 cases on the public build before docking the card. After docking it, the internal tests exercised both panels and the warning. The final public selection included Move, Objects and live verdicts on desktop and phone.

```text
pnpm --filter @geomira/web build:claims
✓ built in 51.56s
✓ built in 36.54s
  8 passed (59.4s)
pnpm build
✓ built in 37.57s
✓ built in 29.11s
  18 passed (2.1m)
```

[Integrated run for c8a3ac45](https://github.com/youseng/geomira/actions/runs/51934022349) passed all 9,818 tests in 952 files, 1,811 public browser cases and 1,628 internal cases, including the single-file edition. Exports and the validated release candidate passed. The timing and numerical gates were unchanged. The local fallback Discovery timing test showed intermittent overruns, then passed in two consecutive isolated runs. Both integrated runs (archive and live goals) passed that check.

### Requests

No dependency changes.

## Contest archive (ADR-0290, ADR-0291, ADR-0293) • ACCEPTED

### Done

- The 87 earlier main-paper problems and the 17 previous positions give 104 IMO problems from 1959 through 2026. Write-up uses the published questions. See `apps/web/test/historical-index.test.ts`, `imo-examples.test.ts` and the nine `regional-imo-*.test.ts` suites.
- The 222 regional positions comprise IGO (40 Elementary, 51 Intermediate, 57 Advanced), APMO (15), RMM (13), EGMO (22), Balkan MO (12) and Junior Balkan MO (12). Shared papers are searchable by the names used for their levels. See `apps/web/test/regional-index.test.ts`, the per-contest coordinate checks, `regional-igo-tilework.test.ts` for the 31 polygons of the 2025 Isfahan pattern and `regional-igo-2023-e1.test.ts` for the earlier mosaic.
- The 201 national positions comprise USAMO including 2020 USOMO (15), USA TST (17), USA TSTST (27), China TST (52), CMO (17), Vietnam TST (23) and Iran TST (50). See `apps/web/test/national-{index,details}.test.ts` and the per-session checks. The team year, printed number and position in the archive can differ. In particular the 42nd CMO, labelled 2027, took place in November 2026.
- The 510 additions are ordinary editable files. `apps/web/test/regional-archive.test.ts` checks the statement and formula rendering, reference, portable round trip, drawing and any claims. It also repeats recorded Move commands from nearby starting positions. The coordinate checks in `regional-*.test.ts` exercise the givens independently.
- `apps/web/test/regional-labels.test.ts` checks all 527 drawings in this run after reopening. It checks letter boxes, points and boundaries at two desktop sizes, two phone sizes and a full fit at 800 × 450. This catches the crowded I and Q in JBMO 2026 P4 and the touching circles in EGMO 2023 P6. Of 202 files adjusted in this pass, 199 only change label offsets, including five matching shortlist diagrams. IGO 2022 Advanced P5 is rotated, RMM 2020 P1 uses the same proportions at a different angle and USA TSTST 2016 P6 uses another starting triangle. The statements and dependencies are unchanged.
- The chooser contains 679 contest entries including the previous 152 on the IMO Shortlist. With the other examples and lessons this gives 694 results. See `apps/web/e2e/{regional-shortlist,regional-present,national-shortlist,national-pwa}.spec.ts` for opening a link, waiting through a presentation, searching, reading a statement, checking the trusted source and going offline. The [source register](examples-source.md) also links to the editable files.

### Not done

The selection is restricted to plane Euclidean geometry. No IMO took place in 1980. No main-paper problem from 1971 or 1972 or USAMO 2022 met this selection. The USA lists have no separate winter 2022 TST.

### Known bugs

A drawing records a starting position. An arbitrary drag can reverse the order of intersections or invalidate a numerical condition. The placement notes give the relevant Move commands. In RMM 2016 P5 the initial position illustrates equality. Move X to try part (a). Construction questions supply the givens for the student. For a variable number of vertices or a family of shapes the note identifies the representative shown.

### Uncertain

The [source register](examples-source.md) records transcriptions, translations and repairs to printing errors. The artwork for IGO 2023 Elementary P1 could not be checked against an original scan. The six polygons and the intervening quadrilateral follow the published solution and a second account. Its orientation and colours may differ. For Iran TST 2026 the English wording comes from archived transcriptions. Chinese and Vietnamese originals have English translations where indicated.

### Changed frozen tests

- [ADR-0290](adr/0290-regional-contests.md), [ADR-0291](adr/0291-imo-history.md) and [ADR-0293](adr/0293-national-geometry.md) → `apps/web/e2e/shortlist.spec.ts` checks all 178 originals, six lessons and the three new counts separately. The initial shortlist still has 152 items.
- [ADR-0291](adr/0291-imo-history.md) → `apps/web/e2e/imo-examples.spec.ts` counts the previous 17 separately from the earlier 87. `apps/web/test/imo-examples.test.ts` checks the printed wording, including “Prove that” where the previous wording began “Show that”.

### Acceptance command output

Before the last pass on labels, the combined selection at `40440b8c` gave the following local results. The browser selection included desktop, phone and installed-app tests of the archive.

```text
 Test Files  63 passed (63)
      Tests  1724 passed (1724)
   Duration  119.30s
pnpm build
✓ built in 39.61s
✓ built in 40.41s
  48 passed (6.3m)
```

Before changing the label offsets, the test added in `d10644e0` identified at least one ambiguous or overlapping letter in 85 of 527 entries. The other 442 passed. The new check and all previous coordinate checks passed after the layout changes. TypeScript and lint passed for the new test.

```text
pnpm exec vitest run apps/web/test/{regional-*,historical-index,imo-examples,national-index,national-details,shortlist-coverage}.test.ts --maxWorkers=1
 Test Files  66 passed (66)
      Tests  2287 passed (2287)
   Duration  123.19s
```

The [combined archive and presentation run](https://github.com/youseng/geomira/actions/runs/51925906718)
at `90c2db33` passed verification, both full browser suites, exports and candidate assembly.
[GUI review](https://github.com/youseng/geomira/actions/runs/51925906757) passed.

```text
✔ no dependency violations found (1634 modules, 10059 dependencies cruised)
 Test Files  950 passed (950)
      Tests  9774 passed (9774)
   Duration  1011.45s
pnpm build                         13.12s + 9.01s
pnpm e2e                           1790 passed (40.6m)
pnpm --filter @geomira/web build:claims   14.60s + 10.36s
pnpm --filter @geomira/web e2e:claims     1607 passed (40.6m)
```

### Requests

No dependency changes.

## Present (ADR-0282–0289) • ACCEPTED

Base: `9a75f34`. The maintainer accepted the three Commands stages before this work started.

### Done

- Lane 0. The incidence law retains every random call and adds a carrier for both exact fields and floats. Reproduction and sampling comparison in [ADR-0289](adr/0289-incidence-sampling.md) → `packages/kernel/test/fuzz-incidence.test.ts` and `packages/kernel/test/laws/l13-incidence.test.ts`.
- Lane A. Optional version 1 view fields, validation, one-edit changes and live typing → `packages/lang/test/laws/present.test.ts` and `packages/editor/test/present-views.test.ts`. Disposable presentation state, S1–S4 and navigation through identical views → `packages/editor/test/present-{session,selection}.test.ts` and `apps/web/test/present-store.test.ts`.
- Lane B. Present on an isolated board, hold drafts and incoming files, apply the board's own scale and colours, maintain common camera and labels between reveals, and blank before returning to the editor → `apps/web/test/present-{entry,camera,gestures,keymap,motion}.test.ts` and `apps/web/e2e/present-board*.spec.ts`.
- Lane C. Author questions, notes, framing and the order of views in Layers. A selection can first appear in a chosen view. Preview warnings include missing layers and motion on hidden curves → `packages/editor/test/{view-authoring,view-previews}.test.ts` and `apps/web/e2e/present-views{,-cross,-mobile}.spec.ts`.
- Lane D. `withoutNotes` removes notes from public copies and exports. The shared file requires fresh consent. Debug reports filter earlier edits too. Author files, drafts and backups retain notes and warn authors → `packages/{kernel,editor}/test/present-privacy.test.ts` and `apps/web/e2e/present-privacy{,-cross,-mobile}.spec.ts`.
- Lane D. Resume the selected revision only on a whole parse. Partial recovery names omitted views, offers the raw text and edits a new copy. Checked 200 distinct saved heads, a matching unrelated drawing, BOM and CRLF, then reloaded and downloaded both originals → `apps/web/test/present-recovery.test.ts` and `apps/web/e2e/present-privacy.spec.ts`.
- Lane E. Pen, Laser, Focus and Ghost → `apps/web/test/present-{tools,contacts}.test.ts` and `apps/web/e2e/present-tools*.spec.ts`. The checks include a darkened crossing, a fast swipe followed by a tap, and enabling reduced motion during a fade.
- Lane F. Confirm the second window before showing a private note. Hold the audience frame through movement, blanking and reconnection. Hide private controls and discard stale contacts on a lost window → `apps/web/test/present-projector.test.ts` and `apps/web/e2e/present-projector*.spec.ts`.
- Lane G. The six editable lessons have 30 views, 15 distinct questions and 30 private notes. Direct presentation preserves unsaved edits, selection and undo. Handouts join adjacent matching drawings, retain their framing and questions and omit notes → `apps/web/test/present-{lessons,handout,example-browser}.test.ts`, `apps/web/e2e/present-{lessons-cross,lessons-mobile,handout,print}.spec.ts`. Rational tests check sample positions and moves, including obtuse angles at B and C in the first lesson.
- Integration. An infinite line no longer runs through the letters of a question. Transparent space outside the text still shows the drawing → `apps/web/e2e/present-reading.spec.ts`. The screenshot tests cover the board and private screen in `apps/web/e2e/present-visual*.spec.ts`.

### Independent review

A fresh reviewer committed a failing regression for each finding before its correction. The browser cases are in `apps/web/e2e/present-review-*.spec.ts`. The matching cases run in `packages/editor/test/present-review-entry.test.ts`.

| Case and first failing commit | Steps and observed result                                                                                                                                        | Change                                                                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| R1 · `7f84fd66`               | Use a two-line question with a fraction at 1280 × 720. It shrank to 1.85 px.                                                                                     | Count inline rows. The short question stays at 32 px.                                                                                  |
| R2 · `fe71720b`               | Type the answer over a question. Press Present after 420 ms, release after 570 ms. The timer applied the answer.                                                 | Hold the timer from the initial press, including View on phones and the lesson chooser. Cancelling outside the button resumes editing. |
| R3 · `73d795c1`               | Give the answer box two layers, main and a higher transparent mask. Show both, then hide the mask. Both boards exposed the answer to screen readers on step one. | Omit transparent primitives after picking the drawing layer. Check the handout HTML too.                                               |
| R4 · `54123037`               | Leave a clue visible. Omit its layer in a later solution view. An inferred partial match opened that solution ahead of an exact match or the first question.     | Match every layer for previews and the starting step. Keep explicit choices and old view shortcuts.                                    |
| R5 · `6da6915f`               | Freeze the projector, read ahead, then use the browser's Print on the laptop. Its PDF included the private note.                                                 | Suppress the private screen and the editor's source and view fields in print. Return them on screen.                                   |
| R6 · `1b547632`               | Show the six-view reflection lesson on two 1280 × 720 screens. Choose Fit. Both A and H′ left the projected sheet.                                               | Keep the world's fitted bounds and lay them out separately for each screen.                                                            |
| R7 · `2478c310`               | Zoom a 1280 × 720 browser to 200%. The controls covered H′. At 150% board text the question also covered A.                                                      | Include the controls and a label in the interactive fit.                                                                               |
| R8 · `cc5e49ab`               | Add a transparent helper at x = 10000 and a point at x = 8 revealed later. A segment from 0 to 4 shrank to less than a pixel.                                    | Reserve space for a masked object only if it appears in an eligible view.                                                              |
| R9 · `30455053`               | Use a 1024 × 768 laptop and 1280 × 720 projector. Zoom out one wheel tick at the centre. The projector zoomed in and lost A.                                     | Share a world centre and zoom ratio relative to each screen's own framing.                                                             |

In an additional integration run, drag a view by its thumbnail on a phone and immediately tap it. Chromium delivered the second touch without a click in two of six repetitions. Cancelling native movement on the grip preserved six of six clicks. Ordinary taps and scrolling by the title stay available. All 15 repeated browser cases for the grip, phone entry and zoom passed.

### Not done

Physical projector and classroom checks were deferred by agreement.

### Known bugs

The round-two public run caught a missed Reset tap after a swipe. Lane E prevents the native fling on the board.
In round three Firefox left a frozen projector connected on reload. The projector now checks that
the blank window has a history entry before mounting. The fourth GUI review caught WebKit losing
access to an already reloadable window during a second navigation. It now keeps that window. In Chromium a change of renderer invalidated the offline test's connectivity
check. The test now starts on an empty page supplied locally at the target origin, disconnects and
checks offline status before loading the single file, after loading it and again after saving.
The app still makes just one request for the locally supplied HTML. The local-file projector passed in round five. The internal header now keeps
the full classroom title at the tested widths locally and in CI. The two updated desktop
references passed in the complete internal suite.

### Uncertain

Physical projector use and a lesson with students are outside this environment. The maintainer agreed to use a virtual rehearsal for this run.

### Changed frozen tests

- [ADR-0289](adr/0289-incidence-sampling.md) → additions only in `packages/kernel/test/helpers/fuzz.ts` and `packages/kernel/test/laws/l13-incidence.test.ts`.
- [ADR-0282](adr/0282-present-views-session.md) → additions only in `packages/editor/test/exports.test.ts` for Present and explicit row selection.
- [ADR-0283](adr/0283-presentation-board.md) → added the same median budget to a 150-object presentation in `apps/web/e2e/drag-frame.spec.ts` and CI image attachments to `flows-design.spec.ts` and `design-mobile.spec.ts`. The former also checks the internal header height, title width and Test button contrast in both themes. Replaced the desktop `main-desktop`, `claims-desktop` and `public-workspace` screenshots to include Present. Existing phone references and tolerances are unchanged.
- [ADR-0284](adr/0284-view-authoring.md) → added `selectedPreview` and authoring helpers to the exact editor export list. The anchored save assertion in `apps/web/e2e/flows-views.spec.ts` also checks the measured canvas frame.
- [ADR-0285](adr/0285-private-notes-and-recovery.md) → added `withoutNotes` to the existing exact `./views` list in `packages/kernel/test/exports.test.ts`. Every previous name remains required.
- [ADR-0288](adr/0288-lessons-and-handouts.md) → `apps/web/e2e/shortlist.spec.ts` requires the 178 earlier entries and the six new lessons separately.

### Acceptance command output

Unmodified main, Node 24.22.3, pnpm 10.28.0, frozen lockfile. `pnpm verify`:

```
Test Files  860 passed (860)
     Tests  7436 passed (7436)
Branches     : 90.12% ( 28019/31089 )
Lines        : 98.07% ( 27653/28197 )
```

The separate mutation configuration reproduced `expected 74 to be greater than 75`. Lane 0, `pnpm exec vitest run --config vitest.kernel.config.ts --maxWorkers=2`:

```
L13 incidence ModPField: 234 incident and 414 apart pairs preserved
Test Files  138 passed (138)
     Tests  2008 passed (2008)
```

The ordinary L13 and generator tests passed (5 tests, 988 incident and 1727 apart pairs over ModPField). Lane A, `pnpm exec vitest run packages/editor/test/present-*.test.ts apps/web/test/present-store.test.ts packages/lang/test/laws/present.test.ts packages/editor/test/views-ui.test.ts`:

```
Test Files  6 passed (6)
     Tests  44 passed (44)
```

An additional case that enters from a manually panned canvas reproduced a wrong starting view. After the correction, all 26 selection, views and session checks passed.

A second cancelled drag now preserves the earlier comparison. The 12 session checks passed. The initial push found a circular import through the editor log. After narrowing the guard, the integrated dependency check passed (1,615 modules, 9,960 dependencies).

Lane B (`903ef10b`). Targeted Vitest runs passed 90/90 and 19/19 with three overlapping checks. Hosted Chromium passed 21/21, then 6/6 on the last focused run. Both portable cases passed on the single-file build served over localhost. A 640 × 360 CSS viewport at double density exercised the layout equivalent of 200% zoom. A later review reproduced and checked the controls at 200% (R7).

Lane C (`43e7fb52`). The targeted run passed 51 tests in nine files. Integrated Chromium passed 26 existing layout checks, seven single-file authoring checks over localhost and three more cases covering the documented example, the active question and private markers across pixels, DOM and accessibility.

Lane D (`e50d9387`), targeted Vitest and public desktop and phone flows in Chromium 156.0.8078.79. The single-file HTML was also served on a local origin with the browser offline. Host policy blocked direct file navigation here.

```
Test Files  26 passed (26)
     Tests  184 passed (184)
24 passed (5.0m)
1 passed (21.6s)
```

Lane D `pnpm build` completed both builds with the large chunk warning. The packaged HTML equalled the single-file build byte for byte. The printed handout contained `PUBLICPOINT` and `PUBLICWRITING` and neither private marker.

The separate [round-two CI](https://github.com/youseng/geomira/actions/runs/51891016077) passed verification and export compilation. Before reference images the public report recorded 1,636 passes, 2 skips and six failures, including four missing images and the two issues above. The internal report recorded 1,455 passes, five cases that did not run and the same two functional failures.

Targeted lane runs, Chromium 156.0.8078.79 on Linux, one worker. The single-file column used the release HTML through localhost, as managed Chromium blocked disk navigation here.

```text
        Vitest             Hosted                  Served single file
E       43/43              public 30/30              9/9
                           internal 9/9             9/9
F       36/36              desktop, phone, PWA 24/24  6/6
G       445/445            public 14/14              5/5
```

The updated radical axis tests passed 10/10. Across 1280×720 light and 320×664 dark, 76 drag and Reset trials passed. Each layout's six printed handouts yielded 21 diagrams, all 15 questions and zero private notes in `pdftotext`. The two TikZ variants compiled with `pdflatex` for each of the six lessons. Local Asymptote compilation was unavailable.

The installed standalone Chromium app relaunched offline with a controlling service worker. Full screen, Freeze, End, Unfreeze and disconnect worked. The popup had zero scripts and no opener. Integrated build `65e1481e` passed two virtual-display rehearsals using hosted and single-file bytes. Separate laptop and projector windows used 1280×720 at 1× and 1920×1080 at 2×. The captured projector raster was 3840×2160. It remained byte-identical through dragging, drawing and reading ahead, after blank and resume, and again after reconnecting to a held view. The audience observer recorded placement instructions, public questions and blank text only. The editor contents survived exit.

After independent review, 77 targeted tests passed in 18 files. The public build completed in 19.57s and the single file in 14.82s. The hosted board, projector, review, pending-draft and mobile Views cases passed 52/52 in 2.1m.

The integrated code at `ba87b533` passed local `pnpm verify` and [CI verification](https://github.com/youseng/geomira/actions/runs/51900078310/job/160461263713). Both runs reported the same counts. CI export compilation passed.

```text
✔ no dependency violations found (1630 modules, 10047 dependencies cruised)
 Test Files  885 passed (885)
      Tests  7552 passed (7552)
```

Local coverage and build output after review:

```text
Branches     : 90.17% ( 28429/31526 )
Lines        : 98.07% ( 27959/28508 )
```

At `1440640e`, `pnpm build` for the Pages path completed in 21.37s and 18.56s, including the large chunk warning. Both virtual-display runs passed again, with 15 observations each, on the hosted build and single file served over localhost.

[CI GUI review](https://github.com/youseng/geomira/actions/runs/51900078315), `ba87b533`, artifact `17893376403`. Reviewed all five new images, both internal desktop differences and the existing public header. Each reference is byte-identical to its native CI attachment. The internal header wraps the claim field below the controls at 1280 px. WebKit focus diagnostics passed on both hosted and file URLs in each build.

The internal build at `c4fd95a1` completed in 27.17s and 16.36s. The virtual coach and
audience checks passed for both the hosted internal build and the internal single file served
locally, including Freeze, Blank, a disconnect, reconnect and Exit. These were virtual displays.

The round-three public [browser report](https://github.com/youseng/geomira/actions/runs/51900078310/job/160461263759)
recorded 1,715 passes, two cases that did not run and eight failures. Five required new visual
references. The other three were the two Firefox reloads and the Chromium offline check above.
After the fixes, all five projector unit tests and seven targeted Chromium cases passed. They
included cancellation during setup and reload before and after confirmation. Both 15-step virtual
rehearsals passed again with the revised public build (38.84s and 28.39s).

The original shared job ran from 05:00 to 06:30 UTC on 26 December. The internal suite started
at 05:54. The job reached its 90-minute limit with 1,082 internal passes and the same two Firefox
reload failures. The remaining 458 of its 1,542 cases have no result from that run.

The two browser suites now run as separate required jobs ([ADR-0292](adr/0292-parallel-browser-validation.md)).
The workflow passed SchemaStore's GitHub workflow schema and a comparison against `ba87b533`
of the build and test steps, read permissions, byte checks and packaging dependencies.

[Round-four GUI review](https://github.com/youseng/geomira/actions/runs/51909593107) passed all ten screen
comparisons and the four WebKit focus checks. Four WebKit projector tests failed. After reproducing
the failure on WebKitGTK 2.52.6, I checked the fix on that engine and Firefox ESR 153.5.1. On both the
hosted build and a real offline file, refreshing before confirmation or during Freeze ended the session
without revealing the notes. The blank audience page had one history entry and no opener. Seven
projector unit tests and all 14 targeted Chromium privacy and projector cases passed. The public builds
took 71s and 50.77s. The large chunk warning remains.

A local verification of `1d60b86e` during parallel archive work passed 7,550 of 7,553 tests. Three
exceeded the existing time budgets for the Euler line in the worker host, the canvas laws and the
nine-point circle derivation. The rerun on `a1778b41` passed 7,553 of 7,555. The nine-point discovery
test took 133s against 120s and twice the median Lehmer time was 326.64ms against Euclid's 312.50ms.
The next run uses one test worker without changing any budget.

[Round four](https://github.com/youseng/geomira/actions/runs/51909593152) passed verification and
export checks. The public and internal browser suites found eight WebKit and four file-Chromium
failures each in the projector flows. The internal build also failed eight export and three canvas
comparisons. These are the run summaries in that order.

```
Test Files  885 passed (885)
     Tests  7553 passed (7553)
pnpm build                         9.32s + 7.13s
pnpm e2e                           12 failed, 2 did not run, 1717 passed (34.1m)
pnpm --filter @geomira/web build:claims   9.44s + 6.89s
pnpm --filter @geomira/web e2e:claims     23 failed, 5 did not run, 1520 passed (26.9m)
```

A local file keeps the inherited blank window. Replacing its history state in place lets Firefox
reload it without separating the Chromium window from the editor. The regression test failed
before the fix, then all eight unit cases passed. The public builds took 61s and 45.06s. Hosted
Chromium passed all five projector cases in 56s. On the local file, both Firefox ESR and WebKitGTK
passed reload before confirmation and during Freeze. This host blocks file URLs in Chromium.

The extra header row in the internal build shortened the canvas by 29 pixels at 1280 px. Three
new cases caught the height and the poor contrast of the Test button in both themes. Compact
spacing restored the 60 px header and the full height of the drawing. All 14 targeted internal
cases passed in 2.0m, including the same 11 exported and rendered image comparisons.

[Round five](https://github.com/youseng/geomira/actions/runs/51916405801) passed verification,
exports and the entire public browser suite, including the projector on real local files.
Both internal screenshots changed. The internal canvas and exports now fit, but opening
Nine-point circle at 1280 × 720 truncated the title by 18 px. The same check failed locally
by 2 px. Testing adjacent widths exposed a second loss of space at 1381 px.

```text
✔ no dependency violations found (1630 modules, 10047 dependencies cruised)
 Test Files  886 passed (886)
      Tests  7556 passed (7556)
   Duration  827.38s
pnpm build                         10.26s + 7.45s
pnpm e2e                           1731 passed (33.9m)
pnpm --filter @geomira/web build:claims   11.45s + 8.65s
pnpm --filter @geomira/web e2e:claims     3 failed, 5 did not run, 1541 passed (33.0m)
```

[GUI review](https://github.com/youseng/geomira/actions/runs/51916405711) passed all seven
public screenshots, the internal phone screenshot, four WebKit focus cases and 13 projector
and recovery checks. Neither truncated desktop screenshot was adopted. Keep room for the
title by limiting the initial width of the internal claim field and check the title across
the changes in toolbar spacing. The new internal build and 15 local Chromium checks
of authoring, both themes and the scene passed.

```text
pnpm --filter @geomira/web exec vite build --mode claim-engine
✓ built in 33.51s
Running 15 tests using 1 worker
  15 passed (1.9m)
```

Local `pnpm verify` on `5f6e2cad` ran with one test worker. It met the original time limits.

```text
✔ no dependency violations found (1630 modules, 10047 dependencies cruised)
 Test Files  886 passed (886)
      Tests  7556 passed (7556)
   Duration  3032.52s
Branches     : 90.17% ( 28429/31526 )
Lines        : 98.07% ( 27959/28508 )
```

[Round six](https://github.com/youseng/geomira/actions/runs/51920786774) at `a20b58ad`
passed verification, exports and the public browser suite. The title now fits at the ten widths in the internal test.
The two internal workspace and Claims screenshots differed from the earlier references.
The five internal timing checks depend on the desktop suite and did not run.

```text
 Test Files  886 passed (886)
      Tests  7556 passed (7556)
   Duration  809.40s
pnpm build                         14.59s + 10.80s
pnpm e2e                           1731 passed (45.7m)
pnpm --filter @geomira/web build:claims   9.96s + 7.70s
pnpm --filter @geomira/web e2e:claims     2 failed, 5 did not run, 1542 passed (27.2m)
```

The [visual review](https://github.com/youseng/geomira/actions/runs/51920786837) passed
all seven public references, the internal phone, four WebKit focus cases and the 13 projector
and recovery cases. In artifact `17901099003` the native desktop images changed only in the header
between rounds five and six. The full title was visible in each. Compared with Playwright's
actual captures, the workspace was identical and 27 pixels of Claims differed by one channel
level. Commit `429d04e9` uses the two native captures directly with the existing seed mask and
comparison limit.

[Round seven](https://github.com/youseng/geomira/actions/runs/51925850302) at `694ae9b8` passed
verification, exports and the public browser suite. Both updated internal screenshots matched.
The internal run measured a maximum main-thread task of 17.844 ms against the 16 ms limit
in `long-task.spec.ts:122`. The combined archive run above includes this revision and passed
all five timing checks under the same limits.

```text
 Test Files  886 passed (886)
      Tests  7556 passed (7556)
   Duration  634.91s
pnpm build                         11.81s + 8.43s
pnpm e2e                           1731 passed (38.0m)
pnpm --filter @geomira/web build:claims   13.86s + 10.48s
pnpm --filter @geomira/web e2e:claims     1 failed, 4 did not run, 1544 passed (40.1m)
```

Local `pnpm verify` at `429d04e9`, before the status report in `694ae9b8`.

```text
✔ no dependency violations found (1630 modules, 10047 dependencies cruised)
 Test Files  886 passed (886)
      Tests  7556 passed (7556)
   Duration  3195.38s
Branches     : 90.17% ( 28430/31526 )
Lines        : 98.07% ( 27959/28508 )
```

### Requests

No dependency changes.

## Commands, stage 3: otherwise, repeat, files and examples (ADR-0281) • ACCEPTED

Base: stage 2 below. This completes the approved plan for custom commands.

### Done

- `otherwise(x, y)` with every kind, its degenerate cases and its evaluation over the doubles and Q → `packages/kernel/test/degenerate.test.ts`, `packages/kernel/test/tools.property.test.ts`
- `repeat n … end` in a command, its problems and its text → `packages/lang/test/commands-repeat.test.ts`; law K3 → `packages/lang/test/laws/commands-repeat.test.ts`
- Repeating steps in the form → `packages/editor/test/tool-loops.test.ts`
- The six examples, each checked in random figures, and adding the tools of a file → `packages/editor/test/tool-examples.test.ts`
- In the app, on desktop and phone: an example, repeat and otherwise in the form, saving to a file and adding from one → `apps/web/e2e/my-tools.spec.ts`

### Not done

Nothing of the approved plan. Points at fixed coordinates cannot be written inside a command: they would not follow what the tool asks for.

### Known bugs

None new. Those of the sections below remain.

### Uncertain

None.

### Changed frozen tests

Justified by ADR-0281. All only gain lines for `otherwise` and the new public names:

- `packages/kernel/test/registry.test.ts`
- `packages/kernel/test/conic-dispatch.test.ts`
- `packages/kernel/test/degenerate.test.ts`
- `packages/kernel/test/tools.property.test.ts`
- `packages/kernel/test/helpers/l3-plans.ts`
- `packages/editor/test/exports.test.ts`

Two reference pictures are redrawn from CI's renderer (GUI review images, run 51562995207), justified by ADR-0278 and ADR-0280. They still passed, at the limit of 1 % of the pixels, while showing the phone before the refresh and the palette without My tools:

- `apps/web/e2e/public-layout.spec.ts-snapshots/public-workspace-desktop-linux.png`
- `apps/web/e2e/public-layout.spec.ts-snapshots/public-workspace-mobile-linux.png`

### Acceptance command output

`pnpm typecheck` and `pnpm lint`: no finding. `pnpm depcruise`: no violation (1579 modules, 9757 dependencies). `pnpm rules`:

```
ok   tolerance: 2612 files scanned, 0 violation(s)
ok   file-length: 2612 files scanned, 0 violation(s)
ok   test-count: 7436 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2612 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2612 files scanned, 0 violation(s)
```

Unit tests in four parts: 2777, 2597, 698 and 1194 passed. Chromium on both builds: public 611 passed and 2 failed; internal 627 passed and 4 failed. The failures are five pictures drawn with this container's fonts, and the change of pixel ratio in this container's browser. CI checks all of them. After that run the sample picture got more lines, since two of the four Miquel lines were the same one, and the style sheet was split. `tool-examples`, `own-tools` and `tool-loops` then passed (38), and `my-tools`, `commands` and the palette's specs passed again on both builds (40 and 24).

### Requests

None.

## Commands, stage 2: My tools (ADR-0280) • ACCEPTED

Base: stage 1 below. Making, keeping and using commands without typing.

### Done

- A command from chosen objects; asking for an object or a number instead → `packages/lang/test/command-make.test.ts`
- Picking the inputs, number fields, typing a saved tool, the saved list, the form and its text, changing a tool with its uses → `packages/editor/test/own-tools.test.ts`
- In the app, on desktop and phone: from a drawing to a saved tool and a use of it, after a reload, from the search, by typing, change with undo, delete, keep, expand, and refusal → `apps/web/e2e/my-tools.spec.ts`

### Not done

Stage 3 (`otherwise`, `repeat`, sharing tools as files, ready-made examples).

### Known bugs

None new. Those of the sections below remain.

### Uncertain

None.

### Changed frozen tests

Justified by ADR-0280. All three only gain the new public names:

- `packages/kernel/test/exports.test.ts`
- `packages/lang/test/exports.test.ts`
- `packages/editor/test/exports.test.ts`

### Acceptance command output

`pnpm typecheck` and `pnpm lint`: no finding. `pnpm depcruise`: no violation (1564 modules, 9665 dependencies). `pnpm rules`:

```
ok   tolerance: 2596 files scanned, 0 violation(s)
ok   file-length: 2596 files scanned, 0 violation(s)
ok   test-count: 7393 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2596 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2596 files scanned, 0 violation(s)
```

Unit tests in four parts: 2750, 2581, 698 and 1194 passed. Chromium on both builds: public 605 passed and 2 failed; internal 620 passed and 5 failed. One failure was real: on a phone the group pushed the end of the tool strip away. It now stands at the start, once there is a tool, and `design-mobile`, `workspace`, `header` and `my-tools` were run again and passed. The other failures are pictures drawn with this container's fonts, and the change of pixel ratio in this container's browser. CI checks all of them.

### Requests

None.

## Commands, stage 1: define, use, save and share (ADR-0279) • ACCEPTED

Base `c4b69dd3`. The maintainer asked for custom commands, in three stages. This is the first: the language, the figure and everything that reads a figure. Making a command from a drawing or a form is stage 2.

### Done

- `command name(A: point, k: number = 2) … result c = … end`, then `c = name(A, B)`; several results, helpers, defaults, commands inside commands → `packages/lang/test/commands.test.ts`
- What is a valid command, its limits and the edits (set, rename, delete, expand) → `packages/kernel/test/command.test.ts`
- A use has the same value as its steps written out, over the doubles, Q and mod p (law K1); commands survive print and parse (law K2) → `packages/lang/test/laws/commands.test.ts`
- Claims read a command's steps, and give their figures back with the command → `packages/lang/test/commands-claims.test.ts`
- Discovery gives its figures back with the command → `apps/web/test/discovery-command-figures.test.ts`
- Typing, completion, dragging and undo → `packages/editor/test/commands.test.ts`
- SVG, TikZ, Asymptote and the other exports → `packages/export/test/commands.test.ts`
- In the app, on desktop and phone → `apps/web/e2e/commands.spec.ts`

### Not done

Stages 2 (make a tool from a drawing or a form, My tools) and 3 (`otherwise`, `repeat`, sharing tools as files, ready-made examples).

### Known bugs

None new. Those of the sections below remain.

### Uncertain

None.

### Changed frozen tests

Justified by ADR-0279. Both only gain the new public names:

- `packages/kernel/test/exports.test.ts`
- `packages/editor/test/exports.test.ts`

### Acceptance command output

`pnpm typecheck` and `pnpm lint`: no finding. `pnpm depcruise`: no violation (1543 modules, 9478 dependencies). `pnpm rules`:

```
ok   tolerance: 2573 files scanned, 0 violation(s)
ok   file-length: 2573 files scanned, 0 violation(s)
ok   test-count: 7357 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2573 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2573 files scanned, 0 violation(s)
```

Unit tests in four parts: 2736, 2559, 698 and 1194 passed. Chromium on both builds: public 591 passed and 2 failed (the two workspace pictures, drawn with this container's fonts); internal 604 passed and 7 failed: two pictures for the same reason, the change of pixel ratio (this container's browser), and the four header widths corrected in ADR-0278's last commit. CI draws and checks all of these.

### Requests

None.

## One control style and a grouped top bar (ADR-0278) • NOT ACCEPTED, awaiting maintainer review

Base `7ede03e8` on `main`. The maintainer asked for a modern, consistent interface and a more organised top bar.

### Done

- Every plain button, field, list, box and slider takes one look from `controls.css` and `fields.css`, in light and dark. On a phone each is 44 px high → `apps/web/e2e/controls.spec.ts`
- Segmented choices, switches, one close button, one main action in each dialog → `apps/web/e2e/controls.spec.ts`
- Top bar in five groups, with **Export** as the one filled button → `apps/web/e2e/controls.spec.ts`

### Not done

None.

### Known bugs

None new. Those of the sections below remain.

### Uncertain

None.

### Changed frozen tests

Justified by ADR-0278. No case was removed and no tolerance changed. New reference images, rendered by CI:

- `apps/web/e2e/flows-design.spec.ts-snapshots/main-desktop-desktop-linux.png`
- `apps/web/e2e/flows-design.spec.ts-snapshots/claims-desktop-desktop-linux.png`

`public-layout` also has a new desktop image. It is not frozen. The phone images are unchanged.

### Acceptance command output

`pnpm typecheck`, `eslint` on the app and `pnpm depcruise` (1525 modules, 9326 dependencies): no violation. `pnpm rules`:

```
ok   tolerance: 2552 files scanned, 0 violation(s)
ok   file-length: 2552 files scanned, 0 violation(s)
ok   test-count: 7289 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2552 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2552 files scanned, 0 violation(s)
```

`controls`, `workspace`, `workspace-layout`, `workspace-composed`, `panel-controls` and `shortlist` specs in Chromium, desktop and phone: 154 passed. The full public suite in Chromium: 583 passed; the images above and one case at 320×568, since fixed, failed. CI runs Firefox, WebKit and the full suites. Its picture run on `b80de8f1` found only the three images above different. The internal build's top bar was 18 px too wide at 761 and 768 px (`apps/web/e2e/workspace.spec.ts`); its search field now gives way. In that build `workspace`, `workspace-layout`, `controls` and `flows-review` then passed in Chromium except the change of pixel ratio, which passes in CI and not in this container's browser. Firefox measured a 44 px row of the share dialog as 43.99998 px, because the text above it ended under a fraction of a pixel (`apps/web/e2e/palette-workspace.spec.ts`); that text now takes whole pixels. The internal build's top bar has a **▸ Test** button again: without the sign it read the same as **Test** in the Claims panel, and the timing check (`apps/web/e2e/long-task.spec.ts`) pressed the wrong one.

### Requests

None.

## Choice of light or dark (ADR-0277) • NOT ACCEPTED, awaiting maintainer review

Base `675681dd` on `main`. The maintainer asked for a switch in the app.

### Done

- **View → Settings → Theme**: System, Light or Dark, for the page and the canvas. Stored in this browser, followed by other open tabs and by the About page, set before the first paint. Print stays light → `apps/web/e2e/theme.spec.ts` (Chromium desktop and phone, Firefox, WebKit), `apps/web/test/scheme.test.ts`

### Not done

None.

### Known bugs

None new. Those of the sections below remain.

### Uncertain

None.

### Changed frozen tests

None.

### Acceptance command output

`pnpm typecheck`, `eslint` on the changed files and `pnpm depcruise` (1524 modules, 9314 dependencies): no violation. `pnpm rules`:

```
ok   tolerance: 2547 files scanned, 0 violation(s)
ok   file-length: 2547 files scanned, 0 violation(s)
ok   test-count: 7289 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2547 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2547 files scanned, 0 violation(s)
```

`theme`, `workspace-layout` and `about-page` specs in Chromium, desktop and phone: 36 passed. Firefox and WebKit are not in the build container and run in CI, with the full suites.

### Requests

None.

## Workspace refresh and dark canvas (ADR-0274, ADR-0275, ADR-0276) • NOT ACCEPTED, awaiting maintainer review

Built on the check below, on the same branch. The maintainer asked for these nine changes to the interface.

### Done

- Claim marks show whether the claim holds, fails or is undefined → `packages/scene/test/claim-colour.test.ts`, `apps/web/test/claim-standings.test.ts`
- Automatic point labels keep off strokes → `packages/scene/test/label-strokes.test.ts`
- One-row phone header, panels in a sheet, panels closed on a tablet, Share button, zoom buttons under the drawing, Restore in the file menu → `apps/web/e2e/workspace-layout.spec.ts`
- A new point off screen refits the view until the user chooses one, and Undo gives the earlier view back → `apps/web/test/fit-new.test.ts`, `apps/web/e2e/workspace-layout.spec.ts`
- The selection bar is beside the selection and never over a drawn point. It sets colour and line style and starts tools → `apps/web/test/selbar-place.test.ts`, `packages/editor/test/selection-style.test.ts`, `apps/web/e2e/workspace-layout.spec.ts`
- One-line object rows with colour, drag mark, parents and search → `packages/editor/test/selection-style.test.ts`, `apps/web/e2e/workspace-layout.spec.ts`
- Palette names, Pinned and Recent, and a picture of the picks in each tool card → `packages/editor/test/tool-demo.test.ts`, `apps/web/e2e/workspace-layout.spec.ts`
- Dark canvas with readable colours, light exports → `apps/web/test/dark-canvas.test.ts`, `apps/web/e2e/workspace-layout.spec.ts`

### Not done

- 28 tools have no picture in their card. Their result is not drawn, or they need a special position such as a right angle. The card has words.

### Known bugs

None new. Those of the section below remain.

### Uncertain

None.

### Changed frozen tests

Justified by ADR-0274 (claim colours and labels) and ADR-0275 (new places of the controls). No case was removed.

- `apps/web/e2e/helpers.ts`: opens the panels first on a tablet
- `apps/web/e2e/flows-persist.spec.ts`: Restore is in the file menu
- `apps/web/e2e/design-mobile.spec.ts`: the phone layout, where a fitted view follows the panel
- `packages/editor/test/exports.test.ts`, `packages/scene/test/exports.test.ts`: new names of the public surface
- `packages/export/test/__snapshots__`: 55 files with the new claim colours and label places
- Screenshot baselines: `design-mobile` (1), `flows-design` (2), `scene` (3 of the internal build)

Later tests that follow the new places: `workspace.spec.ts`, `interaction-layout.spec.ts`, `modal-safety.spec.ts`, `recovery-layout.spec.ts`, and the public baselines of `public-layout` (2) and `scene` (3).

### Acceptance command output

`pnpm typecheck`: every package Done. `pnpm rules` and `pnpm depcruise`:

```
ok   tolerance: 2542 files scanned, 0 violation(s)
ok   file-length: 2542 files scanned, 0 violation(s)
ok   test-count: 7281 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2542 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2542 files scanned, 0 violation(s)
✔ no dependency violations found (1523 modules, 9310 dependencies cruised)
```

`pnpm lint`: no error, every file formatted. `pnpm test:coverage` on `3c866ee1`: 846 files, 7281 tests passed; 95.58 % statements, 90.42 % branches, 99.29 % functions, 98.17 % lines.

Browser tests in the build container (Chromium, desktop and phone):

- Public build: 552 passed and 11 failed in the full run. The causes were fixed or the baselines redrawn, and the affected files then passed. The full run was not repeated.
- Internal build: 576 passed and 7 failed. Six were screenshot baselines, now redrawn. The seventh, `flows-review.spec.ts:85` (the canvas takes a new pixel ratio), fails here in the same way on `b1a5375d`, before this work.

CI run 51247797922 on `3c866ee1`: verify and exports passed, the browser job failed. It found two faults, now fixed: a ring on the canvas stayed after the Objects panel closed under the pointer (WebKit), and a problem code was cut in the phone header at 430 px. Its trace also showed a third: Undo of far points left the figure small. Three baselines differed only in the fonts and are now CI's own renderings.

CI run 51257112314 on `6ea741b1`: verify and exports passed, one browser test failed in WebKit (`shortlist.spec.ts:288`). Crossing 350 px reported a `ResizeObserver` loop, which the page shows as an internal error. Reproduced on every try in WebKitGTK 2.52.6 in the build container. With the page's root observed too, 104 window sizes across every breakpoint gave no error there.

Merged into `main` after the runs on `3fa81640` were green (deploy 51266232627, ci 51266243165). The deploy run on `main`, 51278144075, then failed in the browser job and nothing was published. Again `shortlist.spec.ts:288`, in Chromium on the internal build, at 812 px: the problem code was cut. The header's steps assumed the width of the title. In DejaVu Sans, CI's font, a File button about 124 px wide cut "ISL 2006 G10" by 2 px. On a slow machine the test measured before the tool search had moved into the header, when the button has that width. The same cut stayed at window widths such as 1098, 1324 and 1441 px. Now the arrow goes first and the steps leave room for wide fonts → `apps/web/e2e/shortlist.spec.ts` (every width from 68 to 170 px, in the page's font and a wider one; it failed before the fix at 124 px). A sweep of windows from 300 to 1500 px in 12 fonts cut no letter.

The full runs that followed found two more faults of timing. The selection bar covered a point for a frame while its buttons arrived: it is now measured in the same update → `apps/web/e2e/workspace-layout.spec.ts` (failed on every run before the fix). `mobile.spec.ts:92` read the zoom before the canvas knew its new size; it now waits, with the same comparison.

Chromium in the build container with CI's font, desktop and phone, after these fixes: public build 571 passed, internal build 589 passed. Two failed on each: three screenshot baselines, which depend on the fonts installed, and `flows-review.spec.ts:85`, which fails here before this work too. `pnpm typecheck`, `pnpm rules` (7284 tests) and `pnpm depcruise`: no violation.

## Check before the public release (ADR-0273) • NOT ACCEPTED, awaiting maintainer review

Base `63869c1` on `main`. A search for faults that the suites do not cover, on the public build and the source packages.

### Done

- A label such as `\constructor` in a shared link no longer blanks the page, and the style word `@constructor` gets a diagnostic → `packages/scene/test/inherited-words.test.ts`, `packages/lang/test/inherited-words.test.ts`
- Nested roots in a text box are read once per level, and nesting is bounded → `packages/scene/test/inherited-words.test.ts`, `packages/export/test/script-commands.test.ts`
- Removing a point satisfying a condition takes its private helpers, also with Select all, in one undo. Renaming it changes its label → `packages/editor/test/conditional-removal.test.ts`
- `X_200` and `A_12` have the whole index as the subscript → `packages/scene/test/label-digits.test.ts`
- TeX scripts such as `x^\ldots` and a dashed polygon named `i` in Asymptote compile → `packages/export/test/script-commands.test.ts`
- The common tangents of a conic close to a parabola are found in both orders of the curves (ADR-0045 decision 5 amended) → `packages/kernel/test/common-tangents-far-focus.test.ts`
- The canvas has an error boundary that recovers at the next document → `apps/web/test/boundary.test.tsx`

### Not done

- An error while the scene is built from the document still stops the page. No input that causes one is known.

### Known bugs

- After `P lies on … such that …` with one solution, rename that point to Q and enter a new P: the name `branch_P` is refused. Use another name.
- A script line `points A0 A1 …` with 2,000 names takes about 3 s, and one with 8,000 names about 14 s.
- `pnpm audit` reports advisories in development dependencies only. The critical ones are Vite before 7.3.8 (a development server open to the network) and cross-spawn before 7.1.0 (Windows, through Stryker). Runtime dependencies have none.

### Uncertain

None.

### Changed frozen tests

None.

### Acceptance command output

On `c86fba03`. [CI passed](https://github.com/youseng/geomira/actions/runs/50991399033) on `033d8ceb`, which adds only this file: verify, the browser tests (1,456 and 1,274 passed), the exports and the release candidate. The deployment and its smoke test run only on `main`.

```text
pnpm typecheck   exit 0
pnpm lint        All matched files use Prettier code style!
pnpm depcruise   no dependency violations found (1502 modules, 9194 dependencies cruised)
pnpm rules
ok   tolerance: 2513 files scanned, 0 violation(s)
ok   file-length: 2513 files scanned, 0 violation(s)
ok   test-count: 7235 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2513 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2513 files scanned, 0 violation(s)
vitest run packages/kernel
 Test Files  136 passed (136)
      Tests  1959 passed (1959)
pnpm test:coverage
 Test Files  838 passed (838)
      Tests  7235 passed (7235)
Statements   : 95.57% ( 31887/33365 )
Branches     : 90.4% ( 26818/29665 )
Functions    : 99.29% ( 6172/6216 )
Lines        : 98.17% ( 26298/26788 )
```

### Requests

Update Vite to 7.3.8 or later, and Stryker once it uses a corrected cross-spawn.

## Run • Olympiad discovery • NOT ACCEPTED, awaiting maintainer review

Base `247868d9269f4bb4fabd3e09b0dbb125c009e420` on `main` (PR #68). This task takes the merged repository as its baseline. It does not change the acceptance status of earlier work. The maintainer subsequently requested a PR and merge, overriding the delivery instructions in §§0 and 7 of the [task](prompts/discovery-for-olympiad-solvers.md).

[Use the finder](discovery.md) • [Contest results](benchmarks/discovery-results.md) • [Results by condition](benchmarks/discovery-by-kind.md) • [Browser timings](benchmarks/discovery-browser.md) • [Review the library](#standard-entries-for-maintainer-review) • [Known bugs](#known-bugs) • [Frozen tests](#changed-frozen-tests) • [Verification](#acceptance-command-output)

### ADR reservations

| ADR  | Owner     | Scope                                                                           |
| ---- | --------- | ------------------------------------------------------------------------------- |
| 0106 | W1        | Result identity                                                                 |
| 0107 | W2        | Derivation costs, closure and provenance                                        |
| 0108 | W3        | Base triangles and centre recognition                                           |
| 0109 | W4        | Triangle configurations and their hypotheses                                    |
| 0110 | Lead      | Confirmation, ranking, groups and search budget                                 |
| 0111 | W6 and W7 | Public discovery and retained test boundary                                     |
| 0112 | W5        | Length ratios                                                                   |
| 0113 | W4        | Simson, Miquel, radical axes and direct spiral similarities                     |
| 0114 | W6        | Result cards, grouped lists and inspection                                      |
| 0115 | Lead      | Auxiliary constructions in existing claim kinds                                 |
| 0116 | W2        | Affine incidence from definitions                                               |
| 0117 | W2        | Short integer paths in the angle lattice                                        |
| 0118 | W2        | Isolated solutions, midpoints and projective joins                              |
| 0119 | Lead      | Additional circle incidences on unnamed objects                                 |
| 0120 | Lead      | Contacts, radii and order on named ranges                                       |
| 0121 | Lead      | Affine lengths and midpoint incidences                                          |
| 0122 | Lead      | Incidence and parallel lines under similarities                                 |
| 0123 | Lead      | Presenting equality classes and ranges                                          |
| 0124 | Lead      | Independent interval veto for near coincidences                                 |
| 0125 | Lead      | Tangencies, bisectors and stated conditions                                     |
| 0126 | Lead      | Kimberling calculations for the interval screen                                 |
| 0127 | Lead      | Tangency at a common point and radii on supporting lines                        |
| 0128 | Lead      | Translated marks and direction of joins                                         |
| 0129 | Lead      | Inconclusive enclosures and input precision                                     |
| 0130 | Lead      | Enclosures for selected points and condition members                            |
| 0131 | Lead      | Motion checks for every link                                                    |
| 0132 | Lead      | Conic anchors and independent gliders                                           |
| 0133 | Lead      | Nondegenerate pencil sections                                                   |
| 0134 | Lead      | Construction evidence at infinity                                               |
| 0135 | Lead      | Configuration tags and immediate cyclic consequences                            |
| 0136 | Lead      | Empty claim lists and service worker navigation                                 |
| 0137 | Lead      | Short routes for every hidden equality                                          |
| 0138 | Lead      | Search of implicit joins and incidences                                         |
| 0139 | Lead      | Order on segments and rays from constructions                                   |
| 0140 | Lead      | Inspection of large lists                                                       |
| 0141 | Lead      | Supplementary search for standard intersections                                 |
| 0142 | Lead      | Short routes for every member of a standard group                               |
| 0143 | Lead      | Search timing and progress                                                      |
| 0144 | Lead      | Equal powers and tangent lengths                                                |
| 0145 | Lead      | Radii and the contact of two circles                                            |
| 0146 | Lead      | Reflection of a line in another line                                            |
| 0147 | Lead      | Auxiliary chords and lengths                                                    |
| 0148 | Lead      | Order and presentation of placements                                            |
| 0149 | Lead      | Additional review of mathematical hypotheses                                    |
| 0150 | Lead      | Simulated review of discovery results                                           |
| 0151 | Lead      | Unnamed constructions in triangle configurations                                |
| 0152 | Lead      | Intersections and transversals                                                  |
| 0153 | Lead      | Concurrence under central collineations                                         |
| 0154 | Lead      | Search limits in the results                                                    |
| 0155 | Lead      | Secant products and verified tangent lines                                      |
| 0156 | Lead      | Further consequences of given directions and angles                             |
| 0157 | Lead      | Directly named centers and contacts                                             |
| 0158 | Lead      | Loss of nonzero arithmetic contributions                                        |
| 0159 | Lead      | Projective transport of point cross ratios                                      |
| 0160 | Lead      | Orientation evidence on translated drawings                                     |
| 0161 | Lead      | Resolution of convergent arithmetic and geometric means                         |
| 0162 | Lead      | General eligibility and placement audit                                         |
| 0163 | Lead      | Recognizing implicit triangle and line relations                                |
| 0164 | Lead      | Review of visible and folded statements                                         |
| 0165 | Lead      | Midpoint incidences inside compound definitions                                 |
| 0166 | Lead      | Rotations and equilateral configurations                                        |
| 0167 | Lead      | Unmarked triangle vertices and projections                                      |
| 0168 | Lead      | Unmarked intersections of joins                                                 |
| 0169 | Lead      | Angle relations from tangencies and reflections                                 |
| 0170 | Lead      | Inspection cost on larger drawings                                              |
| 0171 | Lead      | Search order for auxiliary constructions                                        |
| 0172 | Lead      | Placement-dependent claims and review findings                                  |
| 0173 | Lead      | Geometric evidence in equality classes                                          |
| 0174 | Lead      | Repeated readings on the completed search                                       |
| 0175 | Lead      | Replaying supplied premises and restricting incidence groups                    |
| 0176 | Lead      | Foot and center angle searches                                                  |
| 0177 | Lead      | Radii and contacts in checked configurations                                    |
| 0178 | Lead      | Repeated use of unmarked reflected points                                       |
| 0179 | Lead      | Independent mathematical review                                                 |
| 0180 | Lead      | Trace and precision safeguards in the release build                             |
| 0181 | Lead      | Diameter representatives and degenerate projections                             |
| 0182 | Lead      | Circle membership from a perpendicular bisector                                 |
| 0183 | Lead      | Translation incidence with a rearranged displacement                            |
| 0184 | Lead      | Variable rotations of points and sums                                           |
| 0185 | Lead      | Titles of mixed equality classes                                                |
| 0186 | Lead      | Incidences behind angle classes                                                 |
| 0187 | Lead      | Budget and coverage follow-up                                                   |
| 0188 | Lead      | Results of the independent reviews                                              |
| 0189 | Lead      | Independent check of construction preconditions                                 |
| 0190 | Lead      | Re-evaluate validity after moving to a special position                         |
| 0191 | Lead      | Per-claim evidence on a special position                                        |
| 0192 | Lead      | Confirm new position facts before and after moving                              |
| 0193 | Lead      | Restrict glider motion in drawing units                                         |
| 0194 | Lead      | Independent witnesses for reflected chords                                      |
| 0195 | Lead      | Recheck extended solution review findings                                       |
| 0196 | Lead      | Final release and verification                                                  |
| 0197 | Lead      | Bind free subexpressions in construction guarantees                             |
| 0198 | Lead      | Independent target evaluation at rounded positions                              |
| 0199 | Lead      | Review coverage and cap effects                                                 |
| 0200 | Lead      | Ancestors of nonlinear operations in constrained figures                        |
| 0201 | Lead      | Classifications and controls after the panel                                    |
| 0202 | Lead      | Public build checks and release limits                                          |
| 0203 | Lead      | Follow-up from independent claim audits                                         |
| 0204 | Lead      | Review of special-position target coverage                                      |
| 0205 | Lead      | Common chords in a closure of right angles                                      |
| 0206 | Lead      | Short angle explanations on a circle with a diameter                            |
| 0207 | Lead      | Review of the placement and legend in the interface                             |
| 0208 | Lead      | Round-trip checks of the public entry points                                    |
| 0209 | Lead      | Coverage checks on recognized standard centers                                  |
| 0210 | Lead      | Shortcuts for chains in the displayed equality classes                          |
| 0211 | Lead      | Unexplained candidates missed in the development review                         |
| 0212 | Lead      | Independent blind ratings and their follow-up                                   |
| 0213 | Lead      | Inverting a circle through the inversion center                                 |
| 0214 | Lead      | Equal contact radii from a witnessed angle bisector                             |
| 0215 | Lead      | Configuration labels on displayed identifications                               |
| 0216 | Lead      | Final panel findings and regression checks                                      |
| 0217 | Lead      | Interval resolution for nested geometric constructions                          |
| 0218 | Lead      | Checking solution steps with two auxiliary objects                              |
| 0219 | Lead      | Cost and coverage of the public builds                                          |
| 0220 | Lead      | Candidate feedback from the independent review                                  |
| 0221 | Lead      | Two points on a perpendicular bisector                                          |
| 0222 | Lead      | Resolving the two possible bisectors                                            |
| 0223 | Lead      | Auxiliary marks around a reflection axis                                        |
| 0224 | Lead      | Normal forms for composed maps                                                  |
| 0225 | Lead      | Visibility of orientation premises in the inspector                             |
| 0226 | Lead      | Additional structure in intermediate steps                                      |
| 0227 | Lead      | Stability checks on displayed and hidden premises                               |
| 0228 | Lead      | Tests after changes to the public discovery builds                              |
| 0229 | Lead      | Equal directions from coincident angle bisectors                                |
| 0230 | Lead      | Angle cost and shared ordinary-angle consequences                               |
| 0231 | Lead      | Range and order explanations after a displayed fact                             |
| 0232 | Lead      | Repeated links in a result class                                                |
| 0233 | Lead      | Confirmation and determinism in the complete review                             |
| 0234 | Lead      | Follow-up checks in the browser                                                 |
| 0235 | Lead      | Bounded checks and timing on large searches                                     |
| 0236 | Lead      | Release checks across public and internal products                              |
| 0237 | Lead      | Point and triangle checks during the long scan                                  |
| 0238 | Lead      | Configuration label contrast in both themes                                     |
| 0239 | Lead      | Final measurements across search limits                                         |
| 0240 | Lead      | Release verification following review                                           |
| 0241 | Lead      | Perpendicular bisector and midpoint lengths                                     |
| 0242 | Lead      | Equal angle halves across a common ray                                          |
| 0243 | Lead      | Ray order for reflected lines                                                   |
| 0244 | Lead      | Distinct input slots sharing a syntax object                                    |
| 0245 | Lead      | Cancellation during worker startup                                              |
| 0246 | Lead      | Shortlisted candidates and confirmed positions                                  |
| 0247 | Lead      | Polar chords and radical axes through a shared contact                          |
| 0248 | Lead      | Alternate descriptions of a perpendicular foot                                  |
| 0249 | Lead      | One explanation for related excluded searches                                   |
| 0250 | Lead      | Challenge an unresolved contact along a local motion                            |
| 0251 | Lead      | Crossing a contact and resolving both branches                                  |
| 0252 | Lead      | Audit hidden explanations and direct restatements                               |
| 0253 | Lead      | Completed local checks and queued retries                                       |
| 0254 | Lead      | Worker slice scheduling and interrupted candidate totals                        |
| 0255 | Lead      | Names on configuration cards                                                    |
| 0256 | Lead      | Divide the discovery mutation tests by file group                               |
| 0257 | Lead      | Reim’s theorem for parallel chords                                              |
| 0258 | Lead      | Startup allowance for the mutation runner                                       |
| 0259 | Lead      | Distinguish circles from their angle consequences                               |
| 0260 | Lead      | Three pairs on a centrally symmetric conic                                      |
| 0261 | Lead      | Angles subtended by a common chord from its axis of symmetry                    |
| 0262 | Lead      | Reflected halves of adjacent bisectors                                          |
| 0263 | Lead      | Recognize an equal-power point on a newly discovered common chord               |
| 0264 | Lead      | Diameter circles and the perpendicular foot                                     |
| 0265 | Lead      | Keep parallels found by combining angle bisectors with separate angle relations |
| 0266 | Lead      | Keep projection onto a supporting circle distinct from arc membership           |
| 0267 | Lead      | Avoid repeated parallels and schedule the original relation first               |
| 0268 | Lead      | Wait for the chosen Shortlist file before checking the Claims panel             |
| 0269 | Lead      | Keep the initial drawing when recovery finds no document                        |
| 0270 | Lead      | Reproduce both valid sample counts in the internal claim flow                   |
| 0271 | Lead      | Distribute long discovery mutation jobs without changing the score gate         |
| 0272 | Lead      | Discovery beta switch and search cancellation                                   |
| 0273 | Lead      | Hostile labels and formulas, removal of condition points, several-digit indices |

### Progress

- 2026-12-19 10:38 UTC • W0. Metrics frozen at `b523ce8` before any change to product behavior. 16/41 eligible found (39.0%), 0 folded, 3 hidden on development, 36/74 eligible found (48.6%), 0 folded, 12 hidden on hold-out. Investigate the independent audit failures using development alone. Next up are identity, provenance, recognition and standard configurations.

- 2026-12-19 11:41 UTC • Confirmation and list retention, measured at `ebede18`. Development found 17/41 (41.5%), 0 folded, 5 hidden, median 1, p90 3 above, 0/860 independent audit failures. The run used a shared CPU alongside branch checks. The finder still uses the original ranking and search. Next integrate the verified identity, provenance, centre recognition, standard groups and browser work.

- 2026-12-19 12:14 UTC • Development checkpoint at `fd48384`. 17/41 eligible found, 0 folded, 5 hidden, median 1, p90 3 above, 0/884 independent audit failures. A separate combined trial exposed an ordinary angle going supplementary as a glider moved. The new chart checks reject it. Integrated result identity, recognition and both libraries through `2898fd9` after green worker verifications. The new searches await the derivation engine. Its first dependency check found type import cycles. A leaf module resolved those in `5c5d807`, with full verification queued. Next connect the search, ranking and inspection. The public gate stays closed.

- 2026-12-19 12:53 UTC • Integrated the verified interface at `c4f1176` and affine incidence at `08147ef`. A combined engine trial found 32/41 eligible, 0 folded, 0 hidden, median 3, p90 7 above and 0/969 independent audit failures after [joint motions](../packages/discovery/test/branch-joint.test.ts) caught an inscribed angle changing arcs. The older finder on `489587a` failed three GitHub tests as expected during integration. The internal engine and card checks continue. A mobile palette scroll fix is being verified separately. The maintainer has also requested [a second review](benchmarks/discovery-solution-protocol.md) covering the steps used in published solutions and any remaining trivial findings.

- 2026-12-19 13:18 UTC • Integrated cards at `5e72149`. In a combined trial the development goal rate reached 33/41 (80.5%), 0 folded, 0 hidden, median 3 and p90 7 above, 0/872 audit failures. All eight misses changed on fresh draws. The separate solution trial on all 76 development figures found 20/71 eligible steps, 2 folded, 14 hidden and 0/1,117 audit failures. Independent simulated reviewers are rating the 579 upper-tier units. A class could reference a later incidence, fixed in the combined trial. The W2 branch caught a delayed first look in the web test of the 156-object figure. Its time slicing is being addressed before integration. The combined candidate passed the same unchanged test with eight facts.

- 2026-12-19 14:09 UTC • Verified and merged the provenance worker at `74ddd1d`. Finder and claim sources at `2fa01d2` match the measured combined preview. Its 78 focused web tests also passed. Next reduce repeated equalities, check transformed figures and finish the phone layout verification. The combined preview found 33/41 development goals (80.5%), 0 folded, 0 hidden, median 1 and p90 7 above, 0/880 audit failures. The separate 76-drawing solution review went from 20 to 25/71 eligible steps, 3 in folds, 14 hidden and 0/1,109 failures. In the first simulated development review 262/579 upper-tier units were trivial, 210 standard, 51 useful and 56 key. Reviewers also flagged 230 links in 65 mixed classes. We now distinguish order within a range from full-line incidence. A full archived solution checkpoint is running.

- 2026-12-19 15:34 UTC • The latest full goal checkpoint (`68d4100`) found 33/41 development and 50/74 hold-out goals, zero folded, 0 and 13 hidden, median 1 and p90 7 above on both sets, with 0/863 and 0/1,443 independent failures. The full solution review at `3a83523` found 25/71 earlier Shortlist, 29/69 recent Shortlist and 7/16 IMO solution steps, 0/2,832 failures. After the [bisector and condition changes](adr/0125-tangencies-and-stated-conditions.md) the development review at `37bd60b` measured 25/71, 3 folded, 15 hidden, with 0/1,039 failures. A separate mathematical review prompted the safeguards below. Integrated the phone palette fix after worker verification (6,322 tests). At `6c952be` the new development run found 33/41, zero folded or hidden, median 1 and p90 7 above, 0/819 failures. Next check the remaining trivial claims, search for missing solution steps, and review the browser and full-suite results. Public activation is pending.

- 2026-12-19 16:05 UTC • Development at `2279ae5` found 33/41 eligible, zero folded or hidden, median 1 and p90 7 above, 0/802 audit failures, median 4,486.0 ms and maximum 21,015.5 ms under load. On the earlier equality fix `04b6e21`, the default-budget replay of 76 development drawings checked all 78,572 retained construction, consequence, tier 2 and tier 4 entries for complete inputs and current-figure truth with no failures. CI on the previous push passed the public browser and export checks. A cost regression in the inline tests has been corrected. Next review the remaining auxiliary search misses, inspection of long lists, and integration checks.

- 2026-12-19 17:02 UTC • Development at `b090127` found 33/41 (80.5%), zero folded or hidden, median 1 and p90 7 above, 0/811 audit failures, median 4,121.9 ms and maximum 24,661.9 ms under load. The 76-drawing development solution check at `bb7aba7` found 27/71 steps, 4 folded and 15 hidden, with 0/1,073 failures. Five slow drawings (2015 G2 and G5, 2013 G2, 2012 G1, 2006 G9) returned identical serialized results and step counts with [reused preparations](adr/0143-rechecking-motions.md). Their combined process CPU time went from 105.34 to 87.69 s under shared load. At `bc93f35` GitHub passed both browser builds and exports. Verification passed 6,767/6,769 tests. The two quadrilateral failures are addressed in `10348cc`. The ratio worker has 36 new checks passing, with full verification queued. Next check reflected lines, placements, implicit auxiliary constructions and the latest benchmark at `5d82327`.

- 2026-12-19 17:25 UTC • At `2a42d52` development found 33/41 (80.5%), zero folded or hidden, median 0 and p90 4 above, 0/791 audit failures, median 3,133.7 ms and maximum 13,134.4 ms. Verification at `e82dbef` found a circular type import in the contact scan, removed in `3378fc2`. W5's first full run found a conic normalization and an AA correspondence regression. Both unchanged conic suites now pass alongside the 38 ratio tests. The full W5 rerun is in progress. Next check extra circle and contact expressions, the presentation of positions and the additional solution review.

- 2026-12-19 18:00 UTC • At `b96994e`, the updated development check found 33/41 (80.5%), zero folded or hidden, median 0 and p90 4 above, 0/813 audit failures, median 3,749.7 ms and maximum 15,814.8 ms. The separate 76-drawing development review found 31/71 solution steps, 4 folded and 14 hidden, with 0/1,027 failures. All 52,377 additional checks returned compatible intervals. The independent reviewer then found a family of converging expressions missed by the finite checks. The new regressions pass on `b99d52b`. Exports passed on GitHub at `f4ef765`. Its single verification failure (6,815/6,816) and the corresponding worker failure (6,843/6,844) were the frozen subpath inventory updated in `82dfc19`. Next verify the ratio integration and additional library matches.

- 2026-12-19 18:38 UTC • The last push at `dd83963` passed GitHub verification (6,856 tests) and exports. W5 passed 6,889 tests at `08c0f07` after one renderer timeout. The combined verification at `403873a` is running. At that integration development found 31/41 (75.6%), 0 folded and 2 hidden, median 0 and p90 2 above, 0/810 audit failures, median 4,243.4 ms and maximum 19,944.4 ms. The separate 76-figure development review found 32/71 eligible steps, 5 folded and 14 hidden, with 0/1,029 failures. The additional 52,479 interval checks were compatible. The 153 rotation and related tests passed after integration. Next check the two goals shortened by new ratio derivations and audit the additional unmarked points.

- 2026-12-19 19:13 UTC • The combined checkpoint at `d5fecdc` found 33/41 development goals and 49/74 held out (66.2%). The latter had 14 hidden and 0/1,404 audit failures. Among both sets, 82/102 eligible goals that held here and on 50 fresh samples were visible. No goal or reference reading was used as search input. On 169 drawings the separate review found 67/156 intermediate steps (67/141 stable), including 28/69 for the recent Shortlists and 7/16 for IMO. The 2,707 displayed links all passed 50 fresh checks and 138,057 interval checks including the current drawing. The [three additional configurations](adr/0177-radii-and-contacts.md) at `9fa8632` are under development review. Next examine auxiliary intersections, remaining noise and the independent reviews before turning on public discovery.

- 2026-12-19 19:29 UTC • The last [GitHub checkpoint](https://github.com/youseng/geomira/actions/runs/50524763435) at `add3ba0` passed verification (6,930 tests), exports, public and internal browsers and candidate assembly. The development review at `9fa8632` found 34/71 intermediate steps (eight in folds) with 0/1,033 audit failures. Three new configurations appeared, but a repeated radius check crowded out a projection. [The auxiliary ordering fix](adr/0171-priority-for-incidences.md) restored it in a focused run. Goal retrieval at `a5f7c8f` stayed at 33/41 with 0/812 audit failures. The latest angle and reflected chord changes are undergoing a new development run. The independent rules review has started.

- 2026-12-19 20:35 UTC • At `76c06a2` the development benchmark found 33/41 (80.5%), 1 folded, 0 hidden, median 0 and p90 7 above. The audit found 0/821 failures. Median time was 3,825.3 ms and maximum 22,285.3 ms under load. The development solution check at `e57c496` found 39/71 steps, including 10 in folds, with 12 hidden. That is 39/58 steps stable under independent draws. The independent check had 0/1,039 failures. The additional interval check had 52,600 compatible results and 389 unavailable. A separate replay on all 76 drawings checked 79,411 derivations with no missing inputs, invalid parent order or incorrect current conclusions.
- The [preceding CI run](https://github.com/youseng/geomira/actions/runs/50529959439) passed both sets of browser tests and exports. A test type error was corrected in `fb757bd`. The first combined verification at `951c832` had 7 failures in 6,992 tests. All seven passed on focused reruns following the changes below, including the renderer with its original timeout. Verification is running again. Next are the blind simulated panel, the remaining classification checks and the public build.

- 2026-12-19 20:57 UTC • At `0718c4d`, development found 33/41, 1 folded, 0 hidden, median 0, p90 7, 0/821 audit failures, median 5658.4 ms, maximum 25101.6 ms. Hold-out found 46/74, 0 folded, 13 hidden, median 0.5, p90 6, 0/1368 audit failures, median 6647.0 ms, maximum 32870.7 ms under concurrent verification. The aggregate regression against `d5fecdc` is three visible eligible goals and one short goal. All four still passed the separate audit, but the independent resolution test withheld them as inconclusive. The seeded blind panel has 149 units. At `fe26c03`, the two tests failing locally and in CI at `eeb9606` pass in isolation, as do the new reflected-contact controls. Next are the full run, higher-precision controls on development drawings, blind panel findings and the updated solution review.

- 2026-12-19 21:52 UTC • At `0b26803`, development found 33/41 and hold-out found 49/74, up three visible and one short from the previous hold-out checkpoint. All 2,228 audited statements passed. The earlier 20-figure [simulated panel](benchmarks/discovery-panel.md) rated 44 trivial and 25 standard cards in tiers 1 and 2, including judgments of whole classes. The subsequent changes use configuration labels, shorter class headings and additional derivations. At `6669afa` development had 33/41 (80.5%), 1 folded, 0 hidden, median 1 and p90 7 above, 0/799 audit failures, median 4965.3 ms, maximum 27485.5 ms. Full verification at `7717b8c` passed 7,046 tests. Next are the full solution check, independent rereading and public release checks.

- 2026-12-19 22:48 UTC • At `6c0f549`, development found 33/41 (1 fold, 0 hidden) and hold-out 48/74 (0 folded, 15 hidden). All 2,247 audited statements passed. One hold-out long derivation moved to a short consequence. Of the 26 missing from the hold-out display, 15 short and 6 absent goals held on the original and 50 independent drawings. The other 5 failed that check. Replacing the 74-goal denominator with a smaller one would change the [frozen measure](benchmarks/discovery-metrics.md). Concurrent validation substantially affected timings. The earlier solution checkpoint at `aa9760c` located 78/156 intermediate steps with 0/2,752 failures. Next are the all-drawing readings, placement checks and real-time browser comparison.

- 2026-12-19 23:02 UTC • At `eab90de` development found 33/41, including 1 folded and 0 hidden, median 0 and p90 7 above, 0/817 failures, median 4,002.6 ms, maximum 19,437.0 ms. At `6c0f549` the 169-drawing review found 73/156 published steps, 12 folded and 37 hidden. All 2,783 displayed statements passed. The five blind readers have 1,219 tier 1 and 2 cards. All 169 hosted searches ran under concurrent load. 49 reached the time limit. The cyclic opposite-angle control passed, but the nine-point case stopped before checking the configuration. Next check the scheduling of standard groups and repeat the real-time review.

- 2026-12-20 00:01 UTC • At `a521fb5`, Development 33/41 eligible found (80.5%), 1 folded, 0 hidden, above median 0, p90 7, 0/834 audit failures. Hold-out 48/74 eligible found (64.9%), 0 folded, 15 hidden, above median 1, p90 6, 0/1429 audit failures. The hosted and offline Chromium checks passed on both screen sizes after the cancellation and shortlist fixes. At `fb748f1`, projection aliases have shorter explanations. The solution review and a clean build with the proposed public capability are running. Next compare the last benchmark and the time-limited browser results.

- 2026-12-20 01:00 UTC • At `5f43edf`, development found 33/41 and hold-out 48/74. Of these, 30 and 45 respectively were in the first ten. All 2,259 independently audited statements passed. The [contact review](benchmarks/discovery-review.md#very-short-changes-of-branch) then found two synthetic drawings with four incorrect statements. At `5457845` all four are withheld. The new development run gives 33/41 eligible found (80.5%), 1 folded, 0 hidden, above median 0, p90 7, 0/830 audit failures. The all-drawing solution, explanation and browser checks are in progress.

- 2026-12-20 01:25 UTC • At `5457845` all 2,259 displayed statements passed in the goal benchmark. Development found 33/41 and hold-out found 48/74, including 1 and 0 folded, with 0 and 15 hidden. At `1e8164d`, all [199,006 explanations](benchmarks/discovery-explanations.md) passed the trace and current-value checks. All 1,875 direct supplements of already known cyclic quadrilaterals were hidden. CI caught an omitted export in the exact list at `b85805a`. The three focused files now pass. Next finish the independent assessment of solution steps, browser timing and public builds.

- 2026-12-20 01:32 UTC • The [complete solution check](benchmarks/discovery-solutions.md) at `5457845` found 74/156 steps, including 26/69 recent Shortlist and 7/16 IMO. All 2,796 displayed links passed. There were 28 unavailable interval evaluations and no conflicts. The [coverage check](benchmarks/discovery-coverage.md) also counts the 153 distinct problems. A further independent review exposed two misleading progress counts and two omissions in the offline audit. The focused regressions passed. The changed drawings are being read again without labels or solution steps.

- 2026-12-20 01:46 UTC • All [50 hidden matches](benchmarks/discovery-hidden.md) opened with an explanation. They passed 2,550 independent evaluations. The goal run still finds 33/41 on development and 48/74 on hold-out. A hosted check on a busy machine exposed wasted time between worker slices. The new stop, cancel and unfinished count regressions pass. Next repeat the hosted checks with the shared scheduler and compare both versions on the same machine.

- 2026-12-20 02:23 UTC • The paired benchmark at `408dc4d` reproduced every non-timing field on both versions, including the original failure. The finder surfaced 33/41 on development and 48/74 on hold-out. The new public preview completed 162/169 finder searches within the stop budget. All 169 phone-sized position searches finished, and 944 statements passed on reopening 335 previews. The maintainer asked for shorter configuration labels. Next check the new labels in the browser and compare 20 and 30 seconds on the interrupted searches.

- 2026-12-20 02:36 UTC • The [integration checks](https://github.com/youseng/geomira/actions/runs/50567243851) at `408dc4d` passed 7,148 tests, both browser suites and all export checks. The paired benchmark found 33/41 on development and 48/74 on hold-out. At `89985f2`, desktop and phone previews both showed **Configuration** with just the short name. Dragging a point and editing a claim dispatched no search. Each explicit request dispatched one. In two replays of each of the seven stopped searches, 30 seconds completed more rankings than 20 seconds. Both limits returned the same selected solution steps. Local suites sharing the processor exceeded individual time limits. Repeat the affected checks in isolation, finish the independent rechecks and verify the public switch.

- 2026-12-20 02:55 UTC • [ADR-0256](adr/0256-discovery-mutation-groups.md) distributes the new discovery files across the nightly jobs. At `ffee5fa` the earlier layout would have left 17,877 of 25,405 mutants in one job. The revised layout assigns at most 632 on this source. The partition, threshold and timeout tests passed. Under concurrent load, the initial Stryker test run reached one five-second test timeout. Repeat it independently. The development and hold-out results remain 33/41 and 48/74.

- 2026-12-20 02:57 UTC • Before adding Reim’s theorem, the [explanation audit](benchmarks/discovery-explanations.md) found no errors in 199,006 entries. The [public preview](benchmarks/discovery-browser.md) completed 162 of 169 finder runs without a time stop. Across seven slower drawings and two rounds, 30 seconds finished more rankings but did not recover additional reference steps. The default remains 20 seconds per request. Public activation and validation follow.

- 2026-12-20 03:02 UTC • [ADR-0257](adr/0257-reim.md) names a checked parallelism previously hidden by the directed angle calculation. The 24 rational configurations passed exact and local checks. Repeat the archive and public checks with this rule.

- 2026-12-20 03:22 UTC • The [Reim example](adr/0257-reim.md#try-the-drawing) and the two radical configurations passed on desktop and phone, including the existing claim in the bundled drawing. The 48 development drawings still gave 33/41 eligible matches and 0/830 failed checks. [ADR-0258](adr/0258-discovery-mutation-startup.md) allows more time for collecting discovery coverage after a local startup timeout. The largest group passed the dry run. Full mutation scores come from the nightly workflow.

- 2026-12-20 03:23 UTC • The full local repeat and [CI](https://github.com/youseng/geomira/actions/runs/50567243851) passed on `408dc4d`. The [configuration label build](https://github.com/youseng/geomira/actions/runs/50571301992) passed both browser suites, verification and exports. Public activation follows the review and the checks above.

- 2026-12-20 03:23 UTC • On the [Reim build](adr/0257-reim.md) the 125 drawings with saved goals kept all 129 goal rows at the same ranks. The two versions of [2017 G2, Solution 2](https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf#page=60) each gained a folded step. In the IMO drawing this is RK parallel to AT. The full archive rerun and the hosted trial are in progress.

- 2026-12-20 03:24 UTC • W7. Enabled the two discovery actions in the public builds. Regenerated both registry guides. Verify the shipping configuration on the branch and the merge candidate.

- 2026-12-20 04:05 UTC • The full rerun includes [Reim’s theorem](adr/0257-reim.md). The [comparison with published steps](benchmarks/discovery-step-comparison.md) shows 56 gains and 6 losses since baseline. No displayed statement failed the independent checks. Five of the 169 hosted searches reached the time limit. We [replayed those five drawings twice](benchmarks/discovery-browser.md#twenty-or-thirty-seconds). At 30 seconds, eight of ten searches finished, up from three, with no extra selected steps.

- 2026-12-20 04:13 UTC • The shipping build at `58cd4d9` passed local verification and [branch CI](https://github.com/youseng/geomira/actions/runs/50575434252), including 1,429 public and 1,246 internal browser checks. All 83 export inputs behaved as expected. The hosted worker used on the 169 drawings matches this release byte for byte. The following commit changes only the evaluation reports and this log. The PR records the final verification and the checks of its merge candidate.

- 2026-12-20 05:15 UTC • The initial PR head `1a62838` passed [branch CI](https://github.com/youseng/geomira/actions/runs/50579623123) and local verification. The maintainer then requested angle converses and improvements to the solution and noise reports. [ADR-0259](adr/0259-angle-converses.md) gives tested circles and lines their own explanations and retains repeated angle premises. The development run found 33/41, 1 folded, 0 hidden and 0/798 failed audits. Next, check the solution changes and group the repeated symmetric conics.

- 2026-12-20 05:21 UTC • Rechecked the converse change with the map guard in place. In the 2006–15 development set, displayed solution steps rose from 41/71 to 45/71. Four were recovered and none lost. Saved goals held at 33/41, none hidden. Ten checked conics in 2009 G5 now share one configuration group. Next check short angle deductions and remeasure.

- 2026-12-20 05:23 UTC • [PR validation](https://github.com/youseng/geomira/actions/runs/50579645687) of the first release build at `1a62838` passed too. The merge candidate had the same tree. Rerun both workflows on the updated branch before merge.

- 2026-12-20 05:35 UTC • Tested reflections and the two possible bisectors in the new angle routes. Development goals remain 33/41 with no hidden goals and no audit failures. The timing below overlaps other checks on the same CPU. A separate run will measure speed. In 2013 G1, the independently confirmed radical-axis reading now accompanies the new collinearity in a fold. Next check projections and the remaining solutions.

- 2026-12-20 05:46 UTC • The independent soundness review found a range error in the new diameter shortcut. Both new arc controls failed first. [ADR-0266](adr/0266-diameter-arc-range.md) restricts this route to a full circle. All 16 checks passed, including a full search on both arc choices. The incomplete benchmark was discarded before any hold-out drawings.

- 2026-12-20 05:50 UTC • Before the latest ranking controls, the 76 development drawings showed 45/71 selected steps, including 14 in configurations. Eleven were hidden. First- and second-tier cards outside placement groups fell from 422 to 403. Rechecking after [ADR-0267](adr/0267-alternate-angle-order.md).

- 2026-12-20 05:59 UTC • Checkpoint at `d9b4999` after independent review. Rechecking all 76 development drawings confirmed 45/71 selected steps visible, 14 in configurations, 11 hidden, 403 initial cards outside placement groups and 0/987 failures. The 48-figure development benchmark found 33/41 eligible goals with none hidden. Repeating the paired benchmark, separate solution audit and browser timings before release.

- 2026-12-20 07:00 UTC • Local `pnpm verify` passed 7,200 tests at `d9b4999`. The [merge candidate](https://github.com/youseng/geomira/actions/runs/50588733052) passed all three suites. The corresponding [branch run](https://github.com/youseng/geomira/actions/runs/50588729348) failed a Shortlist test in public and internal Firefox while G1 was still saving. The only intervening change at `385ecb8` was to this file. The [same failure](adr/0268-wait-for-example-switch.md) reproduced under a delayed storage callback. All five repetitions passed after checking the new file name. The development repeat found 33/41 eligible goals without an independent failure. The largest discovery mutation group completed its initial coverage run, with no mutation score yet.

- 2026-12-20 07:07 UTC • The [comparison with published steps](benchmarks/discovery-step-comparison.md) shows 65 gains and 6 losses since baseline. The finder now surfaces 85/156 steps, 71 in the first ten. The [archive reading](benchmarks/discovery-readings/README.md) and the [seeded panel](benchmarks/discovery-panel-final.md) cover all changed drawings. The paired benchmark found 33/41 development and 49/74 hold-out goals, with zero independent failures. The complete tables retain failed reference checks in the denominators.

- 2026-12-20 07:55 UTC • At [`7f707d8`](https://github.com/youseng/geomira/commit/7f707d861746c9b02a48354b973dd629904c1e9a), `pnpm verify` passed all 7,200 tests locally. [Branch CI](https://github.com/youseng/geomira/actions/runs/50594110758) and the [merge candidate](https://github.com/youseng/geomira/actions/runs/50594115004) both passed verification, exports and 1,429 public and 1,246 internal browser tests after [ADR-0268](adr/0268-wait-for-example-switch.md). The next four commits changed only the reports and examples. Each development rerun on `2e20512` confirmed 33/41 eligible hits, 0 hidden and 0/759 failures. The two reruns gave identical results on every development drawing apart from the time taken. With the report browser checks sharing its CPU core, the unrestricted benchmark took 30.96 seconds on 2015 G5. On a separate core it took 13.28 seconds on that drawing and at most 14.02 seconds overall. The earlier [public browser check](benchmarks/discovery-browser.md) finished 2015 G5 in 10.05 seconds. The paired baseline and final measurements are unchanged. [PR 69](https://github.com/youseng/geomira/pull/69) records the separate checks on the report commit.

- 2026-12-20 09:16 UTC • At [`0ed32f7`](https://github.com/youseng/geomira/commit/0ed32f71809b350f02761d54a410fbd2559e9f8f), local checks and [branch CI](https://github.com/youseng/geomira/actions/runs/50599529854) passed. The [PR browser job](https://github.com/youseng/geomira/actions/runs/50599534479/job/156131143009) timed out in internal Firefox while sharing a file and editing a Write-up. Holding the first storage read open reproduced both symptoms in Chromium. [ADR-0269](adr/0269-empty-startup.md) keeps the initial drawing when recovery finds nothing. The 48 development drawings gave identical results apart from elapsed time, with 33/41 eligible matches, 0 hidden and 0/759 failed checks. [PR 69](https://github.com/youseng/geomira/pull/69) records final validation of this change.

- 2026-12-20 11:36 UTC • [PR #69](https://github.com/youseng/geomira/pull/69) merged at [`7d9ee1f`](https://github.com/youseng/geomira/commit/7d9ee1f4fad6cbfeb2f0892028cb4fc5af016e8b) with the same tree as `02075b6`. Both [branch](https://github.com/youseng/geomira/actions/runs/50606587676) and [PR](https://github.com/youseng/geomira/actions/runs/50606591369) checks passed. After the merge the [internal browser suite](https://github.com/youseng/geomira/actions/runs/50613110841/job/156173721262) drew a right triangle at B. The worker correctly excluded its undefined angle. Replaying seed `3058024150` reproduced the failed wording assertion. The two global sample counts now have separate checks. The follow-up leaves the application unchanged.

- 2026-12-20 11:40 UTC • Added two [IMO 2026 P2 exercises](discovery.md#a-movable-example-from-imo-2026-p2) outside the example sets. The free-K case reproduced the three changed verdicts on desktop and phone. The angle construction put OM = ON second in [41 searches](benchmarks/discovery-results.md#checking-the-angles-only-construction). Development still gave 33/41 eligible goals, 0 hidden and 0/759 independent failures. Timings below include contention with verification.

- 2026-12-20 13:14 UTC • The first discovery mutation runs reached the job limit in 10 groups. [ADR-0271](adr/0271-discovery-mutation-ranges.md) splits those and two other long runs by source file and line range. The new jobs selected the same 26,138 source changes. The next nightly will measure duration and detection. The development repeat found 33/41 goals, 1 folded, 0 hidden, with 0/759 independent failures.
- 2026-12-20 14:02 UTC • The public site opened and the Euler search passed on Pages. The auxiliary search mutation job timed out with 387 of 539 changes tested. Group m completed in 141 minutes with 104 cached results. We split both jobs under [ADR-0271](adr/0271-discovery-mutation-ranges.md) and will check the remaining reports. The 91 discovery jobs still cover the same 26,138 mutations. The 75% threshold and time budgets stay unchanged.
- 2026-12-20 14:49 UTC • The angle closure job reached its time limit after reporting 538/574 planned changes. Split angles at declaration boundaries and run the closure file separately. Next verify the requested beta switch in all three deliveries. The 94 discovery jobs still cover the same 26,138 mutations. The 75% threshold and time budgets stay unchanged.
- 2026-12-20 14:59 UTC • The maintainer requested an opt-in beta. Added **View → Settings → Discovery (beta)** for both searches. Local Chromium exercised the initial off state, saved settings, denied storage and closing a preview on both layouts. Both CI runs passed on the earlier `1b77539`. At `d62ba68` development remained at 33/41 with one folded, none hidden and no failures in 759 fresh checks. Next run the release and internal suites on the opt-in change and check the remaining long mutation jobs.
- 2026-12-20 15:12 UTC • The ratio-rows job hit its limit at 444 of 489. Split the two files over four jobs. With the opt-in beta at 034f33a development found 33/41 with one folded and none hidden. All 759 checks passed. Next check the remaining main jobs and verify the release builds. The 97 discovery jobs still cover the same 26,138 mutations. The 75% threshold and time budgets stay unchanged.
- 2026-12-20 15:27 UTC • The main lattice and search jobs timed out after 500 of 749 and 340 of 528. Split each into six parts. Both export jobs on 42863f2 passed. Next check the five remaining main reports and the two browser suites. The 107 discovery jobs still cover the same 26,138 mutations. The 75% threshold and time budgets stay unchanged.
- 2026-12-20 15:48 UTC • The radii job stopped at 572 of 586. Each of the three files now runs independently. At 42863f2 the clean local and GitHub verification runs passed along with both public browser suites. Next check the three remaining jobs on main and both internal browser suites. The 109 discovery jobs still cover the same 26,138 mutations. The 75% threshold and time budgets stay unchanged.
- 2026-12-20 16:11 UTC • The opt-in builds at `42863f2` passed 7,211 tests locally and on [push](https://github.com/youseng/geomira/actions/runs/50642182891) and [PR](https://github.com/youseng/geomira/actions/runs/50642189053), with another 1,456 public browser cases, 1,274 internal browser cases and 83 export checks in each CI run. Local Chromium passed 64 hosted and 64 network-off cases using the packaged app and 32 drawings. At `f373450` development still had 33/41 with one folded, none hidden and 0/759 audit failures. Next verify the final test divisions. The maintainer requested a merge once checks settle and a stop after that.
- 2026-12-20 16:25 UTC • The last job on main, precision, timed out at 460 of 565. The aggregate job reported 17 missing discovery reports. Each affected group has now been split. Complete timing and scores require the next full run on main. Next run the final clean checkout and CI suites before merging. The 112 discovery jobs still cover the same 26,138 mutations. The 75% threshold and time budgets stay unchanged.

### Done

- [ADR-0272](adr/0272-discovery-beta.md) makes both searches an opt-in beta. [Preference checks](../apps/web/test/public-discovery-beta.test.tsx) cover older workspaces and the tool index. [Run tests](../apps/web/test/discovery-beta.test.ts) cover cancellation, stale callbacks and independent internal branch work. [Browser checks](../apps/web/e2e/discovery-beta.spec.ts) cover unsolicited jobs, commands, panel and palette visibility, current verdicts, reloads, the preview and denied storage. The [worker boundary](adr/0111-public-discovery.md), algorithms, time budgets and measured example corpus stay unchanged.

- [ADR-0271](adr/0271-discovery-mutation-ranges.md) distributes discovery over 112 jobs and retains the aggregate 75% threshold. The tests check ownership of every source line and breaks between declarations or class members.

- A second test for the [radical axis](../packages/discovery/test/auxiliary-circles.test.ts) keeps a candidate when another line only crosses the axis, then drops the duplicate when the axis itself is drawn. A [projection](../packages/discovery/test/projection-alias.test.ts) must cite the incidence used to change its endpoints. The [right angle check](../packages/discovery/test/stated-conditions.test.ts) rejects a pair of different supplementary angles, including opposite angles on a circle. In a separate worktree, each new test failed on a corresponding incorrect change to the rule. All 23 tests passed on the actual code.

- The [polar test](../packages/discovery/test/auxiliary-circles.test.ts) checks that drawing the polar removes the corresponding auxiliary suggestion. The [midpoint test](../packages/discovery/test/midpoint-names.test.ts) checks that two names for the same midpoint give only one midline. The two guards were already in place. A local mutation run showed that removing either one could escape the earlier assertions.

- [Two more midpoints](benchmarks/imo-2026-p2-midpoints.geo) puts a five-point circle second at [41 positions](benchmarks/discovery-results.md#two-more-midpoints) with no saved claims. The [proof](discovery.md#find-a-step-toward-the-proof) uses two radical axes and includes the cases where P = N or Q = M. [Inspect 17 checks](benchmarks/imo-2026-p2-radical-axes.geo) in the distinct-point case.

- [Four checks](benchmarks/imo-2026-p2-four-checks.geo) keeps the original coordinates and adds the three givens as checks. [Angles only](benchmarks/imo-2026-p2-angles.geo) sets up the points without saved claims or circles. The guide explains how to find the four new circles and inspect the hidden angle step.

- [ADR-0270](adr/0270-global-sample-counts.md) • The [internal claim flow](../apps/web/e2e/flows-claims.spec.ts) exercises a fully valid run and a run with a right triangle in which H coincides with B. Both open a false counterexample.

- [ADR-0269](adr/0269-empty-startup.md) • Keep file confirmation and Source mode on empty startup. Preserve the replacement guard if a real saved drawing arrives ([startup tests](../apps/web/e2e/startup-recovery-layout.spec.ts)).

- [ADR-0260](adr/0260-central-conic.md) collects the conics through three established opposite pairs. Each six-point statement remains individually inspectable.

- [Finder reference](discovery.md) with syntax tests for 17 automatically searched and 12 manually specified claim kinds. For the maintainer’s question about IMO 2026 P2, [a separate movable worksheet](benchmarks/imo-2026-p2-movable.geo) builds K and L from the three angle conditions. The ordinary finder without goals returned NO = MO second, numerically 200/200. Each of the given angles and OM = ON also passed 50 independent draws. The contest scores still use the original numerical drawing. No product rule or benchmark definition was tailored to this example.

- [Public discovery](adr/0111-public-discovery.md) starts on request. The [release checks](../apps/web/e2e/public-release.spec.ts) and [job boundary](../apps/web/test/public-discovery.test.ts) keep the other testing jobs internal. The [browser suite](../apps/web/e2e/discovery-interface.spec.ts) exercises desktop, phone, hosted, offline and single-file delivery.

- [Reim’s theorem](adr/0257-reim.md) appears alongside Radical axis and Radical center in the configuration library. The secants must be known from the drawing. Neither parallel chord needs its own line object.

- [Configuration names](adr/0255-configuration-names.md) appear beside the tag. Each card retains its editable statement, evidence, and any limits or derivation. The explanation of the familiar theorem is omitted.

- The [Olympiad results](benchmarks/discovery-results.md) collect the [original benchmark](benchmarks/discovery-baseline.md), [new per-figure table](benchmarks/discovery-final.md), [published steps](benchmarks/discovery-solutions.md), [browser check](benchmarks/discovery-browser.md) and [simulated ratings](benchmarks/discovery-readings/README.md). The first three open cards include a useful or key result on 121 of 169 drawings. The first open card was rated trivial in nine cases.

- [Worker scheduling](adr/0254-worker-slice-scheduling.md) now uses a separate message for each slice. A search interrupted while counting candidates gives the number checked and marks the total unknown.

- [Interrupted checks](adr/0253-interrupted-confirmations.md) count completed local tests, including when a search stops in the middle of a class. Progress includes queued retries up to the test limit. The [independent review](benchmarks/discovery-review.md#interrupted-local-tests-and-offline-diagnostics) includes the original counts and the two offline audit failures.

- [Search limits](../apps/web/test/discovery-limits.test.tsx) keep actual stops visible when several search kinds share a reason. The [browser check](../apps/web/e2e/discovery-evidence.ts) covers the collapsed and expanded states.
- [Near contact](../packages/discovery/test/near-contact-motion.test.ts) and [changes of branch](../packages/discovery/test/contact-crossing.test.ts) now test a contact between samples and placements to either side, including contact points expressed as intersections.
- [Independent checks](../scripts/discovery-review/explanations.test.ts) cover the [explanation audit](adr/0252-audit-hidden-explanations.md), with direct syntactic checks for routine midpoint, radius and circle statements.

- [Shared bisectors](adr/0229-shared-angle-bisectors.md) use both arms and the turn at the common vertex. On the development drawing 2009 G8 this removes repeated alignments and brings the saved incidence to first place. [Right angles](adr/0230-stated-right-angles-and-chords.md) stated exactly by a construction enable the other chord witnesses. In 2015 G6 the cyclicity has a short explanation and the target moves from fifth to fourth.
- [Distinct contacts](adr/0227-distinct-auxiliary-points.md) distinguish a double root from a new point. [Interrupted comparisons](adr/0234-interrupted-ranking.md) now have their own disclosure. The hosted public preview at 390 × 664 reached a real time stop on two development drawings. Opening and closing both groups by keyboard exposed eight and six pending comparisons respectively, with 0/23 statement failures in the extra check.
- The [placement check](adr/0233-check-special-positions-after-reopening.md) writes and reopens the rounded drawing with each new claim. The two script test files passed all eleven cases. The [independent findings](benchmarks/discovery-review.md) include the geometry, result identity, browser and visibility checks.

- [Configuration badges](../apps/web/test/discovery-cards.test.tsx) identify centers and standard groups. [Short cyclic consequences](../packages/discovery/test/cyclic-trivia.test.ts) stay out of the result list. Separate checks cover [equal distances](../packages/discovery/test/axis-extension.test.ts), [angle order at crossings](../packages/discovery/test/bisector-crossing.test.ts) and the [orientation notation](../apps/web/test/discovery-orientation.test.tsx).
- Search can find [paired secants](../packages/discovery/test/paired-secants.test.ts), [a reflected mark and an axis intersection](../packages/discovery/test/reflected-section.test.ts) and [equal displacements reflected in a drawn line](../packages/discovery/test/displaced-edges.test.ts) with unnamed points. [Nested cuts](../packages/discovery/test/deep-cuts.test.ts) retain 1,536 fractional bits for independent checks.
- The [independent calculation](adr/0180-resolution-through-geometry.md) tracks cancellation through nested calls, with [controls](adr/0200-coordinates-and-intersection-selection.md) for coordinate copying and root selection. The [construction check](adr/0189-check-construction-preconditions.md) rejects near contacts as premises. [Term registration](adr/0197-bound-guarantee-arguments.md) reuses the argument slots of repeated guarantees. The chord, secant and convergence suites passed 67 checks.
- Special positions now recheck the [new scale](adr/0190-special-position-scale.md), [individual evidence](adr/0191-special-position-evidence.md), [original and proposed drawings](adr/0192-check-the-change.md) and [motion including rounding](adr/0193-glider-displacement.md). The focused run passed 31 tests and the additional grid-boundary case passed with both export checks.
- The [common chord normal](adr/0205-common-chord-normals.md) and [inscribed complements](adr/0206-complementary-angles.md) keep routine relations out of the main list. The five checks expected on the nine-point configuration are unchanged. [Perpendicular bisectors](adr/0182-perpendicular-bisector-radii.md) and [translations](adr/0183-translation-incidences.md) restore two more construction explanations. Both passed 48 exact drawings and controls on incorrect substitutions.

- [One radius per diameter](adr/0181-one-pedal-circle-per-diameter.md) fixes both findings about projection order in independent review. The [two new regressions](../packages/discovery/test/configuration-radii.test.ts) first returned zero results and two results, respectively. All seven checks now pass, as do eight full jobs with reversed and collapsed feet.

- [Inline angles](adr/0176-angles-with-an-unmarked-point.md) passed the [numeric and motion controls](../packages/discovery/test/auxiliary-angles.test.ts), including a true angle that must be withheld after a small motion. The directed angle and the ordinary tangent bisector appeared on their development drawings under separate tiers.
- [Reflected chords](adr/0178-reflected-chords.md) passed the [independent endpoint checks](../packages/discovery/test/auxiliary-reflection.test.ts). The combined suite at `4ca5668` passed 139 checks in 24 files.
- [Unmarked sections](adr/0168-unnamed-sections.md) passed the [projection and cut tests](../packages/discovery/test/auxiliary-sections.test.ts). [Ordering](../packages/discovery/test/auxiliary-order.test.ts) keeps unclassified incidences ahead of repeated configurations.

- [Radii and contacts](adr/0177-radii-and-contacts.md) passed [the new controls](../packages/discovery/test/configuration-radii.test.ts) and the combined configurations, auxiliary, rotation, triangle and 150-object checks. All 122 tests passed. The three expressions appeared inside configuration folds on their development drawings.

- [Additional geometric controls](adr/0179-mirrors-and-substitutions.md) at `a7a3ce7` passed all 23 tests in four files, including oblique mirrors, 48 polynomial radii with four modular draws apiece and false substitutions after inserting the equations.
- [Reflected tangencies](adr/0169-reflected-tangent-angles.md) passed 82 tests in 16 files. Three textbook angle groups in a development drawing now have short explanations. The four original bisector queries give costs 2, 11, 10 and 11.
- [Sliced ranking](adr/0170-slice-ranking.md) and the [two AA angle witnesses](../packages/discovery/test/aa-angle-evidence.test.ts) passed 178 tests in 29 files, including the unchanged 150-object first-look check. In an instrumented comparison on 2011 G7, 2012 G1, 2014 G3 and 2015 G2 the maximum time inside one ranking step fell from 113.3 to 30.6 ms. This is a diagnostic on shared CPUs.
- [Replay and group projections](adr/0175-replaying-an-existing-premise.md) passed 114 focused tests. An initial development replay of 75,294 entries found six redundant parent steps and fourteen subsets projected across the long cutoff. A repeat covering 77,945 entries found no missing or repeated steps, invalid premises, over-threshold hidden costs or contradictions on the current drawings. A subsequent run of the similarity tests found two missing angle labels after pruning. Both original checks and both orientations in the new [regression](../packages/discovery/test/aa-angle-evidence.test.ts) pass at `b203b86`.

- [Parallel chords and midpoints](adr/0173-discoveries-in-length-classes.md) passed 97 focused checks in 16 files. The [hosted phone test](../apps/web/e2e/discovery-interface.spec.ts) passed in Chromium, including the search limits, adding an observation and undoing. The parallel chord fold and the additional midpoint identification recover the two hidden goals from the W5 integration.

- [Inverse rotations and equilateral triangles](adr/0166-inverse-rotations.md) passed [56 checks](../packages/discovery/test/rotation-incidence.test.ts) in 9 files. Placing the length equations in construction closure failed the existing AA and conic-anchor guards. The tested configuration keeps both equalities available.
- [Ratios](adr/0112-ratio-chasing.md) integrated at `403873a`. The [replay](../packages/discovery/test/ratio-replay.test.ts) and [precision](../packages/discovery/test/ratio-precision.test.ts) checks cover exact factors, source validity and uncertain contacts. The worker passed the full suite unchanged after an isolated renderer timeout. See the separate entries for each theorem below.

- [Embedded midpoints](adr/0165-embedded-midpoints.md) and the parallel through a midpoint passed [37 checks](../packages/discovery/test/midpoint-definitions.test.ts) in 7 files. [Search limits](adr/0154-visible-search-limits.md) passed the finder and panel [tests](../apps/web/test/discovery-limits.test.tsx) in a 56-test run.
- [Symmetry axes](adr/0163-axes-of-isosceles-triangles.md) passed [123 tests](../packages/discovery/test/axis-witness.test.ts) in 17 files. The line of two equidistant points now explains five previously displayed midpoint statements across four development drawings.
- [Diameter angles](adr/0156-angles-on-diameters.md) passed [164 checks](../packages/discovery/test/thales-directions.test.ts) in 22 files, including both forms of the circle definition, the unmarked center and inspection.
- [Unnamed nine-point radii](adr/0151-unnamed-nine-point-radii.md) recover the independent step in 2009 G6 inside the nine-point fold. The [focused run](../packages/discovery/test/ninepoint-auxiliary.test.ts) passed 243 tests.

- [Signed power](adr/0155-signed-secant-product.md) explains both tangencies in a geometric mean construction. All 59 focused tests passed, including the [opposite-ray control](../packages/discovery/test/secant-contact.test.ts). A full-budget development replay gave costs 5 and 7 on the two carrier forms, down from 26 on the full line.
- [Convergent expressions](adr/0161-convergent-arithmetic.md) with an unresolved nonzero displacement cannot supply a tested equality. The [new cases](../packages/discovery/test/precision-convergence.test.ts) include both a cubic recurrence and reciprocal averaging. The focused run passed 121 tests, and all eight cases passed after adding the final extremum check.
- [Orientation and incidence checks](adr/0160-reliable-orientations.md) passed alongside [270 tests](../packages/discovery/test/angle-orientation.test.ts) in 44 files, including anonymous terms, narrow crossings and cancellation inside an expression.
- [Projective transport](adr/0159-projective-point-ratios.md) now requires the collinear preimage for a point ratio. The [map controls](../packages/discovery/test/projective-ratios.test.ts) and [resolution checks](../packages/discovery/test/interval-loss.test.ts) of [ADR-0158](adr/0158-resolution-of-intermediate-values.md) passed in the 87-test focused run.
- [Circle-center and contact probes](adr/0147-chords-and-lengths.md) recovered two more development solution steps. [Grouped placements](adr/0148-placements.md) passed the [390 × 664 keyboard, add and undo flow](../apps/web/e2e/discovery-evidence.ts) in Chromium.

- The [common chord](adr/0147-chords-and-lengths.md) and [shared meetings](adr/0152-shared-intersections.md) changes give a short incidence explanation for alternate forms. The unchanged [closure tests](../packages/discovery/test/closure.test.ts) caught the centroid being consumed by a point merge. Restricting line crossings to intersection terms and recorded pencils preserves the separate identification. 105 focused crossing and ranking checks passed, plus 17 chord and inline tests.
- A [central normalization](adr/0153-central-map.md) made five joins across a conic layer look like findings. The [new checks](../packages/discovery/test/central-map.test.ts) cover 48 exact cases, a wrong image, a fixed point, a different projectivity and a shear. The original conic tests pass.
- [Reflection of a line](adr/0146-reflected-lines.md) now explains the unmarked finite crossing and carries known fixed points to reflected lines and circles. All 64 focused checks passed. The [regressions](../packages/discovery/test/reflected-lines.test.ts) include 60 seeded image figures and 64 crossings over Q. In default-budget development replays the repeated turn in 2007 G8 and the three mirror concurrences in 2011 G8 moved to the inspector.
- [Contact from the center distance](adr/0145-radius-contact.md) explains both selected ends of a common diameter, with the correct nearer or farther branch on each circle. All 34 focused checks and then 22 checks including the [expanded tests](../packages/discovery/test/radius-contact.test.ts) passed. A default-budget replay on 2006 G6 lists both contact incidences under construction. In 2011 G4 the three reported tangencies all have short routes while the nontrivial length equality remains in tier 1.
- [Repeated motion checks](adr/0143-rechecking-motions.md) reuse the claim structure between placements. The [fresh evaluations](../packages/claims/test/positions.test.ts) include a glider support that disappears, reverse traversal and a branch switch. The [normal-form comparisons](../packages/num/test/rational-geometry.test.ts) check arithmetic on common geometry inputs. All 158 checks across the claims and discovery suites and 275 across numerical and 150-object checks passed. Targeted type checks and lint passed.
- [Class endpoint order](adr/0142-hidden-members-of-standard-groups.md) handles different sources of a segment. The ratio branch reproduced a reversal on the unchanged [incenter–excenter test](../packages/discovery/test/trivial-facts.test.ts). The new [isolated reproduction](../packages/discovery/test/standard-groups.test.ts) failed on the original grouping and now passes in both insertion orders. All six group checks passed.
- [Power and contact](adr/0144-power-and-contact.md) explain tangency on an axis of equal power and transfer an actual tangent length to a known point on its circle. All 41 focused tests passed, including [exact examples, required hypotheses and degenerate cases](../packages/discovery/test/power-contact.test.ts).
- [Standard group construction entries](adr/0142-hidden-members-of-standard-groups.md) require a short route for the entire unit and every stored part. The [group tests](../packages/discovery/test/standard-groups.test.ts) reproduce the earlier shortcut. All 29 focused tests passed.
- [Desargues correspondence](adr/0138-desargues.md) now requires a second base triangle or three vertices constructed directly from the center and the corresponding first vertices. The [counterexample](../packages/discovery/test/desargues.test.ts) recreates the excess matches reported by GitHub at `bc93f35`. All 12 Desargues and [projective](../packages/discovery/test/projective-facts.test.ts) tests passed without changing the quadrilateral assertions.
- [Inspection by name or relation](adr/0140-inspect-by-object.md) reaches construction and consequence entries across closed groups and pages. All 13 [filter](../apps/web/test/discovery-filter.test.ts) and [inspection](../apps/web/test/discovery-inspection.test.ts) tests passed. The internal build passed all eight hosted and offline Chromium [interface checks](../apps/web/e2e/discovery-interface.spec.ts) on desktop and phone.
- [Drawn edges](adr/0141-drawn-edges.md) take precedence over auxiliary points on the same join. The [regressions](../packages/discovery/test/joins.test.ts) cover nonisolated meets, redundant midpoint proposals and substitutions on internal bisectors. The supplementary search found the published 2007 G8 concurrence at the default budget. All 67 focused tests passed, followed by all four edge tests with the ray cases included.
- [Desargues](adr/0138-desargues.md) now covers all three unnamed side intersections. The [tests](../packages/discovery/test/desargues.test.ts) include 80 seeded cases and an accidental alignment. All 26 focused checks passed. The separate development run now finds the corresponding published step in the alternative solution for 2014 G2 with the ordinary 200-sample setting.
- [Strict interior witnesses](adr/0139-order-on-segments.md) now explain incircle contacts, internal angle bisectors, crossings of interior cevians and points within chords. The [tests](../packages/discovery/test/interior.test.ts) cover 120 seeded triangles, unavailable hypotheses and required parents. All 51 focused tests passed, including the page-fallback gate.
- CI at `46ca656` found a longer route after a carrier merge (6,752/6,753 passed). Retaining the original [two-anchor witness](adr/0128-translated-marks.md) restored the two-step midpoint derivation. All 21 focused checks passed, including [48 exact variations](../packages/discovery/test/carrier-cost.test.ts) and the unchanged [inline regression](../packages/discovery/test/inline-rules.test.ts).
- [Equality routes](adr/0137-equality-routes.md) account for transitivity and preserve the short members of a class when budget runs out. All 72 focused tests passed, including [the new cases](../packages/discovery/test/class-route.test.ts) and the unchanged page-fallback gate. In a development replay before the final partial-class pass, 72,852 listed or derived entries from 76 drawings (seed 12035, 60 tests, 10 draws) had ordered inputs, supplied parents, matching outputs and a true current-figure check. This is a diagnostic separate from the independent perturbation audit.
- [Translated marks](adr/0128-translated-marks.md) use the same displacement whether the transformation was saved or applied directly. [Tests](../packages/discovery/test/translation-directions.test.ts) cover 96 variations and adverse placements. All 80 focused checks passed.
- [Conditional positions](adr/0130-selected-points.md) now have an independent enclosure for saved ranges, full turns and finite nearest solutions. The [tests](../packages/discovery/test/condition-precision.test.ts) include both sides of the tie band and true and nearly tangent cases. The 87 focused tests passed, including the 150-object test.
- A [fresh offline navigation](adr/0136-empty-claims-and-offline.md) and [example switching](../apps/web/e2e/shortlist.spec.ts) passed in Chromium. All eight desktop and phone [discovery flows](../apps/web/e2e/discovery-interface.spec.ts) on hosted and offline builds passed, including the configuration label in both states.

- The [configuration label](adr/0135-configuration-tags.md) appears even on a folded nine-point circle. The [card tests](../apps/web/test/discovery-cards.test.tsx) and [opposite-angle controls](../packages/discovery/test/cyclic-trivia.test.ts) passed with 41 focused tests.

- [Points at infinity](adr/0134-constructed-ideal-points.md) need a direction or midpoint witness. The [projective regressions](../packages/discovery/test/ideal-premise.test.ts) passed in a group of 30 focused checks.

- [Inconclusive outcomes](adr/0129-require-a-resolved-interval-check.md) are withheld. The [boundary tests](../packages/discovery/test/precision-boundaries.test.ts) include 18 adverse cases and four controls, with 60 focused tests green. Both directions of the [pencil rule](adr/0133-pencils-and-section-points.md) now require a proper section. [The tests](../packages/discovery/test/pencil-guards.test.ts) cover two false transfers and 36 configurations with both transfers valid.

- The [anchor tests](../packages/discovery/test/conic-anchors.test.ts) caught a false identification from reordering points on a conic. [ADR-0132](adr/0132-conic-anchors.md) also separates independently movable gliders. All 20 focused tests passed.

- The [implicit branch checks](../packages/discovery/test/branch-inputs.test.ts) for unsigned rotations and clamped gliders failed before [ADR-0131](adr/0131-motion-for-every-checked-link.md). The revision passed 46 focused tests including the unchanged 150-object budget.

- [Stated conditions](../packages/discovery/test/stated-conditions.test.ts) and [tangent bisectors](../packages/discovery/test/tangent-bisector.test.ts) have [derivations](adr/0125-tangencies-and-stated-conditions.md) with mirrored and degenerate cases. [Center evaluation](../packages/kernel/test/kimberling-interval.test.ts) extends the [interval calculation](adr/0126-kimberling-intervals.md) across X(1)–X(200).

- The [interval screen](adr/0124-interval-screen.md) vetoes near coincidences in [ten examples](../scripts/discovery-benchmark/near-coincidences.test.ts), including two displaced Kimberling centers, a base point off a tangent circle, close radii and a rotation just beyond 60°. The [field](../packages/num/test/interval-field.test.ts) and [claim checks](../packages/discovery/test/precision.test.ts) cover rounding, orders, selectors and singularities. The unchanged [large figure gate](../apps/web/test/find-fairness-150.test.ts) caught the need to enclose a fourth conic intersection conditionally. The fix and the other 90 focused cases passed together.

- The [contact](../packages/discovery/test/contact-witness.test.ts), [symmetry](../packages/discovery/test/symmetry-witness.test.ts), [translation and rotation](../packages/discovery/test/similarity-carriers.test.ts) rules and [class summaries](../apps/web/test/discovery-class-focus.test.tsx) address the first development review. [Partition tests](../packages/discovery/test/class-focus.test.ts) cover all three kinds of equality class.

- [Replayable costs](../packages/discovery/test/provenance-replay.test.ts), [class witnesses](../packages/discovery/test/class-explanation.test.ts), [short angle routes](../packages/discovery/test/circle-paths.test.ts), [range evidence](../packages/discovery/test/hosted-conditions.test.ts), [ranked tiers](../packages/discovery/test/tier-order.test.ts), [standard groups](../packages/discovery/test/fold-order.test.ts) and [rechecked hidden statements](../packages/discovery/test/inspection.test.ts) connect the construction to the displayed result.

- [Slider probes](../packages/discovery/test/slider-challenges.test.ts) guard against a change of branch across the allowed interval. [Result cards](../apps/web/test/discovery-carriers.test.tsx) explain supporting lines and circles and the convention for harmonic points.

- [Grouped cards](../apps/web/test/discovery-cards.test.tsx), [derivations](../apps/web/test/discovery-derivation.test.tsx), [inspection](../apps/web/test/discovery-inspection.test.ts) and [actions](../apps/web/test/discovery-actions.test.tsx) passed on the worker branch. Combined browser checks continue.
- [Implicit selectors](../packages/discovery/test/branch-conditions.test.ts) cover an isolated solution whose nearest root can change despite 200 local successes.
- The [extended review](benchmarks/discovery-solution-protocol.md) has a [frozen catalogue](benchmarks/solution-steps.json) of 169 readings at `1288670`, selected without access to finder results. Of 162 expressions, 156 are searched, 157 evaluate true here and five have placement discrepancies. Seven drawings have a source step only. The [review tests](../scripts/discovery-review/review.test.ts) check the separate scoring and audit.

- [Coordinated input challenges](../packages/discovery/test/challenges.test.ts) and the [circular order regression](../packages/discovery/test/branch-joint.test.ts) add a veto for motion of several points at once.
- The [affine identities](../packages/discovery/test/affine.test.ts) and [guards](../packages/discovery/test/affine-guards.test.ts) passed 14 tests, with 6,296 tests green in the worker branch.
- [Discovery controls](../apps/web/test/discovery-controls.test.tsx), [commands](../apps/web/test/discovery-commands.test.tsx), [job admission](../apps/web/test/discovery-capability.test.ts) and [browser coverage](../apps/web/e2e/discovery-interface.spec.ts) passed worker verification (6,321 tests including repository checks, plus Chromium browser trials).

- [Request identity](../apps/web/test/discovery-runs.test.ts) and [editor actions](../apps/web/test/discovery-actions.test.tsx), with [browser coverage](../apps/web/e2e/flows-discovery.spec.ts). Stale claims and assumptions invalidate results and pending callbacks.
- [Recognition](../packages/discovery/test/recognition.test.ts), [caps](../packages/discovery/test/recognition-budget.test.ts) and the library entries below are verified in their own branches.
- [Ordinary angle branch](../packages/discovery/test/branch-glider.test.ts) and [each sampling chart](../packages/discovery/test/challenges.test.ts). A synthetic two-circle example had 200 exact local successes and a false nearby drawing.

- Displayed links checked exactly as written and screened on nearby drawings ([confirmation](../packages/discovery/test/confirmation.test.ts), [nearby](../packages/discovery/test/nearby.test.ts)). The nearest-intersection regression reproduces the initial audit failure on a synthetic document.
- Complete paged results and checked inspection ([lists](../packages/discovery/test/lists.test.ts), [inspection](../packages/discovery/test/inspection.test.ts)). Inline arguments round-trip through [Add as claim](../packages/editor/test/discovery-inline.test.ts).
- [Recognition confirmations](../packages/discovery/test/identify.test.ts), [attribution](../packages/discovery/test/standard-groups.test.ts), [class identity](../packages/discovery/test/group-identity.test.ts) and [auxiliary constructions](../packages/discovery/test/auxiliary.test.ts) have focused coverage. They enter the search in the integration step.
- [Benchmark](benchmarks/discovery-metrics.md) and [harness tests](../scripts/discovery-benchmark/benchmark.test.ts), including ADR-0065's unequal fixed radii in a drawing with a far point.

- The [position audit](benchmarks/discovery-positions.md) ran 4,002 targets. The 335 rounded placements on 99 drawings each reopened with their assumptions intact. All 944 relations, including companion claims, passed on the new placements and were false on the originals. [ADR-0233](adr/0233-check-special-positions-after-reopening.md) keeps this separate from the motion audit.
- [Interval products](adr/0235-interval-products.md) matched all four corners before and after the change. A combined run of interval and geometric controls passed all 63 tests. The [web job](adr/0236-browser-job-budget.md) at `c8aa4a1` passed the public matrix and ran out of time in the internal suite. The next attempt allows 90 minutes for both matrices together, leaving every individual limit in force.

- [Interleaved searches](adr/0237-check-configurations-during-the-long-scan.md) give configurations a chance to finish during long angle scans. The 169-drawing solution report, upper-tier cards and their display metadata were byte-for-byte identical at `6c0f549` and `fcb742b` for completed jobs. [Configuration labels](adr/0238-configuration-contrast.md) now meet the text contrast requirement in both themes.
- Kept [independent inputs](adr/0244-ambiguous-free-expressions.md) distinct in the new segment and bisector shortcuts. [Cancellation](adr/0245-worker-startup-cancellation.md) survives worker startup failure. [Special positions](adr/0246-report-shortlisted-candidates.md) reports the shortlist and confirmed counts separately, with the actual run limits.

### Standard entries for maintainer review

The 49 entries below propose candidates, explain relations or group related findings. The finder checks each candidate before displaying it. The decisions on [triangle entries](adr/0109-standard-triangle-configurations.md) and [other configurations](adr/0113-general-configurations.md) give the original hypotheses and arguments. Each row links to tests and, where applicable, subsequent decisions. The statements also apply to cyclic permutations of the indicated vertices.

| Entry                             | Statement on a nondegenerate configuration                                                                                                                                                                                                                  | Tests                                                                                                                                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Euler line                        | Distinct O, G, H, N are collinear. GH = 2 OG, OH = 3 OG, ON = NH, OG = 2 GN, GH = 4 GN.                                                                                                                                                                     | [Euler](../packages/discovery/test/triangle-library-euler.test.ts)                                                                                                                                                                    |
| Medians                           | If M is the midpoint of BC, AG = 2 GM.                                                                                                                                                                                                                      | [Euler](../packages/discovery/test/triangle-library-euler.test.ts)                                                                                                                                                                    |
| Orthocenter and circumcenter      | AH = 2 OM for M the midpoint of BC. Away from right triangles, H and O are isogonal conjugates.                                                                                                                                                             | [Euler](../packages/discovery/test/triangle-library-euler.test.ts)                                                                                                                                                                    |
| Antipode via two joins            | In a proper ABC with A, O and H noncollinear, the meet of AO with the line joining H to the midpoint of BC lies on (ABC).                                                                                                                                   | [Antipode](../packages/discovery/test/antipode.test.ts)                                                                                                                                                                               |
| Reflections of H                  | The reflections in BC and in its midpoint lie on the circumcircle. The midpoint reflection is the antipode of A.                                                                                                                                            | [Euler](../packages/discovery/test/triangle-library-euler.test.ts)                                                                                                                                                                    |
| Nine-point circle                 | The side midpoints, altitude feet and midpoints of AH, BH, CH lie on the circle with center N and radius R/2. Each pair of opposite midpoints forms a diameter.                                                                                             | [Nine-point](../packages/discovery/test/triangle-library-nine.test.ts)                                                                                                                                                                |
| Orthic triangle                   | With altitude feet D, E, F forming a proper triangle, ∡EDA = ∡ADF modulo 180°. H lies on AD.                                                                                                                                                                | [Orthic](../packages/discovery/test/triangle-library-orthic.test.ts)                                                                                                                                                                  |
| Incenter–excenter lemma           | The midpoint M of arc BC excluding A is the midpoint of I and the A-excenter, equidistant from both and from B, C. The complementary midpoint satisfies the analogous statement with the B- and C-excenters.                                                | [Excentral](../packages/discovery/test/triangle-library-excentral.test.ts)                                                                                                                                                            |
| Excentral triangle                | The internal and external bisectors are perpendicular. ABC is the orthic triangle of the excenters with orthocenter I. B and C lie on both diameter circles from the preceding row.                                                                         | [Excentral](../packages/discovery/test/triangle-library-excentral.test.ts)                                                                                                                                                            |
| Power and contact                 | Given a tangent PX to a and X on b, equal powers at P give a second contact. The powers may agree through a common chord of b with a third circle. PY = PX with Y on a also gives a tangent.                                                                | [Power](../packages/discovery/test/power-contact.test.ts)                                                                                                                                                                             |
| Signed secant product             | A and B lie on a line through O. The circle with radius √(OA · OB) and center O meets a second line through O at P and Q. If (ABP) and (ABQ) have distinct centers, that second line is tangent at P and Q.                                                 | [Tests](../packages/discovery/test/secant-contact.test.ts)                                                                                                                                                                            |
| Shared radius line                | Two distinct circles through a known point on the line of their centers are tangent there. A perpendicular foot on a known tangent can supply a common point.                                                                                               | [Unnamed centers](../packages/discovery/test/shared-contact.test.ts)                                                                                                                                                                  |
| Tangent bisectors                 | Two distinct tangents through P to a circle centered at O are exchanged by reflection across OP. One tangent and this reflection also give the other.                                                                                                       | [Bisectors](../packages/discovery/test/tangent-bisector.test.ts)                                                                                                                                                                      |
| Equal tangents                    | Two distinct contacts from a vertex to the same incircle or excircle give equal lengths, including on extensions.                                                                                                                                           | [Tangents](../packages/discovery/test/triangle-library-tangents.test.ts)                                                                                                                                                              |
| Symmedians                        | The finite meet of the circumcircle tangents at B and C lies on the A-symmedian, the isogonal image of the A-median.                                                                                                                                        | [Symmedians](../packages/discovery/test/triangle-library-symmedians.test.ts)                                                                                                                                                          |
| Simson                            | The three distinct feet of a fourth circumcircle point on the side lines are collinear.                                                                                                                                                                     | [Simson](../packages/discovery/test/configuration-library-simson.test.ts)                                                                                                                                                             |
| Miquel                            | D, E, F on BC, CA, AB and M on (AEF) and (BFD) imply M on (CDE) for seven distinct points and proper corner triangles.                                                                                                                                      | [Miquel](../packages/discovery/test/configuration-library-miquel.test.ts) and [additional side triangles](../packages/discovery/test/miquel-corner.test.ts) under [ADR-0186](adr/0186-miquel-corners.md)                              |
| Reim’s theorem                    | Circles U,V,A,C and U,V,B,D, with U,A,B and V,C,D collinear and six distinct marks, give AC parallel to BD.                                                                                                                                                 | [Chords and secants](../packages/discovery/test/reim.test.ts) under [ADR-0257](adr/0257-reim.md)                                                                                                                                      |
| Radical axis                      | Common points of two nonconcentric circles lie on their radical axis. Two such points determine the axis perpendicular to the line of centers.                                                                                                              | [Axis](../packages/discovery/test/configuration-library-radical-axis.test.ts) • [third point](../packages/discovery/test/discovered-axis.test.ts) • [ADR-0263](adr/0263-discovered-axis.md)                                           |
| Radical center                    | For three circles with noncollinear centers, the three radical axes concur. The meet of two lies on the third.                                                                                                                                              | [Center](../packages/discovery/test/configuration-library-radical-center.test.ts)                                                                                                                                                     |
| Desargues                         | In two proper perspective triangles with a finite center off the sides, the three distinct finite intersections of corresponding side lines are collinear.                                                                                                  | [Tests](../packages/discovery/test/desargues.test.ts)                                                                                                                                                                                 |
| Direct spiral similarity          | The similarity centered at S sends A, B to C, D. For X the meet of AC and BD, S lies on (XAB) and (XCD), requiring six distinct finite points and both proper circles. The companion pairing exchanges B and C.                                             | [Spiral](../packages/discovery/test/configuration-library-spiral.test.ts)                                                                                                                                                             |
| Right angle in a semicircle       | A point on a circle distinct from both ends of a known diameter sees it at a right angle.                                                                                                                                                                   | [Diameter](../packages/discovery/test/thales-directions.test.ts)                                                                                                                                                                      |
| Isosceles symmetry                | In a proper triangle XOY with equal legs at O, its internal bisector line is the equidistance locus of X and Y. The locus passes through the midpoint of XY.                                                                                                | [Axes](../packages/discovery/test/axis-witness.test.ts)                                                                                                                                                                               |
| Midline                           | A line through the midpoint of XT parallel to TY contains the midpoint of XY.                                                                                                                                                                               | [Midpoints](../packages/discovery/test/midpoint-definitions.test.ts)                                                                                                                                                                  |
| Inverse rotations                 | For rotations with a common center and opposite turns, P lies on a rotated line or circle exactly when its inverse image lies on the original carrier.                                                                                                      | [Rotations](../packages/discovery/test/rotation-incidence.test.ts)                                                                                                                                                                    |
| Equilateral triangle              | A sixth of a turn about O takes X to Y. For a proper triangle OXY, XY = OX = OY, shown as a checked configuration.                                                                                                                                          | [Sixth turn](../packages/discovery/test/rotation-incidence.test.ts)                                                                                                                                                                   |
| Ratio chasing                     | Positive lengths with a known scale, a similarity, two secants, a cevian on a bisector or corresponding angles of two distinct triangles supply exact multiplicative equations.                                                                             | [Scale](../packages/discovery/test/ratio-scale.test.ts), [powers](../packages/discovery/test/ratio-circle.test.ts), [bisectors](../packages/discovery/test/ratio-bisector.test.ts), [AA](../packages/discovery/test/ratio-aa.test.ts) |
| Parallel chords                   | For parallel chords XY and UV on a common circle, XU = YV and XV = YU. Either finite meeting of the reflected joins is equidistant from X and Y and from U and V.                                                                                           | [ADR-0173](adr/0173-discoveries-in-length-classes.md) • [checks](../packages/discovery/test/parallel-chords.test.ts)                                                                                                                  |
| Bisectors at a reflected tangent  | If l and n are tangent to the same circle with center O, reflecting l in OP through a common point P gives a third tangent m. At the finite intersection Q of m and n, OQ bisects their directions.                                                         | [ADR-0169](adr/0169-reflected-tangent-angles.md) • [checks](../packages/discovery/test/reflected-bisectors.test.ts)                                                                                                                   |
| Pedal circle                      | If U and V are feet from P on lines through A and the four marks are distinct, AP is twice the circumradius of UAV.                                                                                                                                         | [ADR-0177](adr/0177-radii-and-contacts.md) • [checks](../packages/discovery/test/configuration-radii.test.ts)                                                                                                                         |
| Equilateral radii                 | In a triangle constructed by a sixth turn, the circumradius is twice the inradius.                                                                                                                                                                          | [ADR-0177](adr/0177-radii-and-contacts.md) • [checks](../packages/discovery/test/configuration-radii.test.ts)                                                                                                                         |
| Incircle and excircle contacts    | On AB, the distance from incircle contact D to the contact of the A-excircle is BC. Report the equality to a known copy of BC at D.                                                                                                                         | [ADR-0177](adr/0177-radii-and-contacts.md) • [checks](../packages/discovery/test/configuration-radii.test.ts)                                                                                                                         |
| Reflected chord                   | Given B and T on the circle with center O and OM perpendicular to MT, O is the circumcenter of B, T and the reflection of T through M when that triangle is proper.                                                                                         | [ADR-0178](adr/0178-reflected-chords.md) • [checks](../packages/discovery/test/auxiliary-reflection.test.ts)                                                                                                                          |
| Tangent and diameter              | From a tangent point, the chord to the nearer end of a diameter through the source bisects the angle between the tangent ray and the perpendicular to the diameter.                                                                                         | [ADR-0176](adr/0176-angles-with-an-unmarked-point.md) • [checks](../packages/discovery/test/auxiliary-angles.test.ts)                                                                                                                 |
| Concentric tangencies             | Two tangent pairs to the same inner circle from distinct points of a concentric outer circle subtend equal ordinary angles when their rays have matching orientations. [ADR-0211](adr/0211-tangent-angles-between-concentric-circles.md)                    | [All ray orientations](../packages/discovery/test/concentric-tangents.test.ts)                                                                                                                                                        |
| Transfer of tangency              | For five distinct marks, suppose distinct (ADP) and (BCP) are tangent at P and proper (ABP), (CDP) have a second common point Q distinct from the five. Then proper distinct (ADQ) and (BCQ) are tangent at Q. [ADR-0226](adr/0226-transfer-of-tangency.md) | [Two pairings and both kinds of contact](../packages/discovery/test/contact-transfer.test.ts)                                                                                                                                         |
| Shared bisectors                  | With a common vertex and the same two side lines, the choice of the same bisector depends on arm directions and the internal or external choice.                                                                                                            | [ADR-0229](adr/0229-shared-angle-bisectors.md) • [checks](../packages/discovery/test/shared-bisectors.test.ts)                                                                                                                        |
| Stated right angle and cyclicity  | An isolated point selected by an exact 90° condition supplies perpendicular directions. Any complementary pair of chords with the required directed angle equality can show that four distinct, noncollinear marks lie on a circle.                         | [ADR-0230](adr/0230-stated-right-angles-and-chords.md) • [checks](../packages/discovery/test/stated-conditions.test.ts)                                                                                                               |
| Half a symmetric segment          | If XY and AB are equal by symmetry and M bisects XY, then AB is twice XM and twice YM.                                                                                                                                                                      | [ADR-0241](adr/0241-halves-of-symmetric-segments.md) • [checks](../packages/discovery/test/symmetric-halves.test.ts)                                                                                                                  |
| Nested bisectors                  | When OP bisects AOB, and OX and OY bisect the adjoining angles AOP and POB, OP bisects XOY on the tested ray branch.                                                                                                                                        | [ADR-0242](adr/0242-bisectors-of-halves.md) • [checks](../packages/discovery/test/bisect-halves.test.ts)                                                                                                                              |
| Reflected arms                    | Reflection of two supporting lines across OP gives an internal bisector of XOY only with compatible ray orientations.                                                                                                                                       | [ADR-0243](adr/0243-reflected-arms.md) • [checks](../packages/discovery/test/bisect-halves.test.ts)                                                                                                                                   |
| Polar chord                       | If tangents from P meet a circle at distinct X and Y, the line XY is the polar of P.                                                                                                                                                                        | [ADR-0247](adr/0247-chords-and-shared-contacts.md) • [checks](../packages/discovery/test/contact-chord.test.ts)                                                                                                                       |
| Common contact                    | The common tangent at the shared contact of two circles with distinct centers is their radical axis.                                                                                                                                                        | [ADR-0247](adr/0247-chords-and-shared-contacts.md) • [checks](../packages/discovery/test/contact-chord.test.ts)                                                                                                                       |
| Perpendicular foot                | A projection on the same line gives the same foot. A known crossing on a circle between lines through opposite ends of a diameter gives the foot on either line away from the diameter endpoints.                                                           | [ADR-0248](adr/0248-alternate-names-for-one-foot.md) • [checks](../packages/discovery/test/projection-alias.test.ts)                                                                                                                  |
| Centrally symmetric conic         | Six distinct points, no three collinear, in three disjoint pairs with a common midpoint lie on a conic.                                                                                                                                                     | [ADR-0260](adr/0260-central-conic.md) • [checks](../packages/discovery/test/central-conic.test.ts)                                                                                                                                    |
| Reflection in the line of centers | Both centers and every known point on their line are equidistant from the ends of a nonzero common chord. The base angles agree.                                                                                                                            | [ADR-0261](adr/0261-axis-angles.md) • [checks](../packages/discovery/test/chord-reflection.test.ts)                                                                                                                                   |
| Doubled angles                    | A doubled difference or sum divisible by 180° gives a multiple of 90°. A nonzero cosine excludes the odd multiples.                                                                                                                                         | [ADR-0262](adr/0262-doubled-angles.md) • [checks](../packages/discovery/test/doubled-angles.test.ts)                                                                                                                                  |
| Diameter and projection           | Perpendicular lines through the two ends of a diameter meet on the supporting circle. An arc needs separate range evidence.                                                                                                                                 | [ADR-0264](adr/0264-foot-on-a-diameter-circle.md) • [checks](../packages/discovery/test/diameter-foot.test.ts)                                                                                                                        |

### Independent checks

Two more independent readers reviewed the changes from `1a62838`. The soundness reader tried 402,726 synthetic angle queries, 8,400 projection probes, 540 conic classifications and 336 measurement cases. They found a false explanation for arc membership. The ordinary screen rejected the wrong half, but a real range condition could be hidden. They confirmed the [range fix](adr/0266-diameter-arc-range.md) on both orientations. The rules reader found duplicate parallels, a budget priority issue, a test that only rotated one supposed mirror and a stale count. The [parallel changes](adr/0267-alternate-angle-order.md) include both orientations and full searches. The library inventory now covers proposals, explanations and groups.

The [final benchmark](benchmarks/discovery-results.md) and [solution review](benchmarks/discovery-solutions.md) include both Reim’s theorem and angle converses. The finder surfaced **85/156** eligible steps, up from 26. Of these, 71 appeared in the first ten results. The earlier Shortlists contributed 45/71, the recent Shortlists 30/69 and the IMO drawings 10/16. Counting [distinct problems](benchmarks/discovery-coverage.md#counting-each-problem-once) gives 75/141. Two gains come from the same solution in different notation. In [2017 G2, Solution 2](https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf#page=60) the step is RJ parallel to AR′. The IMO drawing uses RK parallel to AT.

All 2,628 displayed links passed on the current drawing and 50 fresh placements each. The [additional interval check](benchmarks/discovery-solutions.md#second-check-of-displayed-links) found 134,000 compatible cases, 28 unavailable or undefined and no conflicts. The [explanation audit](benchmarks/discovery-explanations.md) checked 201,198 entries and found all 1,861 explicit supplementary-angle pairs on known cyclic quadrilaterals hidden. In the reverse direction, the finder now lists the circles needed in [2008 G2 and 2015 G1](benchmarks/discovery-results.md#trivial-claims-and-configurations).

The [condition table](benchmarks/discovery-by-kind.md) includes one sample for each automatic search. All 17 opened and displayed the indicated statement on desktop and phone. [Two other drawings](discovery.md#other-claims-you-can-write) cover the 12 manual claim types. All six checks in each passed at the supplied position and on 50 fresh placements. Changing one ratio or the order of two vertices changed just the expected result. Undo restored it without starting a discovery job.

The [tool guarantee check](benchmarks/discovery-guarantees.md) compared all 2,105 links in tiers 1 and 2 with 6,089 direct statements from registered tool signatures. There were no exact repeats in the 1,251 open links or 74 placement folds. Two were in the details of larger classes. The [source check](benchmarks/discovery-coverage.md) located all 168 booklet citations in the correct problem sections. IMO 2026 P2 has a separate source.

The [simulated medalist panel](benchmarks/discovery-panel.md) used the frozen seed 41207 at `0718c4d`. Its independent reader saw only the 20 numbered sources and up to ten ordered units in each. The 149 ratings were 63 trivial, 30 standard, 35 useful and 21 key. Among tiers 1 and 2 the reader rated 44 trivial and 25 standard. The report lists all those statements, 50 routine links in mixed classes and the other ratings. These are subjective judgments. The [point identification change](adr/0215-group-identifications-of-one-point.md) labels every recognition as **Configuration** and lists all names for adjacent readings of a point in one heading.

An independent geometry reviewer at `bbc81e3` checked [nine-point radii](adr/0151-unnamed-nine-point-radii.md), [signed power](adr/0155-signed-secant-product.md), [diameter angles](adr/0156-angles-on-diameters.md), [axes](adr/0163-axes-of-isosceles-triangles.md), [parallel midlines](adr/0165-embedded-midpoints.md), [rotations](adr/0166-inverse-rotations.md) and [parallel chords](adr/0173-discoveries-in-length-classes.md). No false implication was found. The reviewer checked 288 oblique positive and 288 negative tangencies, 96 radii over Q and modulo primes, 240 equilateral conclusions and 708 parallel-chord conclusions. No false substitutions were explained among 1,728 radius, 5,200 equilateral and 2,832 chord controls. Two gaps in the committed checks led to [additional tests](adr/0179-mirrors-and-substitutions.md).

Two independent mathematical reviews used synthetic inputs. The first attacked nearby radii, scale, almost-exact rotations, centers and tangencies. The [permanent regressions](../scripts/discovery-benchmark/near-coincidences.test.ts) now pass. A second review at `37bd60b` found a reordered conic parameter hiding a true fact, a pencil transferring across a section through its vertex, loss of precision at large coordinates, missing enclosures, two branch changes after 200 local successes and a nearly parallel pair misidentified as having an ideal intersection. Each became a failing test before the fixes in ADRs 0129 and 0131–0134. The [motion](../packages/discovery/test/branch-inputs.test.ts), [conic](../packages/discovery/test/conic-anchors.test.ts), [pencil](../packages/discovery/test/pencil-guards.test.ts), [interval](../packages/discovery/test/precision-boundaries.test.ts) and [ideal-point](../packages/discovery/test/ideal-premise.test.ts) cases pass.

The third independent mathematical reviewer checked the ratio branch with synthetic controls. At `08c0f07`, all 180 valid ratio queries and 162 negative mutations passed. For 114,842 directed and ordinary angle queries, all 746 positive lattice routes replayed and matched independent integer calculations. The reviewer reproduced the earlier loss of small contributions, invalid projective transport, incorrect signs and merged intersections, then confirmed their corrections. Three further false public equalities came from convergent expressions. The final eight tests of ADR-0161 include those cases.

The [last synthetic reviewer](benchmarks/discovery-review.md#double-contacts-and-repeated-auxiliary-points) found a double root described as a second contact and three searches proposing a mark already present after numerical cancellation. All nine negative cases and three positive controls passed after ADR-0227. The 36 focused reviewer tests and a separate run of 106 tests across 18 files passed.

Five fresh **simulated** readers rated [every upper-tier card](https://github.com/youseng/geomira/tree/2ed8d452fa63a988c4413053a8b29b44745e47e6/docs/benchmarks/discovery-readings) at `6c0f549`. Of 1,219 cards they called 432 trivial, 404 standard, 214 useful and 169 key. They flagged 665 routine links in stronger cards. Of those, 596 appeared only in the details. The first card in review order was trivial on 12 of 150 drawings with at least one upper-tier card. A [second review](benchmarks/discovery-readings/scope-audit.md) checked three questioned statements over 3,072 positions. The local angle and order choices matter on two. Only the older development drawings and general synthetic cases informed new rules.

The [updated archive reading](benchmarks/discovery-readings/README.md) retained the ratings on the 113 drawings that matched the previous input exactly. Fresh **simulated** review covered all 635 upper-tier cards on the remaining 56 drawings. Readers called 305 cards trivial, 423 standard, 274 useful and 191 key. Of 1,119 cards visible without opening a group, 232 were rated trivial. The first open card was trivial in 8 of 145 drawings with open cards. 123 drawings had a useful or key result among the first three.

The [last simulated panel](benchmarks/discovery-panel-final.md) rated 155 cards from the same 20 hold-out drawings, seeing only the figure text and ordered results. It rated 49 trivial, 43 standard, 36 useful and 27 key. The report lists all 32 trivial and 35 standard cards above tier 3. Only three of the twenty lists differed from the [previous panel](benchmarks/discovery-panel-followup.md). Different readers can rate identical items differently.

A [fresh geometric check](benchmarks/discovery-review.md#repeated-expressions-and-interrupted-work) exercised 3,841 queries and controls, 8,192 generator runs and 92 full searches including 36 stops and 36 cancellations. The shared-expression regression first failed in all three new rules. After ADR-0244 each independent motion defeats the corresponding explanation. A [rules reviewer](benchmarks/discovery-review.md#special-positions-and-engineering-rules) reproduced both worker startup and shortlist-count issues. The corrected cases passed, the long test was split, and the hosted and offline Chromium checks passed in a separate build of the proposed public switch.

A new reviewer exercised [contacts and equivalent projections](benchmarks/discovery-review.md#chords-and-perpendicular-feet) independently, including the missing-premise and singular cases. The last [completed branch run](https://github.com/youseng/geomira/actions/runs/50551269198) at `b039dad` passed verification, both browser suites and export checks. The page's public search capability was still off on that branch run.

The [center check](benchmarks/discovery-center-review.md) resolved the seven uncertainties common to the last two **simulated** readers. The latest repetition with seed `912202667` passed 896 fresh checks and 672 controls. Two formula catalogs and a reconstruction at 100 decimal digits support these identifications. Several indices coincide in isosceles cases.

The [three baseline disagreements](benchmarks/discovery-review.md#replaying-the-baseline-failures) are absent from the new ranking. An independent reviewer repeated the two exact contact counterexamples at `5457845`. All four false links were withheld. The surviving links involving the affected object were true over the rationals on the adverse placements. All six interrupted motion checks allowed a clean retry.

On the public preview with the first scheduler, all 169 searches returned through the dedicated worker. A separate check of 2,852 statements found no failures. With the shared scheduler all four focused examples passed on desktop and at 390 × 664. They cover the original nine-point example, the same drawing without the named circle and saved claims, direct cyclic supplements, and the polar incidence from 2009 G4. The two nine-point searches on both viewports displayed the group even though they reached the time limit. The other two searches finished within it.

On the [hosted candidate](benchmarks/discovery-browser.md), 82/115 eligible goals and 85/156 selected steps were visible. All matches were ranked. The browser requested a stop in 1 of 169 runs. The median took 3.41 seconds and the 90th percentile 9.09 seconds. All 2,628 displayed statements passed. The interval check returned 134,000 compatible results, 28 unavailable or undefined and zero conflicts. All 1,853 direct opposite-angle sums from known cyclic quadrilaterals were hidden. Another 2,820 statements passed in the [paired worker replays](benchmarks/discovery-browser.md#twenty-or-thirty-seconds) and 47 passed in the eight other built-in examples. The 34 paired trials on the slowest 17 drawings returned the same goal and step outcomes at both limits. Three more searches finished at 30 seconds. The separate nine-point example showed the nine-point circle in all six additional trials.

In 169 [phone-sized searches](benchmarks/discovery-browser.md#special-positions-on-a-phone-sized-screen) for special positions, none reached the limit. Enter and Escape opened and closed all 335 previews. The original documents were unchanged. After applying and reopening each proposed edit separately, all 944 statements passed the independent checks.

### Not done

Hold-out retrieval is 49/74 (66.2%), below the 90% target. Fourteen eligible goals remain in the short consequences. Six more passed the separate motion check but were absent. The other five failed the motion check. See the [breakdown](benchmarks/discovery-results.md#why-the-finder-missed-a-match) and [individual goals](benchmarks/discovery-solutions.md#saved-goals).

### Known bugs

- Related results can still be repetitive. On the original [IMO 2026 P2](benchmarks/discovery-readings/imo.md#imo-2026-p2), the first angle class repeats the given angle with two points on the same rays. In [drawing 7 of the second panel](benchmarks/discovery-panel-followup.md), compare the seven cyclicities in positions 4 through 10. Similar arguments need separate incidence and order information before one can explain the others.
- Some short consequences can be useful in a solution. The [inspection report](benchmarks/discovery-hidden.md) gives all 14 such goals and 24 intermediate steps, with the parent or construction section to open. Each passed the current check and 50 fresh checks. These matches get no benchmark credit.
- The internal numerical claim tester can accept a false coincidence after nested circumcenters and trigonometric evaluation. Use the input and length comparison in [the reproduction](../packages/discovery/test/angular-convergence.test.ts) with the local tester alone. Discovery now vetoes this result. Explicit local and global testing remain internal.
- At the baseline, `pnpm discovery:benchmark --all --out report.md` produced one independent failure. The same check at `0b26803` produced none. The earlier clipping, empty list, navigation and verification failures were corrected. The [public browser run](https://github.com/youseng/geomira/actions/runs/50538859327) passed those cases.

### Uncertain

No proposed theorem with an unresolved hypothesis is used. Full line incidence alone gives no order on a segment. The distinction is visible on the result card. Unsupported numerical branches are withheld.

### Changed frozen tests

- [ADR-0272](adr/0272-discovery-beta.md) • `apps/web/test/public-claims-off.test.tsx` and `apps/web/test/discovery-commands.test.tsx` supply an enabled workspace for the existing positive assertions. `apps/web/e2e/discovery-browser.ts` checks for the initial absence of the palette and uses the real setting for discovery and Pages smoke tests.
- [ADR-0272](adr/0272-discovery-beta.md) • Additions only in `apps/web/e2e/fallback-discovery.spec.ts`, `file-url.spec.ts`, `flows-discovery.spec.ts`, `object-claims.spec.ts`, `public-release.spec.ts` and `shortlist.spec.ts`. Opt in before exercising the two actions, keep all original assertions and check idle public startup before opt-in. The workerless timing interval and size stay unchanged.

- [ADR-0271](adr/0271-discovery-mutation-ranges.md) • `scripts/mutation-discovery.test.ts` retains the 49 previous ids and pins all subdivisions with their parent caches. Replaced ownership of whole files with ownership of complete line ranges and added a check against cuts through function bodies and class members.

- [ADR-0270](adr/0270-global-sample-counts.md) • Additions only in `apps/web/e2e/flows-claims.spec.ts`. Supply the next global seed in the test page, keep the existing full-count assertion, check the exact split and add the 199-valid case with its reason. The worker and verdict functions run normally.

- [ADR-0269](adr/0269-empty-startup.md) • Additions only in `apps/web/e2e/startup-recovery-layout.spec.ts`. Keep the initial database read pending until after file confirmation or selection of Source. Check that cancelling after a genuine recovery preserves the saved drawing. All existing checks and time limits remain unchanged.

- [ADR-0268](adr/0268-wait-for-example-switch.md) • Addition only in `apps/web/e2e/shortlist.spec.ts`. Require the header to identify the new document before inspecting Objects. All stale-result and discovery assertions remain in force.

- [ADR-0111](adr/0111-public-discovery.md) • In the public build `apps/web/test/public-claims-off.test.tsx` now requires the two discovery titles. The negative direct calls still reject local or global testing and branch fixes. The [public dispatch tests](../apps/web/test/public-discovery.test.ts) now use the shipping flags without the development mock.
- [ADR-0111](adr/0111-public-discovery.md) • `apps/web/e2e/public-release.spec.ts` requires both search actions with zero unsolicited results, no retired controls, no counterexample view and refusals of the retired commands. The recorder still checks the worker traffic.
- [ADR-0111](adr/0111-public-discovery.md) • `apps/web/e2e/object-claims.spec.ts` drops the absence check when a drawing has no claims. Both builds require the search buttons with no judgment rows.
- [ADR-0111](adr/0111-public-discovery.md) and [ADR-0136](adr/0136-empty-claims-and-offline.md) • `apps/web/e2e/shortlist.spec.ts` now applies the empty-list and stale-result assertions to both builds when switching drawings.
- [ADR-0111](adr/0111-public-discovery.md) • Additions only in `apps/web/e2e/pages-smoke.spec.ts`. The Chromium check loads the worker, requires an idle start and opens the Euler configuration with its rational check. `apps/web/playwright.config.ts` includes the discovery browser projects before the timing measurements for both builds.

These changes amend the [original public boundary](adr/0065-retire-public-claim-testing.md). The entries below include the intermediate revisions, helper changes and the other changes to existing tests in this run.

- [ADR-0258](adr/0258-discovery-mutation-startup.md) • Addition only in `scripts/stryker-timeouts.test.ts`. Pin the discovery startup limit and check the package [hang guard](adr/0055-package-test-timeout.md) for the mutation suite. The existing per-mutant and workflow limit tests are unchanged.

- [ADR-0256](adr/0256-discovery-mutation-groups.md) • `scripts/mutation-discovery.test.ts` extends the exact list of job identifiers from 14 to 49 and checks the corresponding 49 cache parents. The partition, ownership and 75% threshold checks remain in force. The new test checks named groups and automatic inclusion of future source files.

The [configuration naming change](adr/0255-configuration-names.md) also updates two files introduced during this run. In `apps/web/test/discovery-cards.test.tsx` the name stands alone, without the old sentence, and the identification heading names its own action. In `apps/web/e2e/discovery-browser.ts` the Euler line check now requires its short name and no explanatory paragraph.

- [ADR-0249](adr/0249-search-exclusions.md) • `packages/discovery/test/exports.test.ts` adds `notSearchedLine` to the exact list for `./text`. The web panel uses the same exclusion formatter as the job. [CI](https://github.com/youseng/geomira/actions/runs/50562475936/job/156015941225) and a focused local run both caught the omitted name at `b85805a`. The check still rejects any unlisted export.

- [ADR-0234](adr/0234-interrupted-ranking.md) • Addition only in `packages/discovery/test/rank-stop.test.ts`. Require a checked relation with no comparison to remain available without another yield. Keep the existing stop and full-snapshot assertions.
- [ADR-0228](adr/0228-inversion-witnesses.md), [ADR-0229](adr/0229-shared-angle-bisectors.md) and [ADR-0230](adr/0230-stated-right-angles-and-chords.md) • In `packages/discovery/test/trivial-facts.test.ts`, keep the four long results and require the additional 90° sum with three parents. Three comparisons became available within the same 60 tests. Check the two other angle sums, including 180°, in short consequences. Inspect the new construction route, verify the two cyclicity routes and the additional radius ratio. The two original geometric explanations remain mandatory with independently checked circle incidences. The original full verification exposed the change. Both focused inversion cases then passed.

- [ADR-0180](adr/0180-resolution-through-geometry.md) • Additions relative to the base in `packages/num/test/exports.test.ts` for `DISCOVERY_STEP_BITS` in tolerance and `INTERVAL_BITS` in the new interval field subpath. The exact list and object immutability assertions remain.

- [ADR-0160](adr/0160-reliable-orientations.md) • Addition only in `packages/num/test/exports.test.ts` for `DISCOVERY_COORDINATE_DIVISOR`. Independent rules review moved the existing factor of 16 into the shared tolerance module. The calculation and bound are unchanged.

- [ADR-0110](adr/0110-confirming-and-ranking-discovery.md) • Additions only in `packages/discovery/test/exports.test.ts` for `./inspect`, checking the two names `hiddenAt` and `inspectHidden` at `a912842`.

- [ADR-0143](adr/0143-rechecking-motions.md) • Addition only in `packages/claims/test/exports.test.ts` for the new `evalAtMoves` runtime name. The check still requires the exact documented export set.
- [ADR-0136](adr/0136-empty-claims-and-offline.md) • `apps/web/e2e/shortlist.spec.ts` checks for both persistent actions, no old statement, no verdicts, no rows and no current-figure heading on switching examples. This replaces the absent-region check only in builds with discovery.

- [ADR-0129](adr/0129-require-a-resolved-interval-check.md) • Addition only in `packages/num/test/exports.test.ts` for the enclosure resolution setting in the numerical package.

- [ADR-0124](adr/0124-interval-screen.md) • Additions only in `packages/num/test/exports.test.ts` to check the new subpath, exact runtime names and frozen interval object.

- [ADR-0110](adr/0110-confirming-and-ranking-discovery.md) • `packages/editor/test/discovery-groups.test.ts` now requires an arc midpoint identification followed by the standard class. The same three links must still add together, round trip and undo in one edit.

- [ADR-0111](adr/0111-public-discovery.md) • `apps/web/e2e/pwa-site.ts` selects the actual public or internal build to serve during the offline tests. `flows-discovery.spec.ts` and `file-url.spec.ts` gain disclosure actions before their original checks.

- [ADR-0110](adr/0110-confirming-and-ranking-discovery.md) • `packages/discovery/test/rank.test.ts` changes the description and expected ordering to put the tagged unit after the untagged units. The other tie breaks are still exercised.
- [ADR-0110](adr/0110-confirming-and-ranking-discovery.md) • `packages/discovery/test/trivial-facts.test.ts` requires the tested arc midpoint before the sole incenter–excenter class, all three links and the actual parents of its consequences. It checks the complete five-unit nine-point fold including the three orthic bisectors. The two fixed points, three identifications, eight standard units and both long derivations were checked explicitly at that checkpoint.

- [ADR-0182](adr/0182-perpendicular-bisector-radii.md) and [ADR-0213](adr/0213-invert-a-circle-through-the-center.md) • The same inversion test now requires all three fixed points, including C from the arc midpoint, and the two original long derivations. It checks where the former eight units went. Two remain grouped, an internal bisector and a mixed angle class are long, and the collinearity, concyclicity, length ratio and inscribed angles have short witnesses. The new symmedian test retains its negative check with perpendiculars through midpoints and adds the two conclusions now available from explicit perpendicular bisectors.

- [ADR-0111](adr/0111-public-discovery.md) • `apps/web/e2e/object-claims.spec.ts` changes the two empty-list checks in builds with discovery. Require both search buttons, zero judgment rows and no current-figure heading before adding claims and after replacing the document.

- [ADR-0106](adr/0106-discovery-result-identity.md) • `apps/web/test/discovery-runs.test.ts` changes the helper imports, seed, effective budget and three mock callers to echo each request. The view reset test creates a real completed hunt draft. The title and expectation for a claim-only edit now require invalidation.

- [ADR-0110](adr/0110-confirming-and-ranking-discovery.md) • `packages/discovery/test/consequences.test.ts` removes the truncation import, updates the description, keeps all 105 test entries, checks 105 visible in the first page and checks the final entry’s key, parent and rule.

### Acceptance command output

Node v22.24.0 and pnpm 10.28.0. Base `pnpm install --frozen-lockfile && pnpm verify` on the clean checkout.

```text
Done in 1s using pnpm v10.28.0
All matched files use Prettier code style!
✔ no dependency violations found (1194 modules, 6777 dependencies cruised)
ok   tolerance: 1963 files scanned, 0 violation(s)
ok   file-length: 1963 files scanned, 0 violation(s)
ok   test-count: 6274 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 1963 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1963 files scanned, 0 violation(s)
 Test Files  635 passed (635)
      Tests  6274 passed (6274)
   Duration  450.10s (transform 32.48s, setup 0ms, import 230.92s, tests 938.70s, environment 70ms)
Statements   : 95.51% ( 23318/24413 )
Branches     : 89.52% ( 19376/21642 )
Lines        : 97.67% ( 19270/19728 )
```

Initial checkpoint on the unchanged finder. [Both per-figure tables](benchmarks/discovery-baseline.md) include exclusions, caps, counts and failures.

```text
$ pnpm discovery:benchmark --all --out docs/benchmarks/discovery-baseline.md
Development | 48 figures, 49 claims | 16/41 eligible found (39.0%), 0 folded, 3 hidden | above median 1, p90 3 | 1/949 audit failures | median 2562.9 ms, max 6440.9 ms
Hold-out | 77 figures, 80 claims | 36/74 eligible found (48.6%), 0 folded, 12 hidden | above median 1, p90 4 | 0/1648 audit failures | median 1922.2 ms, max 11320.2 ms
```

Confirmation checkpoint (shared host, before integrating the new searches).

```text
$ pnpm discovery:benchmark --out "$LOG/dev-ebede18.md"
Development | 48 figures, 49 claims | 17/41 eligible found (41.5%), 0 folded, 5 hidden | above median 1, p90 3 | 0/860 audit failures | median 3631.1 ms, max 35492.9 ms
```

Glider checks and latest development checkpoint. Worker verification below refers to separate branches.

```text
$ pnpm exec vitest run packages/discovery/test/{branch-glider,challenges,confirmation,nearby,inspection}.test.ts --maxWorkers=1
 Test Files  5 passed (5)
      Tests  18 passed (18)
$ pnpm discovery:benchmark --out "$LOG/dev-glider.md"
Development | 48 figures, 49 claims | 17/41 eligible found (41.5%), 0 folded, 5 hidden | above median 1, p90 3 | 0/884 audit failures | median 3353.8 ms, max 17150.7 ms
$ pnpm verify   # W1, 825de0a
 Test Files  638 passed (638)
      Tests  6301 passed (6301)
$ pnpm verify   # W3, 7dc3a33
 Test Files  639 passed (639)
      Tests  6307 passed (6307)
$ pnpm verify   # W4 triangle entries, 5a5c435
 Test Files  643 passed (643)
      Tests  6329 passed (6329)
$ pnpm verify   # W4 other configurations, 99770b1
 Test Files  643 passed (643)
      Tests  6317 passed (6317)
$ pnpm verify   # W6 interface, 8a41d48
 Test Files  642 passed (642)
      Tests  6321 passed (6321)
$ pnpm verify   # W2 affine, 9dea73e
 Test Files  639 passed (639)
      Tests  6296 passed (6296)
$ pnpm verify   # W6 cards, eb41b17
 Test Files  642 passed (642)
      Tests  6331 passed (6331)
$ pnpm verify   # W5 ratios, 08c0f07
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
 Test Files  754 passed (754)
      Tests  6889 passed (6889)
   Duration  689.67s (transform 41.63s, setup 0ms, import 294.65s, tests 1561.51s, environment 74ms)
Branches     : 90.12% ( 24296/26959 )
Lines        : 98.04% ( 24079/24559 )
$ pnpm verify   # W5 integration, 403873a
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
 Test Files  762 passed (762)
      Tests  6924 passed (6924)
   Duration  794.94s (transform 48.46s, setup 0ms, import 362.03s, tests 1753.08s, environment 93ms)
Branches     : 90.17% ( 24585/27265 )
Lines        : 98.06% ( 24314/24795 )
$ pnpm exec vitest run scripts/discovery-review scripts/discovery-benchmark
 Test Files  2 passed (2)
      Tests  13 passed (13)
```

Intermediate measurements on a shared CPU.

```text
$ pnpm discovery:benchmark --out …  (403873a)
Development | 48 figures, 49 claims | 31/41 eligible found (75.6%), 0 folded, 2 hidden | above median 0, p90 2 | 0/810 audit failures | median 4243.4 ms, max 19944.4 ms
$ pnpm discovery:benchmark --all --out …  (68d4100)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 0 folded, 0 hidden | above median 1, p90 7 | 0/863 audit failures | median 5215.8 ms, max 21109.3 ms
Hold-out | 77 figures, 80 claims | 50/74 eligible found (67.6%), 0 folded, 13 hidden | above median 1, p90 7 | 0/1443 audit failures | median 6500.3 ms, max 47201.8 ms
$ pnpm discovery:benchmark --out …  (6c952be)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 0 folded, 0 hidden | above median 1, p90 7 | 0/819 audit failures | median 4507.8 ms, max 36235.3 ms
$ pnpm discovery:benchmark --all --out …  (d5fecdc)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/812 audit failures | median 3168.7 ms, max 12961.9 ms
Hold-out | 77 figures, 80 claims | 49/74 eligible found (66.2%), 0 folded, 14 hidden | above median 0, p90 6 | 0/1404 audit failures | median 4682.9 ms, max 21211.9 ms
$ pnpm discovery:review --all --out … --panel …  (d5fecdc)
| Set | Figures | No expression | Unsearched | Eligible | Hits | In fold | Hidden | Above med / p90 | Hits / stable | T1 + T2 units | Failures / links |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 32 | 5 | 14 | 2 / 6 | 32 / 58 | 455 | 0 / 1030 |
| Shortlist 2016–2025 | 76 | 5 | 2 | 69 | 28 | 0 | 14 | 2.5 / 8 | 28 / 68 | 611 | 0 / 1426 |
| IMO | 17 | 0 | 1 | 16 | 7 | 0 | 4 | 1 / 11 | 7 / 15 | 129 | 0 / 251 |
| All | 169 | 7 | 6 | 156 | 67 | 5 | 32 | 2 / 8 | 67 / 141 | 1195 | 0 / 2707 |
| Set | Compatible | Conflicts | Unavailable | Undefined |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 52530 | 0 | 0 | 0 |
| Shortlist 2016–2025 | 72726 | 0 | 0 | 0 |
| IMO | 12801 | 0 | 0 | 0 |
| All | 138057 | 0 | 0 | 0 |
82 / 102 of the goals holding on the current drawing and on all 50 fresh samples were shown. 13 other eligible goals did not pass that check.
$ pnpm discovery:benchmark --out …  (a7a3ce7)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/812 audit failures | median 3079.3 ms, max 13765.9 ms
$ pnpm exec vitest run packages/discovery/test/{configuration*,triangle-library*,ninepoint*,rotation*,auxiliary*}.test.ts apps/web/test/find-fairness-150.test.ts
 Test Files  20 passed (20)
      Tests  122 passed (122)
GitHub Actions run 50524763435 on add3ba0
  Test Files  763 passed (763)
       Tests  6930 passed (6930)
  1371 passed (23.2m)
  1228 passed (22.7m)
$ pnpm discovery:review --out … --panel …  (9fa8632)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 34 | 8 | 14 | 2 / 6 | 34 / 58 | 448 | 0 / 1033 |
$ pnpm discovery:benchmark --out …  (a5f7c8f)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/812 audit failures | median 2850.9 ms, max 19220.3 ms
$ pnpm exec vitest run packages/discovery/test/{auxiliary*,configuration*,parallel-chords*,rotation*,desargues*,ninepoint*,triangle-library*,reflected*,tangent*,angle-*}.test.ts apps/web/test/find-fairness-150.test.ts
 Test Files  32 passed (32)
      Tests  177 passed (177)
$ pnpm exec vitest run packages/discovery/test/auxiliary-angles.test.ts
 Test Files  1 passed (1)
      Tests  6 passed (6)
$ pnpm verify  (fe26c03)
 Test Files  790 passed (790)
      Tests  7028 passed (7028)
$ pnpm discovery:review --out … --panel …  (after ADR-0217)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 38 | 10 | 14 | 2 / 10 | 38 / 58 | 476 | 0 / 1064 |
$ pnpm discovery:benchmark --all --out …  (0b26803)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 1, p90 7 | 0/822 audit failures | median 4644.8 ms, max 18192.4 ms
Hold-out | 77 figures, 80 claims | 49/74 eligible found (66.2%), 0 folded, 14 hidden | above median 0, p90 6 | 0/1406 audit failures | median 4884.8 ms, max 24773.3 ms
$ pnpm verify  (7717b8c)
 Test Files  796 passed (796)
      Tests  7046 passed (7046)
Statements   : 95.54% ( 30597/32025 )
Branches     : 90.27% ( 25691/28459 )
Functions    : 99.27% ( 6014/6058 )
Lines        : 98.1% ( 25275/25762 )
$ pnpm discovery:benchmark --out …  (6669afa)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 1, p90 7 | 0/799 audit failures | median 4965.3 ms, max 27485.5 ms
$ pnpm discovery:benchmark --all --out … --panel …  (aa9760c)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 1, p90 7 | 0/802 audit failures | median 4008.6 ms, max 19909.9 ms
Hold-out | 77 figures, 80 claims | 49/74 eligible found (66.2%), 0 folded, 14 hidden | above median 1, p90 6 | 0/1455 audit failures | median 5749.8 ms, max 31978.2 ms
$ pnpm discovery:review --all --out … --panel … --presentation …  (aa9760c)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 44 | 13 | 13 | 2 / 10 | 44 / 58 | 460 | 0 / 1026 |
| Shortlist 2016–2025 | 76 | 5 | 2 | 69 | 27 | 0 | 15 | 4 / 11 | 27 / 68 | 634 | 0 / 1457 |
| IMO | 17 | 0 | 1 | 16 | 7 | 0 | 4 | 1 / 11 | 7 / 15 | 147 | 0 / 269 |
| All | 169 | 7 | 6 | 156 | 78 | 13 | 32 | 2 / 11 | 78 / 141 | 1241 | 0 / 2752 |
$ pnpm discovery:benchmark --all --out … --panel …  (6c0f549, concurrent checks)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/817 audit failures | median 6342.9 ms, max 28313.8 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1430 audit failures | median 7740.8 ms, max 45913.5 ms
$ pnpm exec vitest run packages/discovery/test/rank-stop.test.ts apps/web/test/discovery-interrupted.test.tsx apps/web/test/discovery-placements.test.tsx apps/web/test/discovery-cards.test.tsx packages/discovery/test/rank.test.ts
 Test Files  5 passed (5)
      Tests  23 passed (23)
$ pnpm exec vitest run packages/discovery/test/trivial-facts.test.ts -t 'retains the inversion|the incenter–excenter figure under'
 Test Files  1 passed (1)
      Tests  2 passed | 13 skipped (15)
$ pnpm exec vitest run scripts/discovery-review/positions.test.ts scripts/discovery-review/review.test.ts
 Test Files  2 passed (2)
      Tests  11 passed (11)
$ pnpm verify  (GitHub Actions 50544459211, c8aa4a1)
ok   test-count: 7062 tests, floor 4863, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
 Test Files  801 passed (801)
      Tests  7062 passed (7062)
$ pnpm export:tex tests/fixtures/out-export --fuzz 60  (GitHub Actions 50544459211, c8aa4a1)
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ pnpm verify  (6c0f549, before ADR-0228)
 Test Files  1 failed | 802 passed (803)
      Tests  1 failed | 7076 passed (7077)
$ pnpm discovery:positions --all --out …  (65bb558)
| Shortlist 2006–2015 | 76 | 46 | 1824 | 161 | 439 | 0 |
| Shortlist 2016–2025 | 76 | 44 | 1780 | 152 | 436 | 0 |
| IMO | 17 | 9 | 398 | 22 | 69 | 0 |
| All | 169 | 99 | 4002 | 335 | 944 | 0 |
$ pnpm discovery:review --all --out … --panel … --presentation …  (6c0f549)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 40 | 12 | 17 | 2 / 11 | 40 / 58 | 455 | 0 / 1078 |
| Shortlist 2016–2025 | 76 | 5 | 2 | 69 | 26 | 0 | 16 | 2 / 11 | 26 / 68 | 616 | 0 / 1430 |
| IMO | 17 | 0 | 1 | 16 | 7 | 0 | 4 | 1 / 11 | 7 / 15 | 148 | 0 / 275 |
| All | 169 | 7 | 6 | 156 | 73 | 12 | 37 | 2 / 11 | 73 / 141 | 1219 | 0 / 2783 |
| Shortlist 2006–2015 | 54978 | 0 | 0 | 0 |
| Shortlist 2016–2025 | 72902 | 0 | 28 | 0 |
| IMO | 14025 | 0 | 0 | 0 |
| All | 141905 | 0 | 28 | 0 |
$ pnpm discovery:benchmark --all --out … --panel …  (eab90de)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/817 audit failures | median 4002.6 ms, max 19437.0 ms
$ pnpm exec vitest run …  (interval and geometry controls)
 Test Files  10 passed (10)
      Tests  63 passed (63)
$ pnpm e2e  (GitHub Actions 50544459211, public)
  1371 passed (30.4m)
$ pnpm --filter @geomira/web e2e:claims  (same job, 1139 internal tests completed)
##[error]The operation was canceled.
$ pnpm --filter @geomira/web exec playwright test …  (hosted Chromium, 169 searches with concurrent validation)
  169 passed (41.6m)
$ pnpm discovery:benchmark --all --out … --panel …  (fcb742b)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/817 audit failures | median 4445.2 ms, max 14888.1 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1430 audit failures | median 4723.1 ms, max 25394.2 ms
$ pnpm exec vitest run … --maxWorkers=1  (shared syntax and geometry)
 Test Files  10 passed (10)
      Tests  43 passed (43)
$ pnpm exec vitest run … --maxWorkers=1  (worker fallback)
 Test Files  5 passed (5)
      Tests  48 passed (48)
$ pnpm exec vitest run … --maxWorkers=1  (shortlist, interruption and position evidence)
 Test Files  5 passed (5)
      Tests  21 passed (21)
$ pnpm exec vitest run … --maxWorkers=1  (circle contacts and control cases)
 Test Files  7 passed (7)
      Tests  35 passed (35)
$ pnpm --filter @geomira/web exec playwright test … --project=discovery-chromium --workers=1 -g 'hosted|offline'  (staged public build at c908b9b, system Chromium)
  9 passed (2.6m)
$ pnpm verify  (a68e4a7, two workers)
✔ no dependency violations found (1472 modules, 8965 dependencies cruised)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
 Test Files  810 passed (810)
      Tests  7099 passed (7099)
All files          |   95.53 |    90.31 |   99.27 |   98.12 |
$ pnpm verify  (GitHub Actions 50551269198, b039dad)
 Test Files  806 passed (806)
      Tests  7088 passed (7088)
All files          |   95.53 |     90.3 |   99.27 |   98.12 |
$ pnpm e2e  (same run, public)
  1371 passed (21.0m)
$ pnpm --filter @geomira/web e2e:claims  (same run, internal)
  1228 passed (20.3m)
$ pnpm export:tex tests/fixtures/out-export --fuzz 60  (same run)
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ pnpm exec tsc -p tsconfig.tests.json && pnpm exec eslint … && pnpm exec vitest run … --maxWorkers=1  (fb748f1)
 Test Files  8 passed (8)
      Tests  44 passed (44)
$ pnpm discovery:benchmark --all --out … --panel …  (a521fb5)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/834 audit failures | median 3749.4 ms, max 15597.0 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1429 audit failures | median 7008.2 ms, max 32672.6 ms

$ pnpm verify  (GitHub Actions 50556950465, 5cee99b)
✔ no dependency violations found (1478 modules, 9003 dependencies cruised)
ok add-only: frozen tests compared with run-16c, 0 violation(s)
 Test Files  813 passed (813)
      Tests  7118 passed (7118)
All files          |   95.54 |    90.34 |   99.28 |   98.13 |
$ pnpm e2e  (same run, public)
  1371 passed (20.9m)
$ pnpm --filter @geomira/web e2e:claims  (same run, internal)
  1228 passed (20.7m)
$ pnpm export:tex tests/fixtures/out-export --fuzz 60  (same run)
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed

$ pnpm discovery:positions --all --out …  (93c1185)
| All | 169 | 99 | 4002 | 335 | 944 | 0 |
$ pnpm discovery:benchmark --all --out … --panel …  (5f43edf)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/830 audit failures | median 3411.4 ms, max 13343.8 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1429 audit failures | median 4580.1 ms, max 31937.5 ms
$ pnpm exec vitest run packages/discovery/test/{contact-crossing,near-contact-motion,search-limits}.test.ts --maxWorkers=1  (5457845)
 Test Files  3 passed (3)
      Tests  20 passed (20)
$ pnpm discovery:benchmark --all --out … --panel …  (5457845, development)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/830 audit failures | median 3902.9 ms, max 16845.0 ms
$ pnpm exec vitest run scripts/discovery-review/explanations.test.ts --maxWorkers=1  (1e8164d)
 Test Files  1 passed (1)
      Tests  4 passed (4)
$ pnpm discovery:benchmark --all --out … --panel …  (5457845, hold-out)
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1429 audit failures | median 5807.0 ms, max 33775.3 ms
$ pnpm discovery:audit --all --out …  (1e8164d)
| All | 169 | 199006 | 0 |
| All | Tiers 1 and 2 | 2301 | 0 | 0 | 0 | 0 | 0 |
| All | Identifications | 346 | 0 | 0 | 0 | 0 | 0 |
| All | Configurations in folds | 149 | 0 | 0 | 0 | 0 | 0 |
| All | Hidden | 198626 | 56 | 56 | 191 | 518 | 1875 |
$ pnpm exec vitest run packages/discovery/test/exports.test.ts  (b85805a)
+   "notSearchedLine",
      Tests  1 failed | 11 passed (12)
$ pnpm exec vitest run packages/discovery/test/exports.test.ts packages/discovery/test/text.test.ts apps/web/test/discovery-limits.test.tsx  (ADR-0249)
 Test Files  3 passed (3)
      Tests  17 passed (17)
$ pnpm discovery:review --all --out … --panel … --presentation …  (5457845)
| All | 169 | 7 | 6 | 156 | 74 | 12 | 35 | 2 / 11 | 74 / 141 | 1210 | 0 / 2796 |
| All | 142568 | 0 | 28 | 0 |
$ pnpm exec vitest run scripts/discovery-review/explanations.test.ts  (before the audit correction)
 Test Files  1 failed (1)
      Tests  3 failed | 4 passed (7)
$ pnpm exec vitest run scripts/discovery-review/explanations.test.ts
 Test Files  1 passed (1)
      Tests  7 passed (7)
$ pnpm exec vitest run packages/discovery/test/confirmation-progress.test.ts  (before ADR-0253)
 Test Files  1 failed (1)
      Tests  2 failed (2)
$ pnpm exec vitest run packages/discovery/test/{confirmation-progress,confirmation,find-fairness,search-limits,early-configurations,scan-rounds}.test.ts --maxWorkers=1
 Test Files  6 passed (6)
      Tests  40 passed (40)
$ pnpm exec vitest run packages/discovery/test/confirmation-progress.test.ts scripts/discovery-review/explanations.test.ts --maxWorkers=1
 Test Files  2 passed (2)
      Tests  9 passed (9)
$ pnpm exec vitest run apps/web/test/worker-task-clock.test.ts packages/discovery/test/search-limits.test.ts  (before ADR-0254)
 Test Files  2 failed (2)
      Tests  2 failed | 2 passed (4)
$ pnpm exec vitest run apps/web/test/{worker-task-clock,worker-sampling-integrity,public-discovery,slicer,inline-runner}.test.ts packages/discovery/test/{text,search-limits}.test.ts --maxWorkers=2
 Test Files  6 passed (6)
      Tests  23 passed (23)
$ GitHub Actions 50565486175 / verify / pnpm verify  (2ba6664)
 Test Files  817 passed (817)
      Tests  7146 passed (7146)
All files          |   95.54 |    90.32 |   99.31 |   98.15 |
$ GitHub Actions 50565486175 / exports
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ Public hosted Chromium preview, Playwright, all drawings  (first scheduler)
  169 passed (32.7m)
$ Check displayed results, including unfinished comparisons
| All | 169 | 27 | 11 | 8.06 | 20.25 | 20.53 | 0 / 2852 |
$ Check hidden goals and steps via inspect
Targets 50 figures 46
Unmatched reference counts 0 0
Counter({'checks': 2550, 'n': 50, 'opened': 50, 'later': 37, 'construction': 13, 'rejected': 0, 'fail': 0, 'conflicts': 0, 'unavailable': 0})
$ Hosted public preview, focused Chromium examples, desktop and phone  (ADR-0254)
  4 passed (58.7s)
  4 passed (58.6s)
$ pnpm exec tsx check-guarantees.ts panel.json display.json  (review packet at 5457845)
isl-2014-g1 2 2 details AP = PM
isl-2021-g6 1 5 details AB = AT
{
  drawings: 169,
  totals: { keys: 6089, open: 1301, fold: 69, details: 931, tag: 0 },
  matches: { open: 0, fold: 0, details: 2, tag: 0 }
}
$ pnpm exec vitest run apps/web/test/discovery-cards.test.tsx --maxWorkers=1  (before ADR-0255)
 Test Files  1 failed (1)
      Tests  3 failed | 11 passed (14)
$ pnpm exec vitest run apps/web/test/discovery-{cards,derivation,carriers,placements}.test.tsx --maxWorkers=1
 Test Files  4 passed (4)
      Tests  27 passed (27)
$ GitHub Actions 50567243851 / verify / job 156030865980  (408dc4d)
 Test Files  818 passed (818)
      Tests  7148 passed (7148)
All files          |   95.54 |    90.32 |   99.31 |   98.15 |
$ GitHub Actions 50567243851 / exports / job 156030865642  (408dc4d)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50567243851 / web / job 156030865814  (408dc4d)
  1371 passed (20.7m)
  1228 passed (20.2m)
$ Hosted release preview on 89985f2, Chromium, desktop and phone  (ADR-0255)
  5 passed (1.1m)
  5 passed (1.1m)
$ Hosted release preview, all eight built-in examples outside the contest archive
  8 passed (1.1m)
{ goals: 18, shown: 12, steps: 0, hits: 0, links: 46, failed: 0 }
$ Hosted worker comparisons, seven inputs at both limits, two rounds
  14 passed (5.0m)
  14 passed (5.1m)

$ pnpm exec vitest run scripts/mutation-discovery.test.ts --maxWorkers=1  (before ADR-0256)
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
$ pnpm exec vitest run scripts/mutation-*.test.ts scripts/stryker-timeouts.test.ts scripts/nightly-scope.test.ts --maxWorkers=1
 Test Files  8 passed (8)
      Tests  46 passed (46)
$ pnpm exec stryker run stryker.discovery.json --mutate "$FILES" --dryRunOnly  (discovery-incidences, shared machine)
Instrumented 6 source file(s) with 632 mutant(s)
the degenerate corpus never yields a reported fact collinear(A, midpoint(B, B), B)
Test timed out in 5000ms.

$ pnpm discovery:benchmark --all --out report.md --panel blind.md  (consecutive runs, 33527f6 and 408dc4d)
baseline 33527f65a52dabd47f64a0032dd8812c85fb6f31 2026-12-20T01:48:16
Development | 48 figures, 49 claims | 16/41 eligible found (39.0%), 0 folded, 3 hidden | above median 1, p90 3 | 1/949 audit failures | median 4215.1 ms, max 9626.8 ms
Hold-out | 77 figures, 80 claims | 36/74 eligible found (48.6%), 0 folded, 12 hidden | above median 1, p90 4 | 0/1648 audit failures | median 2804.1 ms, max 16202.4 ms
release 408dc4d40703d4e51fa0c13c378783f3f6165a8d 2026-12-20T01:58:37
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/830 audit failures | median 5931.7 ms, max 27740.8 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1429 audit failures | median 9009.6 ms, max 47654.0 ms
baseline column differences Counter()
release column differences Counter()
$ pnpm discovery:audit --all --out report.md
| All | 169 | 199006 | 0 |
| All | Tiers 1 and 2 | 2301 | 0 | 0 | 0 | 0 | 0 |
| All | Identifications | 346 | 0 | 0 | 0 | 0 | 0 |
| All | Configurations in folds | 149 | 0 | 0 | 0 | 0 | 0 |
| All | Hidden | 198626 | 56 | 56 | 261 | 524 | 1878 |
$ Public Chromium, all contest drawings, one search through the interface per example
  169 passed (30.2m)
$ Independent evaluations of each returned link, including equality classes
{ goals: 41, shown: 33, steps: 71, hits: 41, links: 1098, failed: 0 }
{ goals: 74, shown: 49, steps: 85, hits: 33, links: 1700, failed: 0 }
$ Paired replays, 20 s then 30 s totals. Drawings in both rounds count twice.
| Combined | 20 s | 6 / 14 | 746 | 106 | 10 / 12 | 6 / 14 | 0 / 594 |
| Combined | 30 s | 12 / 14 | 838 | 0 | 8 / 12 | 6 / 14 | 0 / 624 |
$ Public Chromium, 390 x 664, hunt and open every preview
  169 passed (24.5m)
drawings 169 positions 335 statements 944 errors 0
$ pnpm verify  (2ba6664, overlapping local jobs, ten tests reached their time limits)
 Test Files  6 failed | 811 passed (817)
      Tests  10 failed | 7136 passed (7146)
$ pnpm exec vitest run <the six affected files> --maxWorkers=1  (2ba6664)
 Test Files  6 passed (6)
      Tests  143 passed (143)

$ pnpm exec vitest run packages/discovery/test/reim.test.ts --maxWorkers=1  (before ADR-0257)
 Test Files  1 failed (1)
      Tests  5 failed | 2 passed (7)
$ pnpm exec vitest run packages/discovery/test/reim.test.ts --maxWorkers=1  (including inline circles and a converse control)
 Test Files  1 passed (1)
      Tests  10 passed (10)

$ Hosted public preview on fa1e598, Chromium, desktop and phone
Reim’s theorem with and without chord lines, Radical axis, Radical center
  4 passed (23.4s)
  4 passed (42.9s)
$ playwright test --project=discovery-chromium --grep="(hosted|offline).*Reim" --workers=1
  4 passed (29.6s)

$ pnpm exec stryker run stryker.discovery.json --mutate "$FILES" --dryRunOnly  (discovery-incidences, default startup limit)
Instrumented 6 source file(s) with 632 mutant(s)
Initial test run timed out!
$ pnpm exec vitest run scripts/stryker-timeouts.test.ts --maxWorkers=1  (before ADR-0258)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation-*.test.ts scripts/stryker-timeouts.test.ts scripts/nightly-scope.test.ts --maxWorkers=1
 Test Files  8 passed (8)
      Tests  47 passed (47)
$ pnpm exec vitest run --config vitest.discovery.config.ts --reporter=verbose packages/discovery/test/corpora.test.ts -t "midpoint\(B, B\)"  (before and after the separate Vitest guard)
 × packages/discovery/test/corpora.test.ts > the degenerate corpus never yields a reported fact > collinear(A, midpoint(B, B), B) 8061ms
Test timed out in 5000ms.
 ✓ packages/discovery/test/corpora.test.ts > the degenerate corpus never yields a reported fact > collinear(A, midpoint(B, B), B) 7233ms
$ pnpm exec vitest run scripts/stryker-timeouts.test.ts --maxWorkers=1  (before aligning the guard)
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
$ pnpm exec vitest run scripts/mutation-*.test.ts scripts/stryker-timeouts.test.ts scripts/nightly-scope.test.ts scripts/vitest-config.test.ts --maxWorkers=1
 Test Files  9 passed (9)
      Tests  50 passed (50)
$ pnpm exec stryker run stryker.discovery.json --mutate "$FILES" --dryRunOnly  (discovery-incidences, ADR-0258)
Instrumented 6 source file(s) with 632 mutant(s)
Starting initial test run (vitest test runner with "perTest" coverage analysis). This may take a while.
Initial test run succeeded. Ran 488 tests in 7 minutes and 20 seconds (net 361390.61293200025 ms, overhead 79211.38706799975 ms).
$ pnpm rules
ok   tolerance: 2463 files scanned, 0 violation(s)
ok   file-length: 2463 files scanned, 0 violation(s)
ok   test-count: 7162 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2463 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2463 files scanned, 0 violation(s)

$ pnpm verify  (408dc4d, simultaneous local runs, two 120 s test timeouts)
 Test Files  2 failed | 816 passed (818)
      Tests  2 failed | 7146 passed (7148)
$ pnpm verify  (local 408dc4d)
 Test Files  818 passed (818)
      Tests  7148 passed (7148)
All files          |   95.54 |    90.32 |   99.31 |   98.15 |
$ GitHub Actions 50567243851 / verify / job 156030865980  (408dc4d)
 Test Files  818 passed (818)
      Tests  7148 passed (7148)
All files          |   95.54 |    90.32 |   99.31 |   98.15 |
$ GitHub Actions 50567243851 / exports / job 156030865642  (408dc4d)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50567243851 / web / job 156030865814  (408dc4d)
  1371 passed (20.7m)
  1228 passed (20.2m)
$ GitHub Actions 50571301992 / verify / job 156043631418  (ffee5fa)
 Test Files  818 passed (818)
      Tests  7149 passed (7149)
All files          |   95.54 |    90.32 |   99.31 |   98.15 |
$ GitHub Actions 50571301992 / exports / job 156043631160  (ffee5fa)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50571301992 / web / job 156043631372  (ffee5fa)
  1371 passed (22.7m)
  1228 passed (21.8m)

$ pnpm discovery:benchmark --all --out report.md --panel blind.md  (fa1e598)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/830 audit failures | median 4450.1 ms, max 20853.5 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1431 audit failures | median 6696.8 ms, max 35351.0 ms
$ Chromium, open Reim’s theorem on each 2017 drawing
imo-2017-p4 Tier 4 · StandardConfiguration Reim’s theoremclaim parallel(line(T, A), line(R, K))holds in this configuration (numeric, 200/200)Derivation · 1 stepAdd as claim15 consequences
isl-2017-g2 Tier 4 · StandardConfiguration Reim’s theoremparallel(line(R′, A), line(R, J))claim parallel(line(R', A), line(R, J))holds in this configuration (numeric, 200/200)Derivation · 1 stepAdd as claim15 consequen
  2 passed (16.3s)

$ pnpm docs:tools
wrote /workspace/geomira/docs/tools.md
$ pnpm docs:lang
wrote /workspace/geomira/docs/language.md

$ pnpm discovery:benchmark --all --out report.md --panel blind.md  (fa1e598, then 33527f6, same CPU affinity)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/830 audit failures | median 4450.1 ms, max 20853.5 ms
Hold-out | 77 figures, 80 claims | 48/74 eligible found (64.9%), 0 folded, 15 hidden | above median 1, p90 6 | 0/1431 audit failures | median 6696.8 ms, max 35351.0 ms
Development | 48 figures, 49 claims | 16/41 eligible found (39.0%), 0 folded, 3 hidden | above median 1, p90 3 | 1/949 audit failures | median 3394.2 ms, max 10293.4 ms
Hold-out | 77 figures, 80 claims | 36/74 eligible found (48.6%), 0 folded, 12 hidden | above median 1, p90 4 | 0/1648 audit failures | median 2371.0 ms, max 22517.7 ms
$ pnpm discovery:review --all --out solutions.md --panel upper.json --presentation visible.json
| All | 169 | 7 | 6 | 156 | 76 | 14 | 33 | 2 / 11 | 76 / 141 | 1210 | 0 / 2798 |
| All | 142670 | 0 | 28 | 0 |
$ Before and after, including standard groups
| All | 26 / 156 | 76 / 156 | 20 | 56 | 6 | 2 / 7 | 2 / 11 |
| All | 3 / 3021 | 0 / 2798 | 52 / 115 |
| All distinct problems | 153 | 44 / 102 | 70 / 102 | 23 / 141 | 68 / 141 |
$ pnpm discovery:audit --all --out report.md
| All | 169 | 199014 | 0 |
| All | Tiers 1 and 2 | 2301 | 0 | 0 | 0 | 0 | 0 |
| All | Identifications | 346 | 0 | 0 | 0 | 0 | 0 |
| All | Configurations in folds | 151 | 0 | 0 | 0 | 0 | 0 |
| All | Hidden | 198632 | 56 | 56 | 261 | 524 | 1878 |
$ pnpm exec tsx inspect-matches.ts <previously matched drawings>
| All | 48 | 11 | 37 | 48 | 0 | 0 |
$ Public Chromium, 169 drawings with the Reim rule
  169 passed (24.0m)
| All | 82 / 115 | 1 | 14 | 1 |
| All | 76 / 156 | 14 | 33 | 0 |
| All | 169 | 5 | 11 | 4.6 | 12.79 | 20.59 | 0 / 2825 |
$ Paired worker replays at 20 and 30 seconds (current and earlier builds)
| Combined | 20 s | 3 / 10 | 519 | 84 | 5 / 8 | 2 / 10 | 0 / 411 |
| Combined | 30 s | 8 / 10 | 582 | 0 | 4 / 8 | 2 / 10 | 0 / 412 |
| Combined | 20 s | 6 / 14 | 746 | 106 | 10 / 12 | 6 / 14 | 0 / 594 |
| Combined | 30 s | 12 / 14 | 838 | 0 | 8 / 12 | 6 / 14 | 0 / 624 |
$ Open the two 2017 examples and check Reim’s theorem
  2 passed (16.3s)

$ pnpm verify  (local 58cd4d9)
 Test Files  819 passed (819)
      Tests  7162 passed (7162)
All files          |   95.55 |    90.34 |   99.31 |   98.15 |
$ GitHub Actions 50575434252 / verify / job 156056653889  (58cd4d9)
 Test Files  819 passed (819)
      Tests  7162 passed (7162)
All files          |   95.55 |    90.34 |   99.31 |   98.15 |
$ GitHub Actions 50575434252 / exports / job 156056654077  (58cd4d9)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50575434252 / web / job 156056653981  (58cd4d9)
  1429 passed (24.4m)
  1246 passed (21.0m)
$ pnpm rules  (from pnpm verify)
ok   tolerance: 2463 files scanned, 0 violation(s)
ok   file-length: 2463 files scanned, 0 violation(s)
ok   test-count: 7162 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2463 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2463 files scanned, 0 violation(s)
$ pnpm build && playwright test --project=discovery-chromium --project=pages --grep="hosted|offline|smoke" --workers=1  (local Chromium)
  15 passed (1.4m)
$ Compare the hosted browser trial with the public release worker, SHA-256
ecc5e7328ef45b7798277703d4f6d7f89360836360c8c5686034449c5a39ce85  test-worker-C_RWqQ8y.js
$ Four .geo documents without claims, import, search, keyboard expansion, add and undo
  4 passed (42.1s)

$ pnpm verify  (local 1a62838)
 Test Files  819 passed (819)
      Tests  7162 passed (7162)
All files          |   95.55 |    90.34 |   99.31 |   98.15 |
$ GitHub Actions 50579623123 / verify / job 156069645187  (1a62838)
 Test Files  819 passed (819)
      Tests  7162 passed (7162)
All files          |   95.55 |    90.34 |   99.31 |   98.15 |
$ GitHub Actions 50579623123 / exports / job 156069645203  (1a62838)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50579623123 / web / job 156069644898  (1a62838)
  1429 passed (24.0m)
  1246 passed (20.7m)
$ pnpm exec vitest run packages/discovery/test/circle-from-angles.test.ts apps/web/test/discovery-converse.test.ts  (before the fix)
 Test Files  2 failed (2)
      Tests  6 failed | 3 passed (9)
$ pnpm exec vitest run packages/discovery/test/circle-from-angles.test.ts -t "two chord pairs|the alignment" (before the chord change)
 Test Files  1 failed (1)
      Tests  2 failed | 8 skipped (10)
$ pnpm exec vitest run apps/web/test/discovery-converse.test.ts packages/discovery/test/{circle-from-angles,stated-conditions,cyclic-trivia,angle-chord-order,trivial-facts}.test.ts --maxWorkers=1
 Test Files  6 passed (6)
      Tests  41 passed (41)
$ pnpm exec vitest run scripts/discovery-benchmark/guide.test.ts apps/web/test/discovery-converse.test.ts --maxWorkers=1
 Test Files  2 passed (2)
      Tests  3 passed (3)
$ pnpm discovery:benchmark --out guard-dev.md
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/798 audit failures | median 3162.6 ms, max 14420.7 ms
$ pnpm rules
ok   tolerance: 2469 files scanned, 0 violation(s)
ok   file-length: 2469 files scanned, 0 violation(s)
ok   test-count: 7177 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2469 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2469 files scanned, 0 violation(s)
$ Playwright • open the separate movable P2 worksheet, find, add NO = MO and undo
4 passed (24.0s)
2 passed (14.0s)

$ pnpm discovery:benchmark (ADR-0259, development)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/798 audit failures | median 3162.6 ms, max 14420.7 ms
$ pnpm discovery:review (ADR-0259, development)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 45 | 13 | 11 | 2 / 11 | 45 / 58 | 460 | 0 / 1027 |
$ pnpm exec vitest run packages/discovery/test/{central-conic,parallel-chords}.test.ts --maxWorkers=1
Test Files  2 passed (2)
Tests  8 passed (8)

GitHub Actions • verify • https://github.com/youseng/geomira/actions/runs/50579645687/job/156069717349
 Test Files  819 passed (819)
      Tests  7162 passed (7162)
All files          |   95.55 |    90.34 |   99.31 |   98.15 |
GitHub Actions • web • https://github.com/youseng/geomira/actions/runs/50579645687/job/156069717343
  1429 passed (35.3m)
  1246 passed (30.1m)
GitHub Actions • exports • https://github.com/youseng/geomira/actions/runs/50579645687/job/156069717031
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed

$ pnpm exec vitest run packages/discovery/test/{common-chord,common-chord-normal,chord-reflection,circle-from-angles}.test.ts --maxWorkers=1
Test Files  4 passed (4)
Tests  21 passed (21)
$ pnpm exec vitest run packages/discovery/test/{doubled-angles,angle-orientation,angle-lift,bisector-crossing,bisect-halves,shared-bisectors,circle-from-angles,angle-iterates}.test.ts --maxWorkers=1
Test Files  8 passed (8)
Tests  47 passed (47)
$ pnpm discovery:benchmark (through ADR-0262, development)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/762 audit failures | median 4009.4 ms, max 44138.8 ms
$ pnpm exec vitest run packages/discovery/test/discovered-axis.test.ts --maxWorkers=1
Test Files  1 passed (1)
Tests  3 passed (3)

$ pnpm exec vitest run packages/discovery/test/{diameter-foot,projection-alias,*range*}.test.ts --maxWorkers=1
Test Files  4 passed (4)
Tests  16 passed (16)

$ VITEST_MAX_WORKERS=2 pnpm verify (isolated full run at f3efbcd)
 Test Files  823 passed (823)
      Tests  7181 passed (7181)
All files          |   95.55 |    90.35 |   99.28 |   98.16 |
$ pnpm discovery:review (development through ADR-0265)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 45 | 14 | 11 | 2 / 11 | 45 / 58 | 434 | 0 / 987 |
$ pnpm exec vitest run packages/discovery/test/parallel-from-angles.test.ts --maxWorkers=1
Test Files  1 passed (1)
Tests  5 passed (5)

$ pnpm discovery:benchmark (development)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3426.8 ms, max 15391.6 ms
$ pnpm discovery:review (development)
| Shortlist 2006–2015 | 76 | 2 | 3 | 71 | 45 | 14 | 11 | 2 / 11 | 45 / 58 | 434 | 0 / 987 |
$ pnpm exec vitest run packages/discovery/test/{parallel-from-angles,circle-from-angles,diameter-foot,projection-alias,range-incidence,endpoint-ranges,parallel-chords,auxiliary-angles,inline-rules}.test.ts apps/web/test/discovery-converse.test.ts --maxWorkers=1
Test Files  10 passed (10)
Tests  53 passed (53)

$ pnpm verify  (local d9b4999)
ok   tolerance: 2484 files scanned, 0 violation(s)
ok   file-length: 2484 files scanned, 0 violation(s)
ok   test-count: 7200 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2484 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2484 files scanned, 0 violation(s)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ pnpm exec stryker run stryker.discovery.json --mutate "$FILES" --dryRunOnly  (discovery-lattice, d9b4999)
Instrumented 3 source file(s) with 749 mutant(s)
Initial test run succeeded. Ran 892 tests in 9 minutes and 19 seconds (net 457757.704517999 ms, overhead 101424.29548200098 ms).
The dry-run has been completed successfully. No mutations have been executed.
$ Public single-file bytes with all other requests blocked, four configurations and the separate P2, desktop and phone
  10 passed (1.4m)
$ GitHub Actions 50588733052 / verify / job 156097726288  (merge candidate, head 385ecb8)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50588733052 / exports / job 156097726582  (merge candidate, head 385ecb8)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50588733052 / web / job 156097726596  (merge candidate, head 385ecb8)
  1429 passed (24.5m)
  1246 passed (20.6m)
$ GitHub Actions 50588729348 / web / job 156097717041  (branch, head 385ecb8)
✘  1233 [file-firefox] › e2e/shortlist.spec.ts:243:1 › 2025 G1 checks APQ live, keeps the question clean and clears the result when changing examples (7.8s)
          - unexpected value "ClaimsIn this figurecollinear(A, P, Q)TrueDiscoveryWhat is special?Special positions"
  1 failed
  1428 passed (29.6m)
  ✘   642 [desktop-firefox] › e2e/shortlist.spec.ts:243:1 › 2025 G1 checks APQ live, keeps the question clean and clears the result when changing examples (8.0s)
  1 failed
  4 did not run
  1241 passed (23.5m)
$ Chromium, G1 to G7, completed write callback delayed by one second in a separate test copy
          - unexpected value "ClaimsIn this figurecollinear(A, P, Q)TrueDiscoveryWhat is special?Special positions"
  1 failed
$ Same reproduction after ADR-0268, five repetitions
  5 passed (39.6s)
$ All Shortlist browser tests in the reproduction and the repository
  10 passed (33.4s)
  10 passed (38.8s)
$ pnpm discovery:benchmark --out report.md
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3807.2 ms, max 15533.8 ms

$ pnpm discovery:benchmark --all --out report.md --panel blind.md  (d9b4999, then 33527f6, same CPU affinity)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3318.6 ms, max 15954.4 ms
Hold-out | 77 figures, 80 claims | 49/74 eligible found (66.2%), 0 folded, 14 hidden | above median 1, p90 6 | 0/1414 audit failures | median 4382.2 ms, max 25414.5 ms
Development | 48 figures, 49 claims | 16/41 eligible found (39.0%), 0 folded, 3 hidden | above median 1, p90 3 | 1/949 audit failures | median 2664.5 ms, max 7100.9 ms
Hold-out | 77 figures, 80 claims | 36/74 eligible found (48.6%), 0 folded, 12 hidden | above median 1, p90 4 | 0/1648 audit failures | median 1856.3 ms, max 9745.8 ms
$ pnpm discovery:review --all --out solutions.md --panel upper.json --presentation visible.json
| All | 169 | 7 | 6 | 156 | 85 | 18 | 24 | 2 / 13 | 85 / 141 | 1193 | 0 / 2628 |
| All | 134000 | 0 | 28 | 0 |
$ Before and after, including standard groups
| All | 26 / 156 | 85 / 156 | 20 | 65 | 6 | 2 / 7 | 2 / 13 |
| All | 3 / 3021 | 0 / 2628 | 52 / 115 |
| All distinct problems | 153 | 44 / 102 | 71 / 102 | 23 / 141 | 75 / 141 |
$ pnpm discovery:audit --all --out report.md
| All | 169 | 201198 | 0 |
| All | Tiers 1 and 2 | 2105 | 0 | 0 | 0 | 0 | 0 |
| All | Identifications | 351 | 0 | 0 | 0 | 0 | 0 |
| All | Configurations in folds | 172 | 0 | 0 | 0 | 0 | 0 |
| All | Hidden | 200738 | 56 | 56 | 261 | 524 | 1861 |
$ pnpm exec tsx inspect-matches.ts <drawings with hidden matches>
| All | 38 | 8 | 30 | 38 | 0 | 0 |
$ pnpm exec tsx check-guarantees.ts upper.json visible.json
isl-2014-g1 2 2 details AP = PM
isl-2021-g6 1 5 details AB = AT
{
  drawings: 169,
  totals: { keys: 6089, open: 1251, fold: 74, details: 780, tag: 0 },
  matches: { open: 0, fold: 0, details: 2, tag: 0 }
}
$ Fresh simulated ratings
| Total | 155 | 49 | 43 | 36 | 27 |
| Final | 169 | 1193 | 2105 | 305 | 423 | 274 | 191 | 529 |
$ Center comparison with a new seed
All seven x 129 distinct inputs
Unavailable objects Counter()
Largest ETC key difference 4.51938e-14
$ Public Chromium, 169 drawings with the converse rules
  169 passed (18.6m)
| All | 82 / 115 | 1 | 14 | 0 |
| All | 85 / 156 | 18 | 24 | 0 |
| All | 169 | 1 | 12 | 3.41 | 9.09 | 20.35 | 0 / 2628 |
$ Paired worker replays at 20 and 30 seconds
| Combined | 20 s | 0 / 2 | 120 | 0 | 0 / 0 | 0 / 2 | 0 / 120 |
| Combined | 30 s | 2 / 2 | 120 | 0 | 0 / 0 | 0 / 2 | 0 / 120 |
$ Phone-sized Special positions, including preview controls and reopening
  169 passed (16.9m)
| All drawings | 169 | 0 | 4002 | 99 | 335 | 944 | 0 | 2.45 | 5.46 | 13.1 |
$ Eight additional built-in examples
  8 passed (1.1m)
$ Nine-point examples, labels, dragging and edits, desktop and phone
  9 passed (1.3m)
  9 passed (1.3m)
$ Four configuration examples, hosted and offline then single file, desktop and phone
  16 passed (2.4m)
  8 passed (1.2m)
$ Separate movable IMO 2026 P2 example, same builds and devices
  4 passed (34.9s)
  2 passed (19.8s)
length { value: 'true', rung: 'numeric' } { kind: 'true' } 50 passed
1 numeric, 200/200 NO = MO

$ Both seeds on the slowest 17 contest drawings, worker time limits
<!-- prettier-ignore -->
| Trials | Limit | Finished | Listed units | Awaiting ranking | Saved goals | Solution steps | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Both rounds | 20 s | 31 / 34 | 882 | 0 | 22 / 24 | 20 / 34 | 0 / 1410 |
| Both rounds | 30 s | 34 / 34 | 882 | 0 | 22 / 24 | 20 / 34 | 0 / 1410 |
$ Separate nine-point example, three time limits per seed
<!-- prettier-ignore -->
| Seed | Limit s | Elapsed s | Stopped | Checks | Awaiting ranking | Nine-point circle | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3426052333 | 20 | 20.13 | yes | 34 | 9 | yes | 0 / 22 |
| 3426052333 | 30 | 30.23 | yes | 34 | 9 | yes | 0 / 22 |
| 3426052333 | 90 | 34.70 | no | 60 | 0 | yes | 0 / 12 |
| 12035 | 20 | 20.14 | yes | 34 | 9 | yes | 0 / 22 |
| 12035 | 30 | 30.84 | yes | 60 | 0 | yes | 0 / 12 |
| 12035 | 90 | 35.59 | no | 60 | 0 | yes | 0 / 12 |
$ Check one example of each automatic search in the hosted application, desktop and phone
  17 passed (1.7m)
  17 passed (1.8m)
$ Check all twelve manual kinds, edit and undo, desktop and phone
  4 passed (17.6s)
$ Current verdict, 50 fresh placements and interval exclusions per manual claim
ratio AM/MB = AE/EC { value: 'true', rung: 'exact over Q' } 50/50 0
ratio_value AB/AE = 3 { value: 'true', rung: 'exact over Q' } 50/50 0
cross_ratio cross_ratio(A, B, C, M) = 2 { value: 'true', rung: 'exact over Q' } 50/50 0
cross_ratio_lines cross_ratio_lines(l, m, n, r, 2) { value: 'true', rung: 'exact over Q' } 50/50 0
length_product AM·EC = MB·AE { value: 'true', rung: 'exact over Q' } 50/50 0
length_sum AE + EB = AB { value: 'true', rung: 'exact over Q' } 50/50 0
similar similar(ABC, DEF) { value: 'true', rung: 'exact over Q' } 50/50 0
similar_direct similar_direct(ABC, DEF) { value: 'true', rung: 'exact over Q' } 50/50 0
similar_opposite similar_opposite(ABC, GHJ) { value: 'true', rung: 'exact over Q' } 50/50 0
congruent congruent(ABC, DEF) { value: 'true', rung: 'exact over Q' } 50/50 0
congruent_direct congruent_direct(ABC, DEF) { value: 'true', rung: 'exact over Q' } 50/50 0
congruent_opposite congruent_opposite(ABC, GHJ) { value: 'true', rung: 'exact over Q' } 50/50 0

$ pnpm verify  (local 7f707d8)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50594110758 / verify / job 156114206764  (7f707d8)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50594110758 / exports / job 156114207000  (7f707d8)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50594110758 / web / job 156114207031  (7f707d8)
  1429 passed (26.9m)
  1246 passed (24.5m)
$ GitHub Actions 50594115004 / verify / job 156114219030  (PR with 7f707d8)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50594115004 / exports / job 156114218721  (PR with 7f707d8)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50594115004 / web / job 156114218903  (PR with 7f707d8)
  1429 passed (27.1m)
  1246 passed (23.5m)
$ pnpm discovery:benchmark --out report.md  (local 2e20512, shared core)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 4010.3 ms, max 30962.9 ms
$ pnpm discovery:benchmark --out report.md  (local 2e20512, separate core)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3614.4 ms, max 14024.6 ms

$ pnpm verify  (local 0ed32f7)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50599529854 / verify / job 156131127821  (0ed32f7)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50599529854 / exports / job 156131127476  (0ed32f7)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50599529854 / web / job 156131127863  (0ed32f7)
  1429 passed (24.9m)
  1246 passed (21.7m)
$ Local public Chromium checks on 0ed32f7, hosted, offline and Pages smoke
  15 passed (1.3m)
$ Single-file build on 0ed32f7, desktop and phone, Chromium with other network requests blocked
  10 passed (1.4m)
$ Chromium, delayed initial connection, desktop and phone, before ADR-0269
  4 failed
  2 passed (20.0s)
$ Same cases after ADR-0269, three public repeats and two internal repeats
  18 passed (31.4s)
  12 passed (24.4s)
$ Internal sharing and pending Write-up browser flows with a delayed storage read, ten repeats each
  20 passed (1.7m)
$ Chromium, public desktop and phone, startup, files, Write-up, persistence and modals
Local browser policy blocked the data URL in the two Backspace cases. CI runs them unchanged.
  110 passed (2.8m)
$ Separate local copy of the two Backspace cases with about.html as the previous page
  2 passed (11.3s)
$ pnpm discovery:benchmark --out report.md
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 4099.5 ms, max 16687.9 ms

$ pnpm verify  (local 02075b6)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50606587676 / verify / job 156153167921  (02075b6)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50606587676 / exports / job 156153168079  (02075b6)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50606587676 / web / job 156153168174  (02075b6)
  1450 passed (33.6m)
  1267 passed (29.6m)
$ PR merge validation 50606591369 / verify / job 156153263535
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ PR merge validation 50606591369 / exports / job 156153264205
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ PR merge validation 50606591369 / web / job 156153263838
  1450 passed (29.0m)
  1267 passed (25.2m)
$ Local Chromium, hosted, offline and Pages tests
  15 passed (1.3m)
$ Single-file exercises in Chromium, network blocked, desktop and phone
  10 passed (1.4m)
$ Angles only, IMO 2026 P2, preview, desktop and phone
  2 passed (50.4s)
$ Angles only, single-file build, desktop and phone, offline
  2 passed (33.3s)
$ Offline recovery checks on the extracted single-file build
  14 passed (30.0s)
Local browser policy blocks file URLs. These exercises used the single-file bytes with networking disabled.
CI opened the actual file URLs in Chromium, Firefox and WebKit.

$ GitHub Actions 50613110841 / web / job 156173721262 (7d9ee1f, attempt 1)
  1450 passed (31.9m)
  1 failed
  4 did not run
  1262 passed (26.7m)
$ Chromium 156.0.8078.79, replay global seed 3058024150 with the original assertion
Configuration-dependent (global test, n = 200, exact over Q: 70 of 199 fail; no orientation-dependent selector; 199 of 200 figures valid)
  1 failed
$ Direct rational angle classification on the same samples (ADR-0270)
3058024150 global true, false, degenerate [ 129, 70, 1 ]
12035 global true, false, degenerate [ 123, 77, 0 ]
218010467 local true, false, degenerate [ 200, 0, 0 ]
$ Chromium 156.0.8078.79, internal flows-claims.spec.ts, one worker, five repeats
  25 passed (1.3m)
$ Separate worksheet runs, printed steps and fresh checks with the discovery benchmark helpers
41 positions all nine conditions true, all four interiors, positions agree with movable construction
41 positions 328 cards 328 independently checked
$ Same 41 positions, with U and V added and no saved claims or circles
41 positions 369 cards 369 independently checked
$ Two radical axes, claim evaluation and separate 50-sample checks
17 true, 17 passed
$ Midpoints and radical axes on the single-file build, desktop and phone, network disabled
  4 passed (32.7s)
$ Discovery mutation probe, 23 changes on eight lines before adding the duplicate checks
File                  |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files             |  83.33 |   83.33 |        6 |         4 |          2 |        0 |       11 |
$ Two surviving changes reproduced in a temporary copy, with the new tests
 Test Files  2 failed (2)
      Tests  2 failed | 6 passed (8)
$ Same tests, original implementation
 Test Files  2 passed (2)
      Tests  8 passed (8)

$ Original and four-check worksheets in Chromium, desktop and phone, single file with network disabled
  4 passed (21.3s)
$ All 30 drawings in the study kit, same single-file test on both screen sizes (02075b6)
  60 passed (4.6m)
$ pnpm discovery:benchmark --out dev.md
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 4658.6 ms, max 19496.0 ms
$ pnpm verify, e07071b, local with a simultaneous Stryker run
 Test Files  3 failed | 825 passed (828)
      Tests  6 failed | 7194 passed (7200)
All six failures reported a test timeout.
$ pnpm exec vitest run apps/web/test/laws/scene-laws.test.ts packages/discovery/test/{corpora,miquel-corner}.test.ts
 Test Files  3 passed (3)
      Tests  102 passed (102)
$ GitHub Actions 50620389054 / verify / job 156196481412 (e07071b)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50620389054 / exports / job 156196481438 (e07071b)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50620389054 / web / job 156196481201 (e07071b)
  1450 passed (24.4m)
  1268 passed (21.6m)
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (initial inventory and cut checks, original groups)
 Test Files  1 failed (1)
      Tests  2 failed | 4 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the new matrix with Stryker 10 and the original scope
99 total jobs, 83 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 83 discovery groups, identical multiset of 26138 mutations.
$ pnpm discovery:benchmark --out benchmark271.md
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3396.1 ms, max 16036.8 ms
$ pnpm verify (1b77539, detached worktree)
 Test Files  829 passed (829)
      Tests  7203 passed (7203)
All files          |   95.56 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50613110841 / verify / job 156192523685 (7d9ee1f, attempt 2)
 Test Files  828 passed (828)
      Tests  7200 passed (7200)
All files          |   95.55 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50613110841 / exports / job 156192524073 (7d9ee1f, attempt 2)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50613110841 / web / job 156192522190 (7d9ee1f, attempt 2)
  1450 passed (34.4m)
  1267 passed (30.2m)
$ pnpm exec vitest run packages/discovery/test/{auxiliary-circles,projection-alias,stated-conditions}.test.ts
  Separate worktree with three incorrect substitutions
 Test Files  3 failed (3)
      Tests  3 failed | 20 passed (23)
  Unmodified discovery code, same three test suites
 Test Files  3 passed (3)
      Tests  23 passed (23)
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (new ids against previous groups)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the revised matrix with Stryker 10 and the original scope
107 total jobs, 91 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 91 discovery groups, identical multiset of 26138 mutations.
$ GitHub Actions 50613110841 / smoke / job 156230462462 (7d9ee1f, attempt 2)
  ✓  1 [pages] › e2e/pages-smoke.spec.ts:11:1 › the site opens, draws an example, and its landing page leads to the app (2.0s)
  ✓  2 [pages] › e2e/pages-smoke.spec.ts:46:1 › the site can search the Euler example and open its configuration (2.4s)
  2 passed (5.5s)
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (new ids against previous groups)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the revised matrix with Stryker 10 and the original scope
110 total jobs, 94 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 94 discovery groups, identical multiset of 26138 mutations.
$ pnpm discovery:benchmark (d62ba68)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 4009.5 ms, max 16654.4 ms
$ GitHub Actions 50630758779 / verify / job 156228780209 (1b77539 before the beta switch)
 Test Files  829 passed (829)
      Tests  7203 passed (7203)
All files          |   95.56 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50630758779 / exports / job 156228780213 (1b77539 before the beta switch)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50630758779 / web / job 156228780004 (1b77539 before the beta switch)
  1450 passed (24.4m)
  1268 passed (21.1m)
$ GitHub Actions 50630762492 / verify / job 156228790819 (1b77539 before the beta switch)
 Test Files  829 passed (829)
      Tests  7203 passed (7203)
All files          |   95.56 |    90.38 |   99.29 |   98.16 |
$ GitHub Actions 50630762492 / exports / job 156228790809 (1b77539 before the beta switch)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50630762492 / web / job 156228790608 (1b77539 before the beta switch)
  1450 passed (34.4m)
  1268 passed (30.2m)
$ pnpm exec vitest run apps/web/test/{public-discovery-beta.test.tsx,discovery-beta.test.ts} (first run, then after implementation)
Test Files  2 failed (2)
Tests  5 failed (5)
Test Files  2 passed (2)
Tests  5 passed (5)
$ Targeted discovery, palette, settings and public boundary tests
Test Files  24 passed (24)
Tests  134 passed (134)
$ Chromium, initial discovery switch, previous claims and contest examples on desktop and phone
6 passed (49.1s)
$ Chromium, discovery-beta.spec.ts (public, then internal)
6 passed (1.0m)
6 passed (55.9s)
$ Chromium, local public build, IMO 2026 P2 angles, phone and desktop (offline HTML with network off, then hosted)
2 passed (25.4s)
2 passed (29.2s)
  The local browser blocks file:// navigation with ERR_BLOCKED_BY_ADMINISTRATOR. The offline run served the HTML bytes directly to the browser. The GitHub jobs check file://.
$ pnpm discovery:benchmark (034f33a)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3895.6 ms, max 16269.1 ms
$ pnpm rules (034f33a)
ok   tolerance: 2503 files scanned, 0 violation(s)
ok   file-length: 2503 files scanned, 0 violation(s)
ok   test-count: 7211 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 2503 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 2503 files scanned, 0 violation(s)
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (new ids against previous groups)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the revised matrix with Stryker 10 and the original scope
113 total jobs, 97 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 97 discovery groups, identical multiset of 26138 mutations.
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (new ids against previous groups)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the revised matrix with Stryker 10 and the original scope
123 total jobs, 107 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 107 discovery groups, identical multiset of 26138 mutations.
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (new ids against previous groups)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the revised matrix with Stryker 10 and the original scope
125 total jobs, 109 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 109 discovery groups, identical multiset of 26138 mutations.
$ pnpm verify (42863f2, clean worktree)
 Test Files  831 passed (831)
      Tests  7211 passed (7211)
All files          |   95.57 |    90.39 |   99.29 |   98.16 |
$ GitHub Actions 50642182891 / verify / job 156264630046 (42863f2)
 Test Files  831 passed (831)
      Tests  7211 passed (7211)
All files          |   95.57 |     90.4 |   99.29 |   98.16 |
$ GitHub Actions 50642182891 / exports / job 156264630256 (42863f2)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50642182891 / web / job 156264630340 (42863f2)
  1456 passed (22.5m)
  1274 passed (19.5m)
$ GitHub Actions 50642189053 / verify / job 156264649489 (42863f2)
 Test Files  831 passed (831)
      Tests  7211 passed (7211)
All files          |   95.57 |    90.39 |   99.29 |   98.16 |
$ GitHub Actions 50642189053 / exports / job 156264649766 (42863f2)
TeX and Asymptote fixtures compiled.
83 inputs: 77 compiled and checked, 6 random documents refused by exportFrame, 0 failed
$ GitHub Actions 50642189053 / web / job 156264649719 (42863f2)
  1456 passed (25.2m)
  1274 passed (22.7m)
$ Local Chromium, 32 drawings on desktop and phone, packaged 42863f2
  64 passed (4.7m)
$ Same drawings and layouts, single file with the network off
  64 passed (5.1m)
$ pnpm discovery:benchmark (f373450)
Development | 48 figures, 49 claims | 33/41 eligible found (80.5%), 1 folded, 0 hidden | above median 0, p90 7 | 0/759 audit failures | median 3561.9 ms, max 16429.9 ms
$ GitHub Actions 50613110828 / mutation-gate / job 156289008174 (7d9ee1f on main before PR 70)
discovery-d: no report (reports/gate/mutation-report-discovery-d/mutation.json)
discovery-i: no report (reports/gate/mutation-report-discovery-i/mutation.json)
discovery-j: no report (reports/gate/mutation-report-discovery-j/mutation.json)
discovery-l: no report (reports/gate/mutation-report-discovery-l/mutation.json)
discovery-angle-closure: no report (reports/gate/mutation-report-discovery-angle-closure/mutation.json)
discovery-angle-lattice: no report (reports/gate/mutation-report-discovery-angle-lattice/mutation.json)
discovery-angle-sources: no report (reports/gate/mutation-report-discovery-angle-sources/mutation.json)
discovery-ratios: no report (reports/gate/mutation-report-discovery-ratios/mutation.json)
discovery-ratio-rows: no report (reports/gate/mutation-report-discovery-ratio-rows/mutation.json)
discovery-lattice: no report (reports/gate/mutation-report-discovery-lattice/mutation.json)
discovery-provenance: no report (reports/gate/mutation-report-discovery-provenance/mutation.json)
discovery-paths: no report (reports/gate/mutation-report-discovery-paths/mutation.json)
discovery-mapping: no report (reports/gate/mutation-report-discovery-mapping/mutation.json)
discovery-aux-search: no report (reports/gate/mutation-report-discovery-aux-search/mutation.json)
discovery-precision: no report (reports/gate/mutation-report-discovery-precision/mutation.json)
discovery-radii: no report (reports/gate/mutation-report-discovery-radii/mutation.json)
discovery-search: no report (reports/gate/mutation-report-discovery-search/mutation.json)
##[error]Process completed with exit code 1.
$ pnpm exec vitest run scripts/mutation-discovery.test.ts (new ids against previous groups)
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
$ pnpm exec vitest run scripts/mutation*.test.ts scripts/stryker-timeouts.test.ts
 Test Files  7 passed (7)
      Tests  43 passed (43)
$ Compare the revised matrix with Stryker 10 and the original scope
128 total jobs, 112 discovery, 26138 mutants in exactly one job, all original parent assignments intact
Original 65 jobs, 146 discovery sources plus index.ts, all split lines owned once
Stryker instrumented 112 discovery groups, identical multiset of 26138 mutations.
```

### Requests

Maintainer review and acceptance remain separate from the requested merge.

## ISL Examples and live contest claims (ADR-0104, ADR-0105)

### Done

- Choose **ISL Examples** beside the logo to start with all 152 Shortlist diagrams. The same browser opens IMO and other examples. It keeps the last choice during the session. The [toolbar checks](../apps/web/e2e/workspace.spec.ts) and [browser flows](../apps/web/e2e/shortlist.spec.ts) exercise the button, filtering, keyboard focus, the phone title and available space for file warnings. The [offline flow](../apps/web/e2e/shortlist-pwa.spec.ts) covers the link from About.
- In **Objects → Claims**, check the current drawing against the stated goal. There are 129 editable claims across 109 Shortlist and 16 IMO figures. [Catalogue tests](../apps/web/test/contest-claims.ts) check the goal and verdict for each example through both text formats. [The 2025 G1 test](../apps/web/e2e/shortlist.spec.ts) moves Q off AP, checks False, undoes to True and opens another figure. The [IMO offline test](../apps/web/e2e/imo-pwa.spec.ts) checks results without a server. Write-ups are unchanged.
- The [fixed-angle tests](../apps/web/test/contest-angle.test.ts) check expressions such as `claim ∠XIY = 120°` through reflection, degenerate rays, numeric spellings and reload. [Placement and intersection tests](../apps/web/test/contest-starts.test.ts) check four opening diagrams over the rationals, reflection in 2023 G5 and distinct intersections in 2023 G8.

### Not done

[43 Shortlist and one IMO diagram](examples-source.md#claims-in-the-examples) have no preset claim. The table explains the missing relations and questions that need more than one drawing or would give away an answer. In 2006 G7 the claim checks similarity and leaves the ratio open.

### Known bugs and limits

Results describe the current drawing. Dragging can break a hypothesis or change which branch is selected. The initial placements in 2007 G3, 2009 G2 and 2014 G6 now use exact fractions. The **Move such that** commands still give numerical placements when run again. In those three problems and 2020 G1, an exact claim can read False after a new snap. The Text comments flag rounding next to the commands.

### Uncertain

None.

### Changed frozen tests

- [ADR-0104](adr/0104-examples-toolbar.md) replaces Quick open with the toolbar button. `apps/web/e2e/helpers.ts` chooses an example through the dialog, `apps/web/e2e/flows-keyboard.spec.ts` checks navigation and typing on the real control, and `apps/web/test/examples-keys.test.ts` checks rendering and keyboard routing in place of the select filter.
- [ADR-0105](adr/0105-contest-claims.md) makes `∠ABC = 3` valid. The unsupported-relation case in `packages/lang/test/diagnostics.test.ts` now uses `∠ABC = AB`. The fixed-angle tests check the original input as valid.
- Newer catalogue and browser tests also changed. `shortlist.test.ts` and `imo-examples.test.ts` check the reviewed goals in place of requiring empty claim lists. `shortlist-geometry.ts` has a comment update. The workspace, Shortlist, IMO and related PWA flows use the new button and exercise the live results. No tolerances changed.

### Acceptance command output

Local `pnpm verify` used a Windows launcher for the pinned workspace tools. The first broad Playwright run covered examples, keyboard, files, recovery, claims, workspace and offline use. The focused public and internal runs below include the final compact title and WebKit resize regression. In a separate offline Chromium session, all 169 contest diagrams opened through the toolbar. The downloaded Markdown matched each file’s Write-up. Each of the 169 figures also saved, reopened and saved again with byte-identical `.geo` content. All 129 initial results were True and the other 44 diagrams showed no claim. A separate check changed one input at a time in the 133 Shortlist figures without numerical placements. Across four step sizes, 41 of 3,904 edits failed a starting-configuration check, for instance by separating circles. The other configurations yielded 2,766 claim evaluations in 98 diagrams with claims, all True. All 25 documented Move commands in the two collections snapped from four nearby positions each.

```text
All matched files use Prettier code style!
✔ no dependency violations found (1194 modules, 6777 dependencies cruised)
ok   test-count: 6274 tests, floor 4863, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
Test Files  635 passed (635)
Tests  6274 passed (6274)
Statements   : 95.51% ( 23318/24413 )
Branches     : 89.53% ( 19377/21642 )
Functions    : 99.13% ( 5022/5066 )
Lines        : 97.67% ( 19270/19728 )
584 passed (9.9m)
184 passed (3.7m)
181 passed (3.9m)
{"tag":"local-chromium-1400","summary":{"total":169,"isl":152,"imo":17,"checks":129,"unchecked":44,"text":0,"math":2985,"source":169,"same":169},"errors":[]}
{"label":"local-chromium-all","finished":169,"nCheck":129,"dragged":1,"errors":[]}
```

### Requests

None. No new runtime dependencies.

## IMO Shortlist geometry, 2006–2025 (ADR-0103)

### Done

- Browse 152 editable [Shortlist diagrams](examples-source.md) from all 20 years with the English statements from the official booklets. The [catalogue tests](../apps/web/test/shortlist-coverage.test.ts) check the G numbers, nine shared IMO constructions and 23 Move commands. [Portable document checks](../apps/web/test/shortlist.test.ts) exercise every save, reload and formula. Each year has a [geometry suite](../apps/web/test/shortlist-2025.test.ts) for the supplied configurations.
- In **More actions → Browse examples**, filter by collection, year and number or search the statements. Preview a diagram or read its question before opening it. The [browser tests](../apps/web/e2e/shortlist.spec.ts) cover keyboard control, recovery, a layered construction, phone rotation, framing and the Shortlist link. The [offline test](../apps/web/e2e/shortlist-pwa.spec.ts) follows that link from About with the server stopped. [Decision](adr/0103-shortlist-examples.md)
- [Move such that](../packages/editor/test/move-zero-distance.test.ts) samples both sides of a line when looking for zero point-to-line distance. It still checks the original condition before snapping. The tests displace all 23 Shortlist placements in four directions and exercise 2007 G4 in each browser.

### Not done

The four combinatorial questions without a specific diagram to construct are outside the requested selection. These are 2008 G5, 2017 G8, 2020 G9 and 2021 G3 (both versions). No solutions or answer checks appear in the examples.

### Known bugs and limits

Dragging can change an assumed order or branch. In 19 examples, **Move such that** supplies numerical placements. The commands in **Text** can be run again. Families of configurations use representative instances. In particular 2016 G3 and 2019 G8 illustrate the hypotheses and leave the requested sets and function to the reader. Some links to the official booklets open pages with solutions.

### Uncertain

Numerical checks apply to the opening figures. They make no assertion about the general case.

### Changed frozen tests

None.

### Acceptance command output

Local `pnpm verify` and the focused Playwright run for Shortlist, About, IMO, Move and the offline PWA on Windows. A local launcher resolved the workspace's pinned command-line tools for POSIX commands. Offline Chromium opened all 152 examples and compared the downloaded Markdown with each file’s Write-up. Two fresh profiles saved and reopened 76 drawings each. Keyboard checks covered all 178 previews. The browser fit all 16 tested screen sizes, including 568 × 320. All 23 Move commands plotted their conditions and snapped in the browser. A local check reran the geometry assertions after 976 small changes of one input at a time across the 133 examples without a Move placement.

```text
All matched files use Prettier code style!
✔ no dependency violations found (1193 modules, 6774 dependencies cruised)
ok   test-count: 6255 tests, floor 4863, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
Test Files  633 passed (633)
     Tests  6255 passed (6255)
Statements   : 95.5% ( 23297/24393 )
Branches     : 89.5% ( 19353/21622 )
Functions    : 99.13% ( 5019/5063 )
Lines        : 97.67% ( 19252/19710 )
97 passed (1.8m)
{"count":152,"errors":[]}
```

### Requests

None. No new runtime dependencies.

## Trace, the tool palette and release fixes (ADR-0100–0102)

### Done

- **Points → Trace** (`*`) constructs named loci and envelopes. Use `trace X,Y by D` for two simultaneous paths. `trace(X, P, c)` takes a free point P and an independent path c. **Explore** recovers configurations, including multiple visits. An uninterrupted sweep returns to the exact starting definition. Pause keeps the current position as one undoable gesture. [Examples and controls](workspace.md#trace-a-point-or-a-line) · [Decision](adr/0100-constructed-traces.md) · [Numerical tests](../packages/kernel/test/trace-geometry.test.ts) · [Editor](../packages/editor/test/trace-control.test.ts) · [Browsers](../apps/web/e2e/trace.spec.ts)
- Select, style, label, hide and reopen traces like other constructions. Attach a point with `on(k, t)` or use `trace_fit(k)` to draw the full fitted figure. [Gliders](../packages/editor/test/trace-glider-position.test.ts) · [Picking and bounds](../packages/scene/test/trace-hit-bounds.test.ts) · [Exports](../packages/export/test/trace.test.ts)
- Recognize a fixed pivot even when the supporting lines turn slowly. [Sampling tests](../packages/kernel/test/trace-sample.test.ts) cover both concurrence and a small moving curve. [All 17 IMO drawings](../packages/editor/test/trace-imo.test.ts) exercise construction, motion and reopening a fitted trace.
- **Draw line** records `trace_fit(k, "line")`, so ordinary [line and circle intersections](../packages/editor/test/trace-intersections.test.ts) keep the right number of branches. A fit with an explicit shape becomes undefined if that shape changes.
- All tools use the same ink and blue drawing conventions. The external bisector shows an extended arm. Quick keeps the selected button in place. The share checkbox has a bounded target. Find a tool recognizes Tangent at point and the Arc midpoint recipe. [Palette decision](adr/0101-tool-icons-and-palette.md) · [Palette and sharing](../apps/web/e2e/palette-workspace.spec.ts) · [Search](../packages/editor/test/olympiad-search.test.ts)
- Stabilize [unit distance ratios](../packages/editor/test/unit-distance-ratio.test.ts), reject [spurious near-collinear circles](../packages/editor/test/move-incidence.test.ts) in Move and [register geometry saves immediately](../apps/web/test/geometry-save.test.ts). Preserve the two selected curves after a [wrong Second intersection pick](../apps/web/e2e/second-intersection-workspace.spec.ts). Space [angle values in drawings and exports](../packages/export/test/angle-spacing.test.ts), keep an automatic [phone fit after edits](../apps/web/e2e/navigation-workspace.spec.ts), and isolate [dialog undo](../apps/web/e2e/modal-safety.spec.ts). [Decision](adr/0102-release-regressions.md)
- Account for coordinate rounding on short measured segments before computing an external division point. [Browser regressions](../apps/web/e2e/release-workspace.spec.ts) check the displayed distance against the claim before and after a reload and exercise the Snap button on both impossible and valid conditions.

### Not done

Raw sampled paths have no general intersection solver. Use the recognized supporting figure for downstream constructions. Trace samples one input at a time.

### Known bugs and limits

Finite sweeps can miss small branches, especially near poles or a short admissible interval. Use a narrower segment in that case. An autosave requires a completed browser storage transaction. Browsers may suppress unload warnings.

### Uncertain

Shape classifications and geometric clues are numerical observations. A supporting figure can extend beyond the attained set.

### Changed frozen tests

[ADR-0100](adr/0100-constructed-traces.md) extends the exact `cline.test.ts` error by one signature, `on(trace, number)`. The other kernel edits add registry and export entries, capability witnesses, degenerate cases, differential generators and a midpoint property. The editor surface check adds the Trace subpath. Modal safety adds a command-buffer assertion. The [rename layout test](../apps/web/e2e/interaction-layout.spec.ts) holds the storage callback during a click and verifies completion afterward ([ADR-0102](adr/0102-release-regressions.md)). Existing example baselines, tolerances, cases and assertions remain in force.

### Acceptance command output

The local `pnpm verify` run includes the measured ratios, explicit fit shapes and two regression tests for [turns and jumps](../packages/kernel/test/trace-sample.test.ts). The focused browser runs covered the IMO drawings, dialog isolation, a pending rename, concurrence and constructing intersections on fits. On Windows, Node launched the workspace's pinned tools for POSIX command names. Local pdfLaTeX compiled both TikZ variants of all 23 inputs. Windows MiKTeX's Asymptote process failed even on a standalone label outside Geomira. The Linux export job passed with the new fixture alongside the original set.

```text
All matched files use Prettier code style!
✔ no dependency violations found (1188 modules, 6758 dependencies cruised)
Test Files  610 passed (610)
     Tests  5769 passed (5769)
Statements   : 95.5% ( 23278/24374 )
Branches     : 89.47% ( 19324/21596 )
Functions    : 99.13% ( 5015/5059 )
Lines        : 97.67% ( 19237/19695 )
345 passed (8.2m)
28 passed (53.5s)
106 passed (2.7m)
```

### Requests

None. No new runtime dependencies.

## Move such that with up to four conditions (ADR-0099)

**Points → Move such that** starts with one condition. **Add condition** appends another, up to four. Type the same conditions with `and` in the command bar. Each row matches its locus by colour and stroke pattern. The drawing fades during preview. Minimize the legend to see a crossing and zoom without reopening it. [Walkthrough with IMO 2026 P2](workspace.md) · [Decision](adr/0099-four-move-conditions.md) · [Form and preview tests](../apps/web/e2e/move-conditions.spec.ts)

Snapping checks every condition again after rebuilding the figure. The search can miss positions in the visible area. A condition that holds throughout a region produces no mesh there. [Numerical checks and all 24 orderings](../packages/editor/test/move-multiple.test.ts) · [Joining adjacent samples](../apps/web/test/move-path.test.ts) · [Three angle conditions and zoom](../apps/web/e2e/move-such-that.spec.ts)

Verification also caught a stale canvas font after a text box, and a Firefox run in which the 500 ms automatic apply fired before the native press. Box text and subsequent point labels now share one font cache. The browser test pauses its clock until pointer-down. The application timer is unchanged. [Layered label regression](../apps/web/test/laws/label-hit-laws.test.ts) · [Native input](../apps/web/e2e/draft-pointer-layout.spec.ts)

The editor [surface check](../packages/editor/test/exports.test.ts) lists two additional constants on the Move subpath introduced after `run-16c`. No frozen assertion was removed. Local `pnpm verify` passed all 5,611 tests in 589 files. A separate run with the original failing seed passed 600 generated label examples. The public Playwright selection passed 189 cases and the internal selection passed 112, including phone and standalone builds.

## IMO examples and claim results in Objects (ADR-0098)

**More actions → Examples** includes 17 IMO geometry problems from 2015–2026. Each opens with a question in Write-up and a link to the original paper. [Source index and numerical placements](examples-source.md) · [Saved diagrams](../apps/web/test/imo-examples.test.ts) · [Geometric hypotheses](../apps/web/test/imo-constructions.test.ts)

**Objects → Claims** retains each current result after its notice disappears. A saved claim is reevaluated quietly on opening. Write-up also accepts Ctrl+Shift+Z for redo on Windows. [Decision](adr/0098-imo-examples-and-object-claims.md) · [Claim lifecycle](../apps/web/e2e/object-claims.spec.ts) · [Example browsing and dragging](../apps/web/e2e/imo-examples.spec.ts) · [Offline use](../apps/web/e2e/imo-pwa.spec.ts)

Local `pnpm verify` passed with 587 files and 5,597 tests, including 52 example checks. The public Playwright selection passed 155 cases across Chromium, Firefox, WebKit, phone layout, local HTML and offline use. These include saving 2023 P6, reopening it on the triangle and fitting its full circles. No frozen tests changed.

## Interactive About page

The About page opens with a draggable Simson line. The optional orthocenter and trace give two ways to explore the figure. Four links open the corresponding bundled constructions in the editor. The page describes current-figure checks, editable file sharing and handout export.

Local checks passed for `pnpm verify` (585 files, 5,545 tests), the public build under `/geomira/` and 26 Playwright cases across the About, Pages smoke, PWA and release download suites. [Geometric checks at 360 positions](../apps/web/test/landing-geometry.test.ts) · [Browser interactions, examples and commands](../apps/web/e2e/about-page.spec.ts)

## PDF handouts (ADR-0097)

The handout composer supports a title block, per-diagram layers and framing, and Markdown sections between figures. Local browser checks covered the hosted and standalone builds in Chromium, Firefox and WebKit, including a saved inversion view. A Chromium PDF regression checks page count, landscape Letter dimensions and label height after resizing. Local acceptance results were `pnpm verify` (584 test files, 5,544 tests passed) and the handout browser suite (15 passed). [Design](adr/0097-pdf-handouts.md) · [Browser scenarios](../apps/web/e2e/handout.spec.ts) · [PDF regression](../apps/web/e2e/flows-handoutpdf.spec.ts)

## Reopening large local downloads (ADR-0095)

Opening a local file larger than 2 MiB asks for confirmation. This allows a valid document at the threshold to grow during formatting and still reopen with its comments and annotations. [ADR-0095](adr/0095-large-local-files.md) · [File round-trip regression](../apps/web/e2e/document-files.spec.ts)

## Freehand ink in the Text panel (ADR-0094)

The Text panel shows construction commands without the pen coordinates generated by Draw. The canvas, portable files, and local recovery retain the strokes. The browser regression checks the canvas colours and the actual downloaded coordinates through a script edit and file reopen. [ADR-0094](adr/0094-ink-in-the-script-editor.md) · [Lecture ink regression](../apps/web/e2e/lecture-ink.spec.ts)

## December 11 release blocker fixes

- Pending conditional-point placement follows the open document and the original construction. A replacement file can reuse the same numeric ID for a midpoint, and saving that file preserves its midpoint definition. [Document replacement regression](../apps/web/e2e/document-files.spec.ts) · [Placement lifecycle tests](../apps/web/e2e/flows-placement.spec.ts)
- For `A=(0,0)`, `B=(3,0)`, and `P on segment AB such that PA/PB = 1.0000000000000002`, the board now shows distances of 1.50 and 1.50. Their displayed ratio of 1.00 agrees with the exact claim at the displayed precision. [Public claim regression](../apps/web/e2e/visible-claims.spec.ts) · [Numerical regressions](../packages/lang/test/ratio-conditioning.test.ts)
- **Export → Share .geo file** downloads the figure and ink. Selecting **Include write-up** adds the notes. New shares use files, and previously issued links still open. [ADR-0096](adr/0096-share-documents-as-files.md) · [Share and save regressions](../apps/web/e2e/writeup.spec.ts)

All three browser regressions failed on the previously published build (`1be9d73`) and passed on the local corrected site in Chromium, Firefox, and WebKit.

## Visible claim annotations (ADR-0093)

Claims gain figure marks and three-second current-figure feedback on entry and on changes of truth value. The public release tests retain their checks against running local/global testing and discovery and distinguish the dedicated current-figure worker. Frozen-test updates cover the new expression evaluator export and the claim-owned drawing paths in export comparisons and picking laws. See [ADR-0093](adr/0093-visible-claim-annotations.md).

## Script wrapping and command shorthand (ADR-0092)

The editor defaults to soft wrapping and remembers the View setting. The command bar assigns construction names and creates acute, right and isosceles triangles. [ADR-0092](adr/0092-script-wrapping-and-command-shorthand.md) records the naming and placement conventions.

Local checks on 2026-12-10 passed for the web build, the nine command shorthand tests, and 21 browser cases covering wrapped diagnostics, preference persistence and dependent command-bar constructions across the web and single-file builds.

## Palette by task (ADR-0091): ACCEPTED (CI green on f4aa7bb, 2026-12-09)

[ADR-0091](adr/0091-palette-by-task.md) groups the tools by task, makes the palette larger, lets groups fold and floats the notices over the figure. CI is the source of truth; local results are below.

### Done

- **Groups by task.**
  - Triangle holds everything that takes A, B, C. Each centre sits beside its circle: O with the circumcircle, I with the incircle, the excenter with the excircle and N with the nine-point circle. Then come G and H, the symmedian point with the symmedian, the internal and external bisectors, and the isogonal conjugate with the Kimberling centre.
  - Two circles holds the radical axis and centre, the two similitude centres and the common tangents.
  - Maps holds reflect, rotate, translate, homothety, spiral similarity and its centre, the inversions (including √(bc), √(bc/2) and the feet inversion), the projective map, sending a line to infinity, applying a map and the layer from a transform.
  - Tests:
    - `packages/editor/test/tool-groups-task.test.ts`
    - `packages/editor/test/tool-groups.test.ts`
    - `apps/web/e2e/flows-centers.spec.ts`
    - `apps/web/e2e/flows-projective.spec.ts`
- **Larger palette.** The palette column is 124 px wide. Buttons are 46 px tall on desktop and 48 px on phones, with 30 px icons. A centre shows one big italic letter (O, I, G, H, N …).
  - Tests:
    - `apps/web/test/design.test.tsx`
    - `apps/web/e2e/public-layout.spec.ts` (screenshots)
- **Folding groups.** A group heading is a button with `aria-expanded`. A folded group still shows its chosen tool. Folded groups survive a reload and are validated on read. The headings and tools share the palette's one tab stop.
  - Tests: `apps/web/test/palette-notices.test.tsx`
- **Floating notices.** A notice floats over the top of the figure, so the canvas keeps its size. Info and warning notices close themselves after 3 s, longer for long text, up to 8 s. Hovering or focusing a notice keeps it open, and leaving starts the full time again. The following stay until closed:
  - errors;
  - notices with parse diagnostics;
  - recipe steps;
  - the name refusal (ADR-0070).
  - Tests:
    - `apps/web/test/palette-notices.test.tsx`: the life of each kind of notice, and the timer with an injected clock
    - `apps/web/e2e/flows-findtools.spec.ts`: recipe steps

### Not done

- Firefox and WebKit were not run locally; only Chromium is installed here. They run in CI.

### Known bugs

None known.

### Uncertain

None. The change involves no mathematics.

### Changed frozen tests (ADR-0091)

These changes are only to the expected group ids or labels. Each file is listed in the ADR:

- `packages/editor/test/tool-groups.test.ts`
- `packages/editor/test/projective-tools.test.ts`
- `packages/editor/test/inversion-tools.test.ts`
- `packages/editor/test/inversion-presets-tools.test.ts`
- `packages/editor/test/common-tangents-tool.test.ts`
- `packages/editor/test/symmedian-point-tool.test.ts`
- `packages/editor/test/centers.test.ts`
- `packages/editor/test/geomdraw-tools-more.test.ts`
- `packages/editor/test/maps-and-v11-tools.test.ts`
- `apps/web/e2e/flows-centers.spec.ts`
- `apps/web/e2e/flows-projective.spec.ts`

Screenshot baselines replaced with the CI render (from the GUI review images job on d063981, which installs the same browsers and fonts as validation). The palette is larger and each group heading has a fold arrow; nothing else changed:

- `apps/web/e2e/public-layout.spec.ts-snapshots/public-workspace-desktop-linux.png`
- `apps/web/e2e/flows-design.spec.ts-snapshots/main-desktop-desktop-linux.png`
- `apps/web/e2e/flows-design.spec.ts-snapshots/claims-desktop-desktop-linux.png`

The phone screenshots (public-layout mobile, design-mobile phone) still matched in CI, so they are unchanged.

The wider palette leaves a narrower canvas: 836 px instead of 856 px in the 1280 px desktop test window. Each figure is refitted to it, at a slightly smaller scale. The Simson figure only moves 10 px. These desktop baselines were replaced with CI's render on d3abb3d, the same in the public and internal runs:

- `apps/web/e2e/scene.spec.ts-snapshots/`, internal and `public-` versions of each:
  - `euler-line-desktop-linux.png`
  - `nine-point-circle-desktop-linux.png`
  - `reflection-layer-desktop-linux.png`
- `apps/web/e2e/flows-export.spec.ts-snapshots/` (the PNG export goldens):
  - `euler-line-desktop-linux.png`
  - `feuerbach-desktop-linux.png`
  - `incenter-excenter-desktop-linux.png`
  - `miquel-desktop-linux.png`
  - `nine-point-circle-desktop-linux.png`
  - `radical-axes-desktop-linux.png`
  - `reflection-layer-desktop-linux.png`
  - `simson-desktop-linux.png`

`packages/editor/test/tool-search.test.ts` is newer than run-16c, so it is not frozen. "npc" now lists the nine-point centre first, because search ties follow palette order.

### Acceptance command output

`pnpm verify` (local, Chromium not involved):

```
✔ no dependency violations found (1118 modules, 6382 dependencies cruised)
ok   tolerance: 1644 files scanned, 0 violation(s)
ok   file-length: 1644 files scanned, 0 violation(s)
ok   test-count: 5491 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 1644 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1644 files scanned, 0 violation(s)
 Test Files  575 passed (575)
      Tests  5491 passed (5491)
All files          |   95.63 |    89.38 |   99.22 |   97.72 |
```

CI on f4aa7bb, `ci` run 48349785917 (pull_request), all jobs green:

```
validate / verify   every rule check ok, Test Files 575 passed (575)
validate / web      public e2e 1030 passed; internal e2e 896 passed
validate / exports  success
validate / candidate success
GUI review images (diagnostic) success
```

Local Chromium e2e, on the affected specs only:

- Public: 155 passed. 3 failed: the two public-layout screenshots, as expected, and the recipe check, which has since been fixed to read the floating notice.
- Internal: 45 passed. 3 screenshot failures were expected: flows-design main and claims, and design-mobile phone.

### Requests

- Review the regrouping and the new screenshots.

## Move such that

The command bar and text editor accept `n()` for `intersect()`, `l()` for `line()`, `s()` for `segment()`, `c()` for `circle()`, and either `m()` or `mid()` for `midpoint()`. Given a known common point P, `n2(u,v,P)` finds the other intersection. The round-trip tests in `geomdraw-notation.test.ts` cover nested calls, bare object names, both branches, two circles and a line with a circle.

[ADR-0090](adr/0090-move-such-that.md) adds numerical locus plotting and snapping for one free point and up to two conditions. The tangent-circle fixture checks both loci, the selected intersection branches, the two length conditions and the rescaled value of IK². Editor checks cover undo, save/reopen, assumptions, undefined measurements and stale previews. Desktop and phone Chromium checks cover the Points palette, the typed command, choosing a crossing, clicking a single locus, cancelling and loading the example file.

The frozen public-export tests for `claims`, `editor`, `lang` and `num` add the new module and tolerance entries under ADR-0090.

With the merged toolbar and construction aliases, `pnpm verify` passed all 5,475 tests across 573 files. The desktop and phone toolbar and move flows passed 13 checks. Chromium and Firefox both snapped and reopened the tangent-circle example at A = (0.1617910546, 0.8729170436). The command bar accepted all seven shorthand names in both browsers.

## Finding tools (ADR-0089): ACCEPTED

[ADR-0089](adr/0089-toolbar-findability.md) covers search by other names, recipes, the tool card, the quick bar, pick guidance, building from the selection, the Centers regrouping and the icon pass. CI is the source of truth; local results are below.

### Done

- **Search ranks by how the query names a tool.** Results show the tool's icon, group, key, the name matched, its help and its text form (`P = midpoint(A, B)`). Every tool has at least one other name (`O`, `X(3)`, `Lemoine point`, `altitude`, `mirror` …).
  - Tests:
    - `packages/editor/test/tool-search.test.ts`
    - `packages/editor/test/tool-form.test.ts`: every text form parses and resolves in a document with its placeholders
    - `apps/web/test/tool-search-rank.test.ts`
    - `apps/web/e2e/flows-findtools.spec.ts`
- **Kimberling centres by number and name.** "Nagel point" or "X(8)" chooses the Kimberling tool with 8 filled in.
  - Tests:
    - `packages/editor/test/tool-search.test.ts`
    - `apps/web/e2e/flows-findtools.spec.ts`: three clicks give `X_8 = kimberling(A, B, C, 8)`
- **Recipes**: median, altitude, Euler line, antipode, midline, medial triangle, orthic triangle, Simson line, Miquel point. Choosing one chooses its first tool and shows its numbered steps until closed.
  - Tests:
    - `packages/editor/test/tool-search.test.ts`
    - `apps/web/test/toolbar-findability.test.tsx`
    - `apps/web/e2e/flows-findtools.spec.ts`
- **The tool card** replaces the `title` tooltip. A mouse resting on a tool or keyboard focus shows a passing card. A right click, Shift+F10 or a held touch keeps it open, with Use tool and Pin to quick bar. Escape or a press elsewhere closes it, and the click that ends a held touch chooses nothing.
  - Tests:
    - `apps/web/test/toolbar-findability.test.tsx`: the controller's rules with an injected timer
    - `apps/web/test/design.test.tsx`
    - `apps/web/e2e/flows-findtools.spec.ts`
- **Quick bar**: pinned tools, then recent ones in palette order, with Move left out. Pins survive a reload and are validated on read.
  - Tests:
    - `apps/web/test/toolbar-findability.test.tsx`
    - `apps/web/e2e/flows-findtools.spec.ts`
- **Pick guidance**: the objects the next pick may take get a faint ring.
  - Tests:
    - `packages/editor/test/pick-targets.test.ts`
    - `apps/web/test/toolbar-findability.test.tsx`: the target ring is fainter than hover and the figure is drawn unchanged under it
- **Build from the selection**, with a preview on hover or focus. One click is one history entry and keeps Move and the selection. Every suggestion builds exactly what choosing the tool would.
  - Tests:
    - `packages/editor/test/selection-build.test.ts`
    - `apps/web/test/toolbar-findability.test.tsx`
    - `apps/web/e2e/flows-findtools.spec.ts`
- **The symmedian point is in Centers**, after the excenter.
  - Test: `packages/editor/test/symmedian-point-tool.test.ts`
- **Icon pass.** Each centre draws its own construction and keeps its letter, now readable, and the symmedian point gets K. The symmedian, isogonal conjugate, excircle, pole/polar and √(bc)/√(bc/2) icons were redrawn.
  - Test: `apps/web/test/toolbar-findability.test.tsx` ("no two tools share an icon", the K and X letters)

### Not done

- Firefox and WebKit were not run locally (only Chromium is installed here). They run in CI.
- Renaming Text / Add Text and moving Move out of Points were considered and not done (ADR-0089, Alternatives).

### Known bugs

None known in this change. Locally, `document-files.spec.ts:21` and the mobile `public-layout` screenshot (text rendering only) also fail on main with this machine's Chromium.

### Uncertain

- The other names in `packages/editor/src/tool-aliases.ts` and the recipes in `packages/editor/src/tool-recipes.ts` are standard terms and textbook definitions written from memory. Please review them. Points to check:
  - "pedal line" as another name of the Simson line;
  - "Grebe point" for the symmedian point;
  - "Euler circle" and "Feuerbach circle" for the nine-point circle;
  - "Miquel point of a quadrilateral" for the spiral center.
- The Kimberling names in `packages/editor/src/kimberling-names.ts` were copied verbatim from the ETC page headings on 2026-12-09. The page was not re-read for later edits.

### Changed frozen tests

Under ADR-0089:

- `packages/editor/test/symmedian-point-tool.test.ts`: the symmedian point sits after the excenter in Centers, no longer beside the symmedian in Lines.
- `apps/web/test/design.test.tsx`: the palette button's text is asserted in `aria-description` instead of `title`. The text is the same.
- `packages/editor/test/exports.test.ts`: additive only (the four new subpaths).

### Acceptance command output

`pnpm verify` (local, at fce6614):

```
apps/web typecheck: Done
eslint . --max-warnings 0 && prettier --check .
All matched files use Prettier code style!
✔ no dependency violations found (1106 modules, 6317 dependencies cruised)
ok   tolerance: 1631 files scanned, 0 violation(s)
ok   file-length: 1631 files scanned, 0 violation(s)
ok   test-count: 5463 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 1631 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1631 files scanned, 0 violation(s)
 Test Files  571 passed (571)
      Tests  5463 passed (5463)
All files          |   95.76 |    89.49 |   99.42 |   97.79 |
exit 0
```

Playwright, local Chromium only (`/opt/pw-browsers/chromium`), before the last two fixes:

- Public suite: 398 passed, 5 failed.
  - `document-files.spec.ts:21`, desktop and mobile: also fails on main here.
  - Mobile `public-layout.spec.ts:55`: the screenshot differs only in text rendering, as on main here.
  - `persistence.spec.ts:160`: timed out under load and passes alone.
  - `flows-projective.spec.ts:33`: a hidden description span matched `getByText`. The descriptions moved to `aria-description`, and the spec then passed, with the 52 tests of the affected specs.
- Internal suite: 420 passed, 8 failed.
  - Six also fail on main here: `document-files:21` ×2, `flows-review:85`, and three mobile `scene.spec.ts` screenshots.
  - The other two are the Claims panel (`flows-design:28`) and phone layout (`design-mobile:31`) screenshots. Both pass in CI against the existing baselines (below), so the local differences are this machine's text rendering. No baseline changed.

CI on pull request #55 (`ci` run 48299106984, head 7c9c3e7), job `validate / web`:

```
✓ [desktop] › e2e/flows-findtools.spec.ts:19:1 › search finds a Kimberling centre by its name and a recipe by its title
✓ [desktop] › e2e/flows-findtools.spec.ts:45:1 › the tool card shows a tool before it is chosen, and pins it to the quick bar
✓ [desktop] › e2e/flows-findtools.spec.ts:75:1 › the selection offers the tools that build from it; one click builds
  1020 passed (19.8m)
✓ [mobile] › e2e/design-mobile.spec.ts:31:1 › screenshot baseline: the phone layout
✓ [desktop] › e2e/flows-design.spec.ts:28:1 › screenshot baseline: the Claims panel after a local test (seed masked)
  886 passed (17.0m)
```

`validate / verify`, `validate / exports` and `validate / candidate` also passed, and so did `deploy`'s validation of the pushed branch, `GUI review images` and `nightly`.

### Requests

None.

## Kimberling triangle centers

[ADR-0088](adr/0088-kimberling-centers.md) adds X(1) through X(200) to the Centers palette and the text language. Both ETC search coordinates matched for every index. The kernel tests also cover ideal points, singular triangles, and rotation of a right triangle. The editor tests check a moved vertex, a dependent midpoint, and reopening. All three desktop Chromium tests in `flows-centers.spec.ts` passed locally.

Changed frozen test under ADR-0088. The symmetry test in `construction-key.test.ts` accepts a literal index alongside its existing named arguments.

## Points satisfying a condition

Saved conditional points use `condition_member(branch_P, "choose")` until a position is chosen. Generated positions on a locus use round-trip decimals. The language and editor checks passed 39 tests across `condition-position.test.ts`, `conditional-points.test.ts` and `conditional-point.test.ts`. The browser placement and dialog checks passed all four desktop and mobile cases. The IMO 2019 P2 diagram retained its intersections across 12 configurations and a save/reopen.

[ADR-0087](adr/0087-point-satisfying-a-condition.md) covers conditional points, their persistent names and interactive locus placement. Regression coverage includes the language, editor and browser flows in `conditional-point.test.ts`, `conditional-points.test.ts` and `flows-condition.spec.ts`.

The condition dialog accepts `angle APB` from a keyboard. The shared-arm equality `angle APB = angle APC` is supported along BC. Its exterior rays and isolated foot keep their own placement keys through dragging and reopening. The selector can be expanded in the compact dialog. Local Chromium results for `condition-dialog.spec.ts` and `flows-condition.spec.ts` were `4 passed` across desktop and phone.

## Text boxes, the Projective Geometry group and signed cross ratios: ACCEPTED (2026-12-07)

ACCEPTED once CI on the pull request is green (CI is the source of truth). Local results are below.

### Done

- **Add Text as a text box** ([ADR-0085](adr/0085-text-boxes.md)). Add Text (Marks group, key `_`) opens a focused box at once. Prose and `$$…$$` formulas are typed straight away. A formula is typeset by KaTeX when the box is left, and its source is shown again when the box is reopened. An unclosed `$$` stays as typed. The box is dragged by its grip, and its text stays selectable. Font, size, colour, background and width are set in the style card or the language (`[box, font=serif, size=24, fill=yellow, box_width=200]`). One typing session is one undo. A box left empty makes nothing. Old texts without `box` open, draw and export exactly as before. TikZ, Asymptote, SVG and PNG exports write the box, and formulas go to TeX only when they are surely valid.
  - Tests:
    - `packages/lang/test/text-box-attrs.test.ts`
    - `packages/scene/test/text-box.test.ts`
    - `packages/editor/test/text-box.test.ts`
    - `packages/export/test/text-box-export.test.ts`, with the `tests/fixtures/export-boxes/text-boxes.geo` fixture for CI's TeX compile. It sits in its own folder so the frozen figure baselines of Runs 16a and 16b, which list every file of `tests/fixtures/export`, still check every existing figure unchanged
    - `apps/web/e2e/flows-textbox.spec.ts` (Chromium: add and type, typeset, reopen, incomplete formula, drag, undo/redo, style, reload).
- **The Projective Geometry group and the line at infinity** ([ADR-0086](adr/0086-projective-group-line-at-infinity.md)). The group holds pole, polar, harmonic conjugates (points and lines), the projective map 4→4, send a line to infinity, the cross ratios and the line at infinity. Points at infinity and ℓ∞ are picked in the objects panel.
  - Tests:
    - `packages/editor/test/projective-tools.test.ts`
    - `packages/kernel/test/helpers/degenerate-infinity.ts`
    - `apps/web/e2e/flows-projective.spec.ts`
- **Signed ordered cross ratio** (`cross_ratio`): four collinear or concyclic points (a point at infinity by the limit), or a pencil of four concurrent lines.
  - Acceptance results: unit square → 2; last two swapped → 1/2; a vertex moved off the circle → undefined; −1, 1, 0, ∞ → −1; a pencil equals the transversal; four non-concurrent lines → undefined with the reason.
  - Tests:
    - `packages/kernel/test/cross-ratio.test.ts`
    - `packages/kernel/test/helpers/cross-ratio-properties.ts`, the property laws
    - `packages/kernel/test/helpers/l3-plans-cross-ratio.ts`, the exact oracle
    - `apps/web/e2e/flows-projective.spec.ts`
- **Meaningful names** (`tagged-names.ts`): `l_AB`, `cr_ABCD`, `cr_ABDC`, `H_{ABC}`, `h_abc`, `pol_P`, `inf_l`, `l_inf`. A taken name gets the next variant, and a user's name is never changed. Names survive save and reopen.
  - Tests:
    - `packages/editor/test/projective-tools.test.ts` ("tagged names")
    - `apps/web/e2e/flows-projective.spec.ts` (reload keeps `cr_ABCD`)

- **Tool search ranks an exact label first.** This regression was found by `lecture-ink.spec.ts`. The Line at infinity's help says "not drawn", and that tool comes before Draw, so "Draw" then Enter chose it. A tool whose label is the query now comes first, and the rest keep palette order. The fix also repairs older cases ("Point" then Enter chose Move).
  - Test: `apps/web/test/tool-search-rank.test.ts`

### Not done

- Firefox and WebKit were not run locally (only Chromium is installed here). They run in CI.

### Known bugs

None known in this change. Five local browser failures also fail on main (91c27ae) on this machine, whose Chromium is not the pinned Playwright build. CI's pinned browser is the reference.

- `document-files.spec.ts:21`: the download is named `download`, not `測試-figure.geo`.
- `flows-review.spec.ts:85`: the device pixel ratio stays 1.
- `scene.spec.ts` mobile screenshots, internal build only, three images: 583 to 855 pixels differ.
- `drag-frame.spec.ts`: the 8 ms budget. Over four repeats each, main measured 17.6, 16.9, 17.2 and 17.4 ms, and this branch 18.0, 16.8, 17.4 and 17.5 ms, so the text box overlay costs nothing measurable.

### Uncertain

- The SVG and TeX widths of a box without `box_width` are estimates (0.55 em a character), so exports wrap close to the browser, not exactly like it.

### Changed frozen tests

- **Under ADR-0086** (commit "Line at infinity, signed cross ratio…"). An asserted Undefined became the line at infinity in:
  - `packages/kernel/test/helpers/degenerate-circles.ts`, `degenerate-conics.ts` and `degenerate-projective.ts` (the tables of `polar`, `other`, `apply`, `harmonic_conjugate`, `send_to_infinity` and `line`)
  - `packages/kernel/test/proj-images-behaviour.test.ts`
  - `packages/kernel/test/laws/l1-circles.test.ts` (the reached reason)
  - `packages/export/test/undefined-objects.test.ts`

  Polar and Pole moved to the Projective group in `packages/editor/test/geomdraw-tools-more.test.ts` and `maps-and-v11-tools.test.ts`.

  The same toolbar change moved the full-workspace images:
  - `apps/web/e2e/public-layout.spec.ts-snapshots/public-workspace-mobile-linux.png`
  - `apps/web/e2e/flows-design.spec.ts-snapshots/claims-desktop-desktop-linux.png`
  - `apps/web/e2e/design-mobile.spec.ts-snapshots/main-phone-mobile-linux.png`

  Additive lines were added to `radical`, `exports`, `registry`, `image-kinds`, `degenerate`, `tools.property`, `ideal-points`, the `l3` helpers and `tool-groups`.

- **Under ADR-0085**, additive only:
  - the exports tests of kernel, scene and editor (new subpaths and names)
  - `packages/lang/test/helpers/gen-doc.ts` (`randomStyle` writes the box keys)
  - ADR-0009's grammar block (the style keys).

### Acceptance command output

Local results on 2026-12-07, with this machine's Chromium only (no Firefox or WebKit here).

`pnpm verify`:

```
All matched files use Prettier code style!
✔ no dependency violations found (1053 modules, 6048 dependencies cruised)
ok   tolerance: 1566 files scanned, 0 violation(s)
ok   file-length: 1566 files scanned, 0 violation(s)
ok   test-count: 5149 tests, floor 4863, 0 violation(s)
ok   disabled-tests: 1566 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1566 files scanned, 0 violation(s)
 Test Files  561 passed (561)
      Tests  5149 passed (5149)
All files          |   96.31 |    90.23 |   99.47 |   98.25 |
```

`pnpm build` exited 0, and `dist-single/index.html` measured 2,017.15 kB (632.36 kB gzip).

Public build, Playwright on the desktop, mobile, file-chromium and pwa projects:

```
10 failed
508 passed (5.5m)
```

Of those failures:

- Six were `lecture-ink.spec.ts`, from the tool search regression above. After the fix, a rerun of `lecture-ink`, `persistence`, `flows-textbox`, `workspace-composed` and `interaction-layout` on desktop, mobile and file-chromium gave `124 passed (1.0m)`.
- Three were `document-files.spec.ts:21`, which fails locally on main too (Known bugs).
- One was the `persistence.spec.ts:160` timeout, which happened under load and passes alone.

Internal (claims) build, Playwright on the desktop, mobile, file-chromium and measure projects with `--no-deps`:

```
8 failed
480 passed (4.3m)
```

All eight fail the same way on main on this machine (Known bugs). `flows-textbox` (4) and `flows-projective` (4) pass in both builds, along with the refreshed `flows-design` and `design-mobile` screenshots.

**TeX exports.** The first CI run found a bug: an empty line in a box gave TikZ two `\\` breaks in a row, and pdflatex stopped with "There's no line here to end". An empty line is now `\mbox{}`, with a regression test in `packages/export/test/text-box-export.test.ts`. With TeX Live and Asymptote installed as in `.github/tex/Dockerfile`, `pnpm export:tex <out> --fuzz 60` compiled every file. `fixture-text-boxes` compiled as TikZ (standalone and snippet) and as Asymptote, and the typeset PDFs were checked by eye:

```
ok   fixture-text-boxes: TikZ (standalone, snippet), Asymptote; 3 variables (1 constructive), largest error 0.00e+0 of the scale
81 inputs: 75 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

**Screenshots.** The three refreshed full-workspace images are CI's own renders, taken from the GUI review artifact of the first CI run. This machine's Chromium renders text slightly differently.

### Requests

None. No new dependencies: KaTeX was already approved for the Write-up editor.

## Freehand Draw for lectures

Draw adds colour presets, a custom pen and six widths. Completed strokes participate in local recovery, portable files, Fit and exports. See [ADR-0084](adr/0084-freehand-draw.md).

The editor, exporter and kernel-surface checks passed 48 tests, including two strokes whose offscreen coordinates exceed the precision of ordinary clipping. The Chromium and WebKit browser flows passed 10 hosted, phone-layout and standalone checks. They exercised drawing two different pens, checking the displayed pixels after zoom, undoing one mark, redoing it, reloading, downloading the figure and reopening it. A separate Chromium pen-input check found 959 pixels in the chosen colour after a simulated stylus stroke. Browser coverage lives in `apps/web/e2e/lecture-ink.spec.ts`. The frozen kernel export-surface test gained the ink module entry.

## In-place Write-up editing

[ADR-0083](adr/0083-inline-writeup.md) moves formatting into the writing area. Live and Source share the document, caret and Undo history. The six heading levels now follow one descending type scale. Completing a formula typesets it at the caret, and clicking it reveals its LaTeX.

Changed frozen tests are `apps/web/test/writeup.test.ts` and `apps/web/e2e/writeup.spec.ts`. The tests now inspect source ranges, inline MathML, heading typography, exact downloads and writing history. Storage denial, portable files, sharing and pending-save checks still exercise the document store through the editor.

The focused public and internal Chromium, Firefox and WebKit runs passed 126 browser cases across desktop, phone and standalone configurations. Local smoke checks at 1440 and 390 px confirmed inline typesetting, editing a rendered fraction, recovery after malformed TeX and byte-for-byte Markdown downloads. First opening the editor offline also typeset a fraction and restored the original Markdown on a second offline reload.

### Requests

The maintainer approved bundling CodeMirror 6 for the Write-up surface and publishing after verification.

## Write-up editor with live math

[ADR-0082](adr/0082-live-writeups.md) adds the Write-up tab, live typesetting and source-first recovery. Version 2 files carry the exact source. The public and internal workspaces share the same editor.

The hosted and standalone Firefox runs caught a native Undo reset on tab changes. The inactive editor now keeps its layout frame, and the browser test checks both Undo and Redo after switching tabs.

Changed frozen coverage includes the language export surface and full-workspace images in public-layout, flows-design and design-mobile.

Local `pnpm verify` passed 5,031 tests across 552 files. The 30 focused Chromium cases passed across the public and internal desktop, phone and standalone builds. In a separate offline check, opening Write-up for the first time after disconnecting typeset a fraction, and a second offline reload restored the exact source, including an unfinished formula. Before the unload guard, six immediate reloads lost the latest edit. A native Chromium reload with a stalled transaction now prompts to stay, preserves the exact input and allows reload after the save completes.

### Requests

The maintainer approved KaTeX and markdown-it for local rendering and publication after CI.

## Direct access to figure panels

The sidebar icon beside View opens or closes the last-used figure panel on desktop and phone. Its expanded state follows the existing panel controls. [ADR-0081](adr/0081-panel-shortcut.md) records the header change. The [Write-up editor proposal](design/write-up-editor.md) describes document storage, Markdown and LaTeX preview, and the release tests for a future editor.

Local Chromium checked the shortcut, active tab and exact unfinished Text draft at 320, 390, 768 and 1440 px. The public header measured 96 px at the two phone sizes and 60 px at both desktop sizes. Both public and all three internal full-workspace screenshot cases passed. Local verification passed 5,018 tests across 550 files. The focused public and internal Chromium runs passed 41 browser cases.

Changed frozen tests under ADR-0081 include the workspace header checks, the scene layer-visibility check and the full-workspace images in public-layout, flows-design and design-mobile. The layer check targets the Figure sidebar by its exact role and name because the toolbar now contains a Figure panels button.

### Requests

Review the proposed versioned write-up field and the offline math renderer, fonts, licences and size budget before editor implementation. This change adds no runtime dependencies.

## Zoom controls in the workspace header

[ADR-0080](adr/0080-zoom-in-workspace-header.md) moves Zoom in, Zoom out and Fit
to the workspace header. Chromium measurements against the previous release
showed 72 additional CSS pixels of drawing height at both 320 and 1440 px wide.
The public header remained 96 px and 60 px tall respectively. Tool and selection
actions share the existing bottom status strip.

Changed frozen tests under ADR-0080: workspace, interaction-layout and the
visual fixtures in public-layout, flows-design, design-mobile, scene and
flows-export.

## Toolbar deployment repair

The [failed main run](https://github.com/youseng/geomira/actions/runs/44509705212)
passed verification and exports. Browser validation blocked packaging and Pages
deployment. Four distinct failures recurred across the public and internal
reports.

[ADR-0079](adr/0079-verify-toolbar-deployment.md) records the internal tablet
toolbar fix and the browser expectations for native angle dragging, exposed
object-row actions and Firefox scroll coordinates. Changed frozen tests:
workspace, flows-measurements, style-popover and panel-controls. Local Chromium
reproduced the clipped toolbar, angle assertion and obstructed row target.
After repair, all 38 focused Chromium cases passed across the two builds, and
local verification passed 5,018 tests. The diagnostic runner subsequently
timed out fetching Ubuntu dependencies with HTTP 503. Browser setup now prefers
the reachable Ubuntu Azure mirror and retains the runner's fallbacks.

## Single-row workspace toolbar

[ADR-0078](adr/0078-unify-workspace-toolbar.md) brings the approved header design
into the application. The desktop has one toolbar row. Phones use two rows with
44 px touch targets. The document title opens File, the local status opens
Recovery and focusing an empty tool search shows recently used tools. View
contains the workspace controls and More contains examples, help and settings.

The public and internal hosted and single-file builds completed. Chromium checks
cover the header from 320 to 1440 px, keyboard tool search, document recovery and
draft input. The reduced header height also changes the fitted drawing area.
All 33 local visual comparisons passed across 25 workspace, fitted-scene and
PNG export references. The five GUI comparisons and four WebKit focus checks passed in
[GUI run 44506157895](https://github.com/youseng/geomira/actions/runs/44506157895).
Its native public desktop and phone captures are the committed public references.
The shipped desktop screenshot matches the desktop reference byte for byte.

Frozen test changes under ADR-0078:

- Web unit test: design.
- Browser tests: design-mobile, document-files, draft-pointer-layout, drag-frame,
  drawer-notice-mobile, flows-design, flows-export, flows-keyboard, flows-persist,
  interaction-layout, modal-safety, pages-smoke, panel-controls, persistence,
  public-layout, public-release, scene, workspace-composed and workspace.
- Shared browser helpers: helpers and layout-visibility.

## Figure randomizer removal

[ADR-0077](adr/0077-remove-figure-randomizer.md) retires the header action and both
package entry points. The focused Vitest run passed 93 tests in eight files.
Both public and internal builds completed in hosted and standalone modes.
All 18 focused Chromium browser checks passed, including seven toolbar widths
and modal accessibility on desktop, phone and the standalone build. Type checking,
lint, dependency checks and repository rules passed.

Five toolbar references use native captures from [GUI run 44501148550](https://github.com/youseng/geomira/actions/runs/44501148550),
artifact 14517916395 on source `0178957`. The shipped public screenshot matches
the desktop reference byte for byte (SHA256 `39ce42874136819ea2e724e8ac4e4d85b85f093163bf267decfe90d6415c3526`).

Changed tests and fixtures under ADR-0077:

- Web unit tests: public-claims-off and text-apply.
- Browser tests: design-mobile, flows-design, interaction-layout, modal-safety,
  public-release, randomize-integrity, scene, workspace and workspace-composed.
- Claims tests: exports, randomize, sampler-figure-size, sampler-frame and sampler-integrity.
- Editor tests: conic-glider, exports, randomize and randomize-integrity.

## Integrated release repairs (prompts 03, 05–12): ACCEPTED CANDIDATE; publication pending

Accepted checkpoint: **`e0ef71fb8d695ed37fb98c65568de44119757d17`**, 2026-11-16.
Base: `f95e0056c9e2cb73d23c6dac900acaf9e7f1a06a` (main after PR #40).
Branch: `codex/release-integration`, PR #41.

The maintainer authorized autonomous implementation, subagents, an integration PR and later
merge commits. All repair prompts and independent prompt 12 are complete for this accepted
checkpoint. The independent review returned **GO** after full current-source validation and
exact downloaded-artifact review. [Task ledger](release-prompts/PROGRESS.md),
[accepted-candidate evidence](release-prompts/results/11-e0e-final.md) and
[independent report](release-prompts/results/12-final-audit.md) record the scope and limits.

### Current accepted checkpoint

Exact push run [43891722770](https://github.com/youseng/geomira/actions/runs/43891722770)
passed required verification, web, exports and candidate packaging:

- CI `pnpm verify`: **5,046 tests / 553 files**, all static gates; Vitest 436.79 s.
  Coverage: **96.45% statements / 90.45% branches / 99.45% functions / 98.33% lines**.
- Public **924 passed** and internal **789 passed**, **zero skipped**; Chromium
  desktop/phone, hosted Firefox/WebKit and file Chromium/Firefox/WebKit, plus public
  Pages/PWA. All six additive Recovery/short-source cases actually pass each selected
  project and mode: **84/84**.
- All **33 visual comparisons / 25 reviewed references** pass. The separate five-GUI
  and four-WebKit-focus diagnostic also passes; it is not a substitute for the full matrix.
- All four public/internal hosted/standalone builds and required exports pass.
- The downloaded tested-web ZIP `14239416633` is **2,422,057 bytes**, SHA256
  `31b965ae03da94c97c5bed230d371ff3fe8954a8fc81b67df69cb85bc3393b4e`.
  Full source, run `43891722770`, attempt `1`, public mode, `/geomira/` and all 15 payload
  checksums were independently checked. Every payload matches the exact local e0e build.
- The offline HTML is **1,273,190 bytes**, SHA256
  `2b6ac1c2ea0b3c8f5ee360b5fd108fdf6dd3dc020087715198284867f7555a16`, identical to the
  standalone. Pages artifact `14238862856` packages those validated bytes rather than a rebuild.

The quiet independent local `pnpm verify` on application source `56fbd30` passed
5,046 tests / 553 files in 663.24 s; all six relevant local scene/full-UI timing checks
passed once. The later e0e source changes only tests, diagnostic workflows and docs.
Those local results retain their actual source; the complete CI result above is exact e0e.

### Done

- 01/02/04: public tester removal, transactional recovery and modal safety were merged in
  PRs #38–40 and preserved by the combined candidate.
- 03: document actions, checked sharing, HTTPS offline links, shared/raw draft protection,
  cancelled-read handling and explicit durability phase. → [03](release-prompts/results/03.md), ADR-0069.
- 05: outside-close rename, synchronized undo fields and effective inherited visibility.
  → [05](release-prompts/results/05.md), ADR-0070.
- 06: construction-aware reuse, semantic selection-first consumption, complete supported
  transformation inputs and immediate finish refusals. → [06](release-prompts/results/06.md), ADR-0071.
- 07: stable origin-relative area, conic charts and physical-length degeneracy decisions.
  → [07](release-prompts/results/07.md), ADR-0072.
- 08: exact common radius scaling, safe domains and structured invalid outcomes; public
  testing stays disabled. → [08](release-prompts/results/08.md), ADR-0073.
- 09: discoverable tools and responsive controls, with composed Recovery, focus, short-grid,
  menu, guide, selection/zoom, header/title and native-coordinate corrections accepted in all
  supported engines. → [09](release-prompts/results/09.md), ADR-0074.
- 10: atomic singleton batches, source-preserving blur, diagnostic navigation, script
  assistance, IME suspension and native completion/conversion undo.
  → [10](release-prompts/results/10.md), ADR-0075.
- 11: same-revision gates, exact artifact packaging, current public offline path, controlled
  visual inputs and reviewed references. The stale unused shipped screenshot is now the
  exact reviewed public GUI image; the manifest has no screenshots field.
  → [11](release-prompts/results/11-e0e-final.md), ADR-0076.
- 12: independent **GO** for exact e0e source, complete gates and immutable downloaded bytes.
  → [12](release-prompts/results/12-final-audit.md).

### Not done

Main merge, production deployment, deployed smoke and any separate tagged release have not
been performed at this evidence checkpoint. The documentation-only successor must first
pass its own required CI; the authorized main merge then triggers validation and publication
of its own exact merged-revision artifact. No future SHA's success is presumed here.

### Known bugs and resolved historical findings

No identified release-blocking defect remains in the accepted review scope. Public claim
testing remains disabled; retained-engine discovery freshness, expensive live evaluation
and phone verdict-chip label overlap remain [reactivation gates](claims-reactivation.md).

The rejected `9622000`/`c540412` candidates and all 125 c540 browser failures remain in the
[historical disposition ledger](release-prompts/results/11-c540-ci-dispositions.md).
Later PWA raw-draft/two-client update, overlay, guide, panel-control, native-coordinate,
startup-adoption, header/draft/title and retained suggestion-popup findings were repaired.
`4040112` passed its complete checks, but its unused shipped screenshot was subsequently
refreshed. The `7f83802` Firefox Recovery failure was a real offscreen disclosure and was
fixed. The later 56 WebKit ownership setup assumed native focus must scroll; its portable
native-scroll setup retains the original ownership/data/history checks. Removing only the
active-owner guard makes that same corrected test fail (642→0 scroll). All 84 current
A18/A19 executions pass. → [7f8](release-prompts/results/11-7f8-ci-results.md),
[56](release-prompts/results/11-56-ci-results.md).

### Performance: genuine workload accepted

The original **1.57 ms** trace performed no drag and is invalid. Its corrected native P1
pickup exposed a real **37.51 ms** application median / 58.05 ms p95 failure against the
unchanged **8 ms** gate. The settled-source ownership/drag guard at `8264356` restored the
existing presentation policy without stopping live canonical geometry or losing raw/IME/
stale drafts. The strengthened fixture retains 300 objects, the camera/path, 120 measured
frames, P1-only source changes, exact whole-document Undo/Redo and one history entry.

Exact e0e CI genuine app medians are **4.99 ms public / 4.13 ms internal**; raster and total
costs remain separately reported under ADR-0014. The retained worker maximum is **2.8 ms**,
workerless local/global maximum **8 ms**, and 150-object discovery maximum **28.7 ms**,
with 1/2,394 tasks over 16 ms and no LongTasks. All original gates pass. A prior 404 worker
run failed at 60.5 ms and passed its sole unchanged isolated repeat at 8.7 ms; both remain
recorded, without an inferred scheduling/GC cause. → [final metrics](release-prompts/results/11-e0e-final.md),
[raw local 56 measurements](release-prompts/results/11-56-performance.json).

### Uncertain and nonblocking limits

Physical phones, actual mobile software keyboards and real screen-reader sessions were
unavailable. Simulated touch, viewport and IME checks do not establish those sessions.
Local Firefox/WebKit limitations are separate from the successful supported-engine CI.
A 120 px Text-open phone canvas can crowd complex labels; Hide panels and Fit/Zoom provide
a larger drawing view. Adaptive compact fitting remains future work. Internal verdict-chip
overlap is absent from the public release and remains a reactivation concern. Browser
clearing/eviction, asynchronous unload and file-origin storage policies still favor portable
`.geo` backups. No claim of a perfect interface or universal device verification is made.

### Changed frozen tests

- ADR-0069: `apps/web/test/share-url.test.ts`, `apps/web/e2e/file-url.spec.ts`,
  `apps/web/e2e/public-release.spec.ts` migrate obsolete sender-local URLs to portable HTTPS
  links while retaining valid payload/recipient assertions.
- ADR-0071: discovery export-surface additions only; no removed assertions.
- ADR-0069/0070: editor/scene export-surface inventories include checked sharing and
  effective document styles. All prior expected exports remain.
- ADR-0072: inspected last-digit changes in `packages/export/test/__snapshots__/fixture-conics/`
  `aops.asy`, `standalone.asy`, `figure.svg`; no tolerance change. The SVG change is at the
  existing .001-pixel rounding boundary; complete diffs were inspected independently.
  `packages/editor/test/fixtures/run-16a-baseline.json` changes only two tiny residual
  coefficients to exact zero, backed by a new RationalField oracle. Mutation inventories
  include the extracted conic helpers and precise-matrix implementation.
- ADR-0075: `apps/web/test/text-apply.test.ts` replaces implicit blur-formatting expectations
  with verbatim source and unchanged apply/history guarantees; explicit Apply still formats.
  `packages/lang/test/exports.test.ts` adds the existing lexer's public subpath coverage.
- ADR-0074: `apps/web/e2e/mobile.spec.ts` zooms out before its exact outward point drag;
  it retains the same expected final coordinates. Existing property/dependency tests added
  during this release use reachable controls after the responsive layout changes; exact
  rename, history and dependency assertions remain. Playwright projects add hosted workspace
  coverage and the composed file workflow. Individually reviewed visual-reference changes
  are recorded in the final ledger and per-file hash manifest. No disabled test, lower count, weaker numerical/screenshot
  tolerance or reduced coverage threshold is authorized.
- ADR-0074: `apps/web/e2e/helpers.ts` inverse-projects through the actual CSS rectangle.
  `flows-build.spec.ts`, `workspace.spec.ts` and the delayed-startup case in
  `persistence.spec.ts` use an independent oracle for delivered native pointer coordinates:
  Firefox truncates requested fractional client coordinates. Canonical comparisons remain
  exact, Undo still restores the exact previous point, and an additional typed-coordinate
  test preserves the original exact triangle/Redo contract. No widened tolerance or forced
  even-pixel layout substitutes for correct mapping.
- ADR-0069: PWA helpers moved unchanged to `pwa-site.ts` for the file-length limit; all old
  offline/update/write-failure/download assertions remain. New raw-draft/IME/command and
  delayed-save cancellation cases guard safe update transitions.
- ADR-0076: `public-release.spec.ts` restores a deliberately closed panel through its visible
  control before checking every tab; `scene.spec.ts` opens compact Settings through More
  actions. Worker/data/300-object/timing assertions remain unchanged. Reviewed public visual
  reference hashes are in `results/11-visual-references.json`; all final comparisons passed; each actual reference change required individual review.

- ADR-0074: `style-popover.spec.ts`, `design-mobile.spec.ts` and the later panel portion
  of `mobile.spec.ts` use exposed native targets and page-flow scroll/exposure, with exact
  style/source/history/camera and full closed bounds retained. `flows-measurements.spec.ts`
  keeps an independently observed raw endpoint plus exact typed coincidence/Undefined and
  Undo/Redo. Retained claim fixtures keep complete semantics/current-tool status. New
  Recovery/panel-control regressions are additive and preserve the original Firefox sequence.
- ADR-0076: `drag-frame.spec.ts` presses the visible exposed P1 pixel at the same camera,
  300 objects and original path, retaining the 120-frame/8 ms gate while strengthening exact
  P1-only source change, whole-document Undo/Redo and one history entry. All 25 individually
  reviewed reference hashes are recorded in `results/11-visual-references.json`; all 33
  comparisons passed complete accepted e0e CI. The web job budget alone changed 40→60 minutes;
  individual test/performance/visual/numeric/coverage thresholds and retries did not change.
- ADR-0069/0076: `pwa.test.ts`/`service-worker.test.ts` gain safe-update and scoped-download
  assertions; no old protection is removed. Mutation-shard inventory additions under
  ADR-0072 include extracted conic helpers without dropping prior targets.

- ADR-0074/0076: the additive Recovery ownership regression now establishes a distinct
  native Command scroll explicitly instead of assuming WebKit focus scrolls synchronously.
  Positive displacement, unchanged later scroll, active target, raw draft and history
  checks remain. The same corrected test detects deletion of the production owner guard.

### Acceptance command output

Exact e0e required CI ran `pnpm verify`, all public/internal builds and browser projects,
and required export compilation. Results are the current checkpoint above and in the
[final ledger](release-prompts/results/11-e0e-final.md). Browser inputs were Node 22.23.4,
pnpm 10.28.0, Playwright 1.56.1 with Chromium 141.0.7390.37, Firefox 142.0.1 and WebKit 26.0
on Ubuntu 24.04. Recorded font hashes match the individually reviewed CI references.
Scene/export ratios remain 0.002 and full-GUI ratio 0.01; individual test/performance,
coverage and numeric limits and retries remain unchanged. The overall web-job envelope
alone increased from 40 to 60 minutes under ADR-0076 for the expanded matrix.

The immutable main baseline passed 4,904 tests / 534 files; rejected/intermediate passes
are not reused as current acceptance. Per-task before/after evidence and failed complete
runs remain in `release-prompts/results/`. Failed browser runs actually prevented tested-site
upload and candidate packaging; the accepted run produced the exact verified artifacts.
Nightly mutation policy remains separate and unchanged.

### Requests

No additional maintainer authorization is pending for the already authorized merge/deploy
sequence after the documentation-only successor's required checks pass. No separate tagged
release was requested. Main merge/deployment remain pending at this checkpoint.

---

## Historical task records — not the current release verdict

The records below retain their statuses and commands as written at their original source.
Their NOT ACCEPTED/pending labels are historical; the accepted integrated checkpoint above
supersedes them. They do not describe the current status of merged PRs #38–40.

## Release prompt 04: modal and keyboard safety (ADR-0068): NOT ACCEPTED, awaiting maintainer review

Base: `8535d51097af931a9bdd6fd924d3a5acbba12a20`, latest main including merged PR #39.
Fresh clone on `codex/modal-keyboard-safety`; unrelated work preserved. Decision:
[ADR-0068](adr/0068-native-modal-interaction.md). Push and draft PR are authorized;
merge, publication and deployment are prohibited.

### Done

- Export, Share and Debug report use the same native modal boundary, real backdrop and
  background inertness. Editor dispatch respects modal ownership without cancelling native
  field/browser defaults. → `apps/web/e2e/modal-safety.spec.ts`.
- Tab/Shift+Tab cycle visible enabled controls, respecting radio groups; an empty dialog
  retains focus. Escape dismisses only the topmost modal. Restore the usable invoker or
  canvas fallback, and remove listeners after reopening. → same browser suite.
- Preserve canonical content and complete undo/redo history, selection, viewport, active tool
  and pending multi-pick construction. Native text editing, selection, copy and undo remain
  usable; normal canvas deletion resumes on close. → same browser suite.
- Keep the style card non-modal with its existing focus/dismissal behavior. Ordinary keyboard
  and touch specs now run in public builds too; their original internal Claims assertions
  remain internal. Public claim-bearing data stays compatible and testing remains disabled.
- SPEC and CHANGELOG document the behavior. Future task 03 dialogs must use the shared Modal;
  no file-management dialogs exist in this base. Task 09 must preserve its interaction boundary.

### Not done

Implementation and local verification are complete. Maintainer acceptance remains separate.
Remote CI and the final documentation revision are reported in draft PR #40; GitHub checks
are authoritative. No merge, publication or deployment is performed.

### Known bugs

The retained claim-engine sampler defect in ADR-0065 remains outside this task.

### Uncertain

Phone input is Chromium touch emulation, not a physical device. Accessibility assertions use
Chromium's actual accessibility tree; no real screen-reader session was run. Native inertness
is also checked through blocked background focus, pointer/touch input and unchanged state.
Firefox startup timed out locally; WebKit lacks system libraries. CI installs its browser
system dependencies. These local probes are environment failures, not passing app checks.

### Changed frozen tests

Under ADR-0068, `apps/web/e2e/flows-keyboard.spec.ts` activates Objects in public builds and
retains the original Claims activation internally. Every remaining key/focus/completion/dialog
assertion stays intact. `apps/web/e2e/mobile.spec.ts` retains all exact pan/pinch/drag/panel
assertions and the internal Claims verdict; publicly it asserts Claims/badge absence and
preserved canonical claim text. Neither screenshots nor tolerances, count or coverage floors change.

### Acceptance command output

Environment: Node v24.22.1, pinned pnpm 10.28.0 via `/tmp/geomira-bin` and Corepack's
`/tmp/geomira-corepack` cache (global pnpm 11.25.0 was not used), Playwright 1.56.1.
Lockfile installation: `pnpm install --frozen-lockfile --store-dir /tmp/geomira-pnpm10-store` passed.

- Before the fix, built-app Export/container/Delete regression failed: A+B became only
  `@version 1`. The initial 11-case modal suite had 10 failures / 1 pass (native field editing).
- An initial verification overlapped edits and is invalid as a baseline; the removed hook's
  style-card consumer caused 8 failures. The dependency is preserved as `usePopoverFocus`.
  A clean, isolated baseline verification at the exact base passed: 4,904 tests / 534 files,
  440.10 seconds. Baseline coverage: statements 96.53%, branches 90.49%, functions 99.45%,
  lines 98.37%.
- Public and internal web unit projects: 310 passed / 63 files, 36.60 seconds.
- `pnpm build` and `pnpm --filter @geomira/web build:claims`: passed (Vite chunk advisory).
- First corrected modal-only desktop run: 10 passed / 1 failure; the latter incorrectly used
  DOM role presence to infer native inertness. The replacement inspects Chromium's actual AX
  tree and asserts one exposed dialog and no exposed Randomize control; behavior checks remain.
- Combined keyboard/touch/modal iteration: 28 passed / 2 fixture failures (closed Text tab;
  offscreen second phone point). Corrected targeted phone flows: 2 passed, 5.8 seconds.
- Captured and inspected `keyboard-export.png`: keyboard focus on Download inside Export,
  named modal, readable output and dimmed background. No reference screenshot is updated.
- Firefox 142.0.1 startup: 60-second bounded probe timed out before the app test ran.
  WebKit 26.0: missing GTK4, Graphene, WOFF2, HarfBuzz ICU, Hyphen, Manette and GLESv2 libraries.
  Both failures remain visible; neither is counted as an application pass.

- Committed implementation `2192a6630fdc4df16f3b1189e24354369c38be5c`: `pnpm verify` passed,
  4,904 tests / 534 files, 355.62 seconds. Typecheck, ESLint/Prettier, dependency and repository
  rules passed. Coverage: statements 96.53% (19011/19693), branches 90.49% (15284/16890),
  functions 99.45% (4209/4232), lines 98.37% (15631/15889). No floors changed.
- Both public and internal builds were rebuilt successfully at that commit. Playwright's
  actual Chromium version is 141.0.7390.37. No runtime dependencies or lockfile changes.
- Full public local run: `playwright test --project=desktop --project=mobile
--project=file-chromium --project=pages --project=pwa --project=measure-drag --workers=2`:
  175 passed / 1 failed, 4.6 minutes. Only failure: full UI drag median 10.55 ms versus the
  unchanged 8 ms gate while verification was running concurrently. After all other local
  work finished, `playwright test drag-frame.spec.ts --project=measure-drag --no-deps
--workers=1`: 1 passed, 6.9 seconds; median 4.11 ms, p95 6.13 ms, max 10.51 ms.
- Exact committed-build modal/ordinary keyboard/touch suite: `playwright test
modal-safety.spec.ts flows-keyboard.spec.ts mobile.spec.ts --project=desktop
--project=mobile --project=file-chromium --workers=2`: 44 passed, 1.1 minutes.
- Full local internal functional run (desktop, mobile, file-chromium): 178 passed / 3 failed,
  3.3 minutes. The failures are the two `flows-design` full-page references and the phone
  `design-mobile` reference. Inspected expected/actual/diff images. A fresh base build at
  8535d51 reproduces all three failures with the original assertions and 0.01 tolerance;
  its screenshot run has 6 passes / 3 failures, 28.7 seconds. Branch versus clean-main
  actuals: desktop main 0 changed pixels; phone 0; Claims 7 pixels in (1267,93)–(1270,97).
  The references contain the old Style tab, old toolbar/script text and platform rendering
  differences. No screenshot reference was changed and none of these failures is called a pass.
- GitHub Pages-base validation at 2192a66, run 43819106406: **224 passed**, 4.7 minutes,
  including modal cases from file:// in Chromium, Firefox and WebKit, ordinary public
  keyboard/touch, persistence/recovery, exports, PWA and the drag gate. Build job succeeded;
  deployment and deployed-site smoke jobs were skipped. No publication was performed.
- Final focus review added a failing scroll regression: Shift+Tab focused Close at y=474.375
  while the constrained dialog ended at y=222. Tab movement now uses native focus scrolling;
  initial/restored focus still preserve background scroll. The new assertion passes on
  desktop, phone and file Chromium (3 passes, 5.0 seconds). This is the thirteenth modal
  browser case. Required verification is repeated for this follow-up and reported in PR #40.
- Draft PR: https://github.com/youseng/geomira/pull/40. The documentation follow-up changes
  only this evidence; final CI results are kept in the PR rather than recursively committing
  claims about checks which have not finished. Real screen-reader/physical-device testing,
  future task 03 dialogs and task 09 layout integration remain outside this revision.

### Requests

None for the authorized implementation. Maintainer review remains required; draft PR #40.

## Release prompt 02: transactional persistence and recovery (ADR-0067): NOT ACCEPTED, verification and maintainer review pending

Base: `a81917cd862c9c9083e8fa85a6ca44c4cf01bc5b`, latest main including merged PR #38.
Fresh clone; no existing checkout or edits were overwritten. Branch:
`codex/persistence-and-recovery`. Decision: [ADR-0067](adr/0067-transactional-local-recovery.md).
Integration contract: [persistence.md](persistence.md). Push and draft PR are authorized;
merge, publication and deployment are prohibited.

### Done

- Native IndexedDB read/compare/write transactions preserve simultaneous stale writers
  as protected conflicting revisions. Notifications never advance an editor's base.
  Reversed commits, delayed/disabled notifications, resumed writers and a third tab:
  `packages/editor/test/persistence.test.ts`, `apps/web/test/recovery-storage.test.ts`,
  `apps/web/e2e/persistence.spec.ts`.
- Persistent accessible save state acknowledges only transaction completion. Quota,
  denial, serialization and abort-after-put preserve memory and pending retries.
  Older in-flight writes cannot acknowledge newer edits awaiting their debounce.
  → same tests, `persistence-regressions.test.ts`, `persist-blocked.test.ts`.
- Inspectable recovery and atomic restore preserve replaced content. Retain protected
  conflicts and each document's latest copy; refuse excess capacity instead of silent
  eviction. Explicit conflict resolution remains available at the retention boundary.
  → pure policy tests, `recovery-integrity.test.ts`.
- Validate/migrate both legacy slots together; keep originals until commit and retain
  raw malformed text for download. Canonical text preserves geometry, styles, layers,
  views, viewport, metadata, claims and assumptions. Public testing stays disabled.
  → recovery storage/integrity tests and browser migration/keyboard/backup flow.
- Preserve browsing of unedited examples and links, pending work across document changes,
  lifecycle flushing and PWA update failure handling. Expose reusable `downloadGeo` and
  async persistence interface for prompt 03; no full file manager or sharing changes.

### Not done

Implementation and local functional verification are complete. Maintainer acceptance and
remote CI remain separate; CI results are linked from draft PR #39. No merge, publish or
deploy is performed. The final committed-tree repeat and remote CI are also reported in PR #39; GitHub checks
are authoritative for results produced after this documentation commit.

### Known bugs

The retained claim-engine sampler defect in ADR-0065 remains outside this task.

### Uncertain

Browser eviction/clearing and asynchronous termination can lose pending edits; only a
completed transaction is durable. File-origin policies differ by browser. More than 128
protected document versions can exhaust capacity; explicit document removal belongs to a
later document manager. Already running old builds do not use the new transaction protocol.
Phone checks are touch emulation, not a physical device or a real screen-reader session.

### Changed frozen tests

Under ADR-0067, five files migrate synchronous slot assertions to completed transactional
revision assertions, retaining notification/unsubscribe, browsing, restore-back, pending
flush/switch and denied-storage behavior:

- `apps/web/test/autosave-notify.test.ts`: await completion; assert notifications and
  unsubscribe without equating notification counts to durable revisions. Invalid placeholder
  data becomes valid commented `.geo` text; all recoverable versions are now visible.
- `apps/web/test/autosave-flush.test.ts`: retain all four lifecycle/timer/switch regressions;
  await completion and inspect revisions, preserving the replaced figure on restore.
- `apps/web/test/autosave-examples.test.ts`: retain personal work through browsing and edits
  using revision contents rather than obsolete slot writes.
- `apps/web/test/persist-blocked.test.ts`: retain usable startup and no thrown storage error;
  additionally require persistent Not saved status and retained pending text.
- `apps/web/e2e/flows-persist.spec.ts`: read current canonical revision from IndexedDB instead
  of an obsolete localStorage key; keep share/restore-back and all figure assertions.

`apps/web/e2e/pwa.spec.ts` gains an add-only wait for Saved locally before its explicit offline
reload, plus an update-abort/retry regression. Existing figure assertions remain intact. The same add-only completed-save wait is added
to `apps/web/e2e/file-url.spec.ts` before its explicit single-file reload; its exact views,
share and geometry assertions are unchanged.
`packages/editor/test/exports.test.ts` gains an add-only entry for the new persistence
subpath and its exact runtime names; all existing surface assertions remain intact.
`apps/web/e2e/design-mobile.spec.ts-snapshots/main-phone-mobile-linux.png`: after CI
failed at 2,618 pixels against the unchanged 0.01 limit, inspected all three CI artifacts
and updated only the 46-pixel header for save state/Recovery using that CI rendering.
All body pixels and all other screenshot references remain unchanged.
No pure slot tests, mathematical tests, screenshot tolerances, coverage or count floors change.

### Acceptance command output

Environment: Node v24.22.1; pinned pnpm 10.28.0 through a temporary Corepack shim (global
pnpm is 11.25.0 and was not used). Lockfile dependencies unchanged. Playwright 1.56.1,
Chromium 141.0.7390.37.

- `pnpm install --frozen-lockfile --store-dir /tmp/geomira-pnpm10-store`: passed.
- Baseline `pnpm verify`: passed, 4,863 tests / 530 files, 303.87 seconds. Coverage:
  statements 96.52%, branches 90.47%, functions 99.45%, lines 98.37%.
- Before implementation: two unit regressions failed (lost A+B; quota acknowledged as
  version 2 while storage still held version 1). Built-app browser regressions both failed:
  no recovery action and no denied-storage status/backup. Policy tests initially had no module.
- During iteration: two restore-capacity regressions failed before protecting the replaced
  predecessor and resolving conflicts before allocation; a stale-restore regression failed
  before keeping newly discovered conflicts. A further in-flight-save regression failed
  before retaining newer edit dirty state. A delayed-startup browser regression then failed
  when initialization replaced a figure typed before storage opened; startup now preserves
  intervening edits/document switches. Two additional boundary regressions failed before
  capturing a committed edit on an immediate document switch and rejecting invalid pending
  recovery text whole. No assertions were weakened to resolve these.
- Targeted policy/storage/integrity/legacy/lifecycle regressions: 41 passed in 7 files before
  the final boundary/missing-slot additions. Subsequent policy/storage run: 28 passed.
- Web projects: 299 passed before final additions.
- Focused built-app persistence plus old share/restore flows: 17 passed (36.0 seconds).
- Final focused persistence, repeated three times across desktop, phone emulation and
  file-chromium: 63 passed (2.1 minutes), with actual native aborted transactions and
  downloaded `.geo` contents checked against canonical stored text.
- `pnpm build` and `pnpm --filter @geomira/web build:claims`: passed (Vite chunk advisory).
- Typecheck, lint and dependency rules passed during iteration. Frozen-test guard requires
  the implementation commit to cite ADR-0067; it correctly rejects uncommitted modifications.
- Initial broader browser run: 21 passed / 4 failed. It exposed the in-flight-save state
  bug and recovery overlapping the phone drawer tabs; both have regression fixes. The PWA
  offline flow needed the explicit completed-save boundary described above. Final runs follow.
- First complete implementation verification: 4,896 passed / 1 failed in 534 files. The
  failure was the strict editor subpath inventory missing the newly exported persistence
  module. Added its exact surface to the inventory without modifying existing assertions;
  the completed suite is rerun below.
- The new migration browser flow initially asserted public worker/Claims absence in an
  explicitly enabled internal build. It now checks both build contracts: unchanged absence
  assertions publicly, and a working worker/Claims tab internally (ADR-0065).
- Complete implementation `pnpm verify`: passed, 4,899 tests / 534 files, 335.58 seconds;
  statements 96.53% (19010/19692), branches 90.48% (15276/16882), functions 99.45%
  (4209/4232), lines 98.37% (15629/15887). All existing gates pass. Final repeated run below
  checks the committed tree after documentation and the browser-test additions; subsequent
  results are reported in PR #39 without claiming that pending checks have passed.
- Full public built-app browser suite (desktop, mobile, file-chromium, pages, pwa):
  125 passed in 2.6 minutes, including all six unchanged canvas comparisons and drag limits.
- Full internal browser suite (desktop, mobile, file-chromium): 149 passed / 4 failed in
  2.8 minutes. The single-file reload needed the completed-save boundary above; its corrected
  exact views/share/geometry check and internal migration checks now pass (3 targeted passes,
  8.5 seconds). Three full-page comparisons also fail on a freshly built main at a81917c;
  comparing fresh main actuals to branch actuals finds 0 changed body pixels, with only the
  new header differing (2,982 pixels per desktop view; 4,190 phone pixels). Inspected expected,
  actual and diff images. Playwright reports only 261 additional desktop and 352 additional
  phone mismatch pixels versus the fresh main failures; the larger body/platform differences
  are inherited. CI subsequently confirmed the phone header pushes its comparison just
  past the existing limit. The focused CI header update above preserves the original body;
  all tolerances remain intact. Inherited local body differences are not counted as passes.
- Firefox 142.0.1: launch timed out after 180 seconds with libpci/X-server/framebuffer and
  sandbox uid-map EROFS diagnostics. WebKit 26.0: missing GTK4, Graphene, WOFF2, HarfBuzz ICU,
  Hyphen, Manette and GLESv2 libraries. Neither local browser check passed; CI installs their
  dependencies and runs both engines. The approved package helper is absent in this host.
- CI run 43724097528 at c8ebeb5: verification and public browser checks passed, then internal
  browser flows had 165 passes / 2 failures / 4 dependent measurements not run. The failures
  were the phone reference above and Firefox polygon creation during startup. A controlled
  delayed-startup tool regression reproduced the latter before fixing startup to preserve
  intervening tool/tool-state changes as well as document edits.
- Final concurrency review: a failing host regression exposed resolution clearing an unseen
  target-document writer while another figure was open. Recovery list entries now carry
  observed head/conflict IDs. Tests preserve unseen writers even after a refresh, at the
  capacity boundary and behind a native browser restore barrier. The original native
  barrier/tool regressions both failed on the preceding built artifact. The completed
  persistence browser run then passed all 30 cases across desktop, touch emulation and
  single-file Chromium. The targeted pure/host suite passed 52 tests in 8 files, including
  stale-editor resolution at capacity and retry after another writer committed.
- A denied-startup producer regression failed before moving serialization ahead of storage
  access, so a failed figure remains inspectable/downloadable after another figure opens.
- Shared-browser creation failed with “could not read requirements”; automatic review rejected
  a full shared-desktop screenshot because it could expose unrelated browser content.
  Isolated Playwright screenshots of only the local app were inspected instead, including
  the corrected phone save notice, accessible header and unobstructed drawer controls.

### Requests

None for the authorized implementation. Draft PR: https://github.com/youseng/geomira/pull/39.
Remote CI and maintainer review remain required. The Pages validation workflow passed with
its deployment and smoke jobs skipped; TeX validation passed. No deployment was performed.

## Release prompt 01: public claim testing removed (ADR-0065): NOT ACCEPTED, awaiting maintainer review and CI (2026-11-16)

Base: review baseline 95a7c7e9ff6d64947cf0f0e0b3e89d45412b5128, then the documentation-only
PR #37 at a761f67 incorporated intact. Branch: codex/public-claims-off. Decision:
[ADR-0065](adr/0065-retire-public-claim-testing.md). The maintainer subsequently authorized pushing this branch and opening draft PR #38;
merge and deployment remain prohibited. The historical offline snapshot is left to
release prompt 11.

### Done

- One default-off build capability covers the header claim box, Claim palette/key/help,
  Claims tab, live verdict chips, local/global tests, automatic follow-up, finder, special
  positions, branch fixes and previews. Direct commands/actions and job-host dispatch are
  gated, including worker message dispatch; warming and result subscriptions stop.
  → `apps/web/test/public-claims-off.test.tsx`, `apps/web/e2e/public-release.spec.ts`.
- Claim/assumption parsing, both printers, geometry, rename/undo, shares and PNG metadata
  preserved; Randomize, measurements, exports and ordinary construction remain usable.
  → same tests, existing pure package tests, updated PWA/page smoke tests.
- Explicit internal modes `claim-engine` / `claim-engine-singlefile`, isolated output
  directories and `build:claims`, `dev:claims`, `e2e:claims` scripts retain engine coverage.
  Unit configuration separates public and internal tests; browser configuration retains
  legacy feature flows in the internal run. Count and coverage floors are not lowered.
- Public marketing and generated help updated; generated language documentation explains
  preserved statements without advertising testing. SPEC and CHANGELOG record the decision.

### Not done

- PR #38 is awaiting green remote CI and maintainer review; see the screenshot repair below.
- No sampler correction or regeneration/publication of releases/geomira.html in this task.

### Known bugs

The fixed-radius reproduction in ADR-0065 remains a retained-engine defect. This task
contains public exposure and does not claim the sampler is repaired.

The initial six internal scene screenshot failures were diagnosed as a host-font
mismatch in the PR #38 follow-up below. Those internal originals remain intact and
now pass with a deterministic test font. Public baselines have new names because removing verdict chips
intentionally changes their canvas screenshots; unrelated export snapshots are untouched.

### Uncertain

Chromium 141.0.7390.37 runs through Playwright 1.56.1. Phone coverage is Chromium touch
emulation (390 × 664), not a physical phone. Firefox 142.0.1 could not launch: 30-second
timeout, libpci/X-server/framebuffer diagnostics and sandbox uid-map EROFS. WebKit 26.0
could not launch because GTK4, Graphene, WOFF2, HarfBuzz ICU, Hyphen, Manette and GLESv2
libraries are missing. Neither browser's local flows are counted as passing. The initial remote CI run passed
those browser flows, but failed the mobile scene screenshot; see the follow-up below.

### Changed frozen tests

For [ADR-0065](adr/0065-retire-public-claim-testing.md):

- `apps/web/test/design.test.tsx`: palette expects available construction tools and Measure;
  the shell asserts no Test button, claim box or Claims tab. Icon tests still cover every tool.
- `apps/web/e2e/pages-smoke.spec.ts`: reads saved claims from Text and asserts no public
  Claims tab or verdict instead of expecting claim badges.
- `apps/web/e2e/pwa.spec.ts`: the offline flow preserves claim text and verifies absent
  verdicts/runner; offline exports and all version/update behavior remain checked.
- `apps/web/e2e/scene.spec.ts`: selects six new `public-*` baselines for the public build;
  the six internal originals and the 0.002 pixel tolerance remain unchanged. Fresh renders
  of the baseline and implementation have identical canvas sizes and differ only in the
  bottom-left claim-chip regions. All six public renders were visually reviewed.
- `scripts/vitest-config.test.ts`: expects the two web projects in the project inventory;
  its root slow-reporting threshold and package hang-guard assertions remain unchanged.

Legacy claim/discovery/worker browser assertions are retained in the explicitly enabled
internal configuration. No frozen mathematical tests or tolerances changed.

### Acceptance command output

Environment: Node v24.22.1; pinned pnpm 10.28.0 via Corepack; Playwright 1.56.1,
Chromium 141.0.7390.37. The incompatible global pnpm 11.25.0 initially failed installation;
its incidental workspace edit was reverted. Lockfile dependencies were not upgraded.
Commands below used the pinned manager, including nested scripts.

- `corepack pnpm install --store-dir /tmp/geomira-pnpm10-store`: passed.
- Baseline `pnpm verify`: passed; 4,857 tests in 529 files, 658.15 seconds. Coverage:
  statements 96.52%, branches 90.47%, functions 99.45%, lines 98.37%.
- Final isolated `pnpm verify` at d0fae72: passed, including typecheck, lint, formatting,
  dependency rules, frozen-test/count rules and all per-package coverage gates:

  ```text
  Test Files  530 passed (530)
       Tests  4863 passed (4863)
    Duration  616.55s
  Statements   : 96.53% (18958/19639)
  Branches     : 90.48% (15245/16849)
  Functions    : 99.45% (4196/4219)
  Lines        : 98.37% (15587/15845)
  ```

- `pnpm docs:lang`: passed; regeneration reproduces the committed language documentation.
- `pnpm build` and `pnpm --filter @geomira/web build:claims`: all four final artifacts built
  successfully (Vite chunk-size advisory only). Their build ID is 1bb15e2c, the final product
  source commit; subsequent changes affect test expectations and this verification record.
- `pnpm --filter @geomira/web exec playwright test --project desktop --project mobile --project file-chromium --project pages --project pwa --workers 1`:
  99 passed / 1 failed in 6.8 minutes while coverage was running. The only failure was the
  mobile 300-object frame median, 8.7 ms versus the unchanged 8 ms limit. All functional,
  export/snapshot, PWA offline/update and landing-page checks passed. Isolated timing rerun
  recorded below.
- Final isolated `pnpm --filter @geomira/web exec playwright test public-release scene --project desktop --project mobile --project file-chromium --workers 1`:
  20 passed in 53.6 seconds on the final product builds, including all six reviewed public
  snapshots, worker/job counters, data compatibility, exports and frame-time checks.
  Desktop drag median 4.7 ms; phone drag median 4.6 ms (unchanged limit: 8 ms).
- `pnpm --filter @geomira/web e2e:claims flows-claims flows-claimtool flows-discovery file-url --project desktop --project file-chromium --workers 1 --output /tmp/geomira-internal-results`:
  17 passed in 2.3 minutes, including actual worker jobs, automatic follow-up, discovery,
  hunting, branch fixes, the inlined worker and the main-thread fallback.
- `pnpm --filter @geomira/web exec playwright test public-release --project desktop --project mobile --project file-chromium --workers 1`:
  6 passed before final review. Worker construction/job-message counters remained zero,
  including with `?dev=1`, foreign/legacy settings and claim-bearing links. All four export
  formats exercised; PNG metadata retained claim, assumption, title and author.
- Baseline `pnpm --filter @geomira/web exec playwright test scene --grep 'screenshot baseline' --project desktop --project mobile --workers 1`:
  all six stored internal snapshots mismatched. Compared fresh baseline/public renders and
  reviewed all six public canvases before adding separate public snapshots. The first
  broader public run was 88 passed / these six mismatches; the later run above passes all
  six new baselines without updating unrelated export snapshots or changing tolerances.

Regression/iteration evidence:

- New default-off assertions before implementation: 4 failed / 1 passed. One failure was an
  invalid assumption fixture, corrected to `greater(dist(O,F),0)`; the other failures were
  the exposed public shell, enabled Claim tool and worker dispatch.
- Added `test = (1,2)` regression during review: 1 failed / 5 passed before narrowing the
  retired-action recognizer. It passes in the final suite; ordinary object names remain valid.
- `pnpm exec vitest run --project web-public --project web-engine`: initially 284 passed in
  60 files. A concurrent rerun had 283 passes and a 5-second scene-law timeout. The first
  full verification had 4,861 passes, a conic-law 60-second timeout, and the stale project-name
  inventory assertion. Updated that assertion under ADR-0065; reran full verification alone.
  All 4,863 tests now pass, including both timed tests at their original limits. No mathematical
  assertions, test timeouts, screenshot tolerances or coverage gates were weakened.

### Requests

None for the authorized scope. Maintainer review and remote CI acceptance remain separate
from this local implementation.

## PR #38 screenshot repair (ADR-0066): NOT ACCEPTED, awaiting maintainer review

### Done

- Inspected the failed run's expected, actual and diff PNGs. The 390 differing pixels
  belong to italic labels. Selecting Latin Modern locally exactly reproduces expected;
  selecting Liberation Serif exactly reproduces the CI actual. Both remain unchanged
  after 1.5 seconds. Three repeated pre-fix assertions fail identically (390 pixels).
- Added the licensed test-only Liberation Serif Italic fixture and explicit face/frame
  readiness. Updated only the failing public mobile nine-point-circle baseline, whose
  replacement equals the CI actual pixel for pixel. Product fonts and rendering unchanged.
- All six original internal canvas baselines now pass without changing their images.

### Not done

- Maintainer acceptance remains separate from verification. Current full verification
  results are tracked in [PR #38](https://github.com/youseng/geomira/pull/38).
- Three inherited internal full-page references show pre-existing UI changes (removed
  Style tab, expanded palette, short construction notation, discovery controls). Inspected
  their expected/actual/diff images. Main CI run 43706723036 passes all three at the
  existing tolerance; local platform fonts add further differences. These references and
  their tests are left unchanged, with full internal coverage retained in CI.

### Known bugs

The retained-engine sampler issue in ADR-0065 is unchanged.

### Uncertain

The local full-page font environment differs from CI; those local mismatches are not
counted as passes. No render bug or timing instability was found in the reported canvas.

### Changed frozen tests

Under [ADR-0066](adr/0066-deterministic-screenshot-font.md),
`apps/web/e2e/scene.spec.ts` installs the fixed test face before navigation and awaits
its load and paint. No assertion, case, timeout, coverage floor or tolerance changed.
The sole changed canvas image is the new public phone nine-point-circle reference.

### Acceptance command output

- `playwright test scene --project mobile --grep 'screenshot baseline: nine-point-circle' --repeat-each 3 --workers 1`
  before the corrected reference: 3 failed; identical 390-pixel mismatch each time.
- `e2e:claims scene flows-design design-mobile --grep 'screenshot baseline' --project desktop --project mobile --workers 1`:
  6 internal canvas passes, 3 stale full-page failures. The original canvas files are intact.

- `playwright test scene --grep 'screenshot baseline' --project desktop --project mobile --repeat-each 3 --workers 1`:
  18 passed in 22.7 seconds without updating snapshots.

- CI Pages-base-path validation at 35047fa, run 43714587040: passed, including the
  previously failing mobile screenshot. Actual deployment and smoke jobs were skipped.
- TeX/Asymptote export validation at 35047fa, run 43714590785: passed.

### Requests

None. Push and draft PR updates are authorized; no merge or deployment.

## Maintainer request: select first, then the tool (ADR-0064): NOT ACCEPTED, awaiting the maintainer (2026-11-11)

Not a kit run, no tag. The maintainer's decision (3) of 2026-11-10: select first, then the
tool, "acceptable"; the palette stays as it is. Decision:
[ADR-0064](adr/0064-select-first-then-the-tool.md); SPEC §12 updated in the same commit. Base:
main = 6de43ac (PR #35 merged: the style card below; CI green on it). Branch:
claude/quirky-einstein-wp1t4h, restarted from main after the merge. With this, the three GUI
decisions of 2026-11-10 are all built.

### Done (each item → the tests that show it)

1. **The selection becomes the chosen tool's picks**, in selection order; a full selection
   builds at once (one undo) and the tool stays; a smaller one waits for the rest; a polygon
   takes any number; order-free tools stay order-free (decisions 1–2). →
   `packages/editor/test/selection-tool.test.ts`, `apps/web/e2e/flows-selecttool.spec.ts`
   (first test).
2. **The circle tools take each other's selections** (decision 3): three points with Circle
   (center, point) give the circle through them. → `selection-tool.test.ts`,
   `flows-selecttool.spec.ts` (second test).
3. **Only a selection made in the Move tool counts** (decision 4): found while planning, before
   the browser run: tools select what they build, so "build O, then Incircle" would have taken
   O as a pick. → `selection-tool.test.ts` ("only a selection made in the Move tool counts");
   the frozen flows that build one center after another (`flows-centers`) pass unchanged.
4. **A selection that does not fit** chooses the tool with no picks and says why (decision
   5). → `selection-tool.test.ts`.

### Not done

- The command bar's "tool <name>" line does not use the selection (ADR-0064, Consequences).
- The toolbar's tooltips do not mention select-then-tool.

### Known bugs

None found in this work.

### Uncertain

- e2e in this container: 127 of 132 desktop and mobile tests pass; the 5 failures are the same
  5 as on untouched main. The new spec is desktop-only, like the other flows (its first name
  `flows-select-tool` slipped into the mobile project, whose pattern takes one word after
  `flows-`; renamed).

### Changed frozen tests

None. `packages/editor/test/exports.test.ts` gained lines only (`./selection-tool`).

### Acceptance command output

```
typecheck: every package Done; tsc -p tsconfig.tests.json clean
lint: eslint 0 problems; prettier: All matched files use Prettier code style!
✔ no dependency violations found (961 modules, 5645 dependencies cruised)
ok   tolerance: 1339 files scanned, 0 violation(s)
ok   file-length: 1339 files scanned, 0 violation(s)
ok   test-count: 4857 tests, floor 4857, 0 violation(s)
ok   disabled-tests: 1339 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1339 files scanned, 0 violation(s)
 Test Files  529 passed (529)
      Tests  4857 passed (4857)
All files          |   96.52 |    90.47 |   99.45 |   98.37 |
```

`docs/test-count.txt`: 4845 → 4857 (12 new tests in packages/editor).

### Requests (decisions for the maintainer)

None new.

## Maintainer request: the style card applies at once (ADR-0063): NOT ACCEPTED, awaiting the maintainer (2026-11-11)

Not a kit run, no tag. The maintainer's decision (2) of 2026-11-10: "apply immediately".
Decision: [ADR-0063](adr/0063-style-card-applies-at-once.md); SPEC §12 updated in the same
commit. Base: main = f21a900 (PR #34 merged: the selection box below; CI green on it). Branch:
claude/quirky-einstein-wp1t4h, restarted from main after the merge. The maintainer also
answered the trackpad question of the entry below: two-finger scrolling stays zoom (no change).

### Done (each item → the tests that show it)

1. **Every change in the style card applies at once, one undo per control** (decisions 1–2):
   the editor's `liveStyle` edit (`packages/editor/src/live-style.ts`) and the card's use of
   it. → `packages/editor/test/live-style.test.ts` (one entry per run, a new control is a new
   entry, back to the start leaves none, other edits and undo end the session, a typing
   session does not swallow it, locked layers and drags refuse it, a change that changes
   nothing records nothing), `apps/web/test/style-card-live.test.tsx`,
   `apps/web/e2e/style-popover.spec.ts` (first test: three controls, three undos).
2. **Reset applies at once** (decision 3). → `style-popover.spec.ts` (first test).
3. **The name applies on Enter, on leaving the field, or with Rename** (decision 4). →
   `apps/web/test/style-card-name.test.tsx`, `apps/web/e2e/style-card-rename.spec.ts`.
4. **Closing keeps everything** (decision 5). → `style-popover.spec.ts` (second test),
   `apps/web/e2e/flows-review.spec.ts` (the label test).
5. **Bug found while testing, fixed in the same commit:** the first `liveCommit` recorded an
   undo entry for a change that changes nothing (the kernel's style edit always makes a new
   document) → "a change that changes nothing records nothing" (failed before the fix).

### Not done

- The maintainer's decision (3): select first, then the tool. Next milestone.
- The card's sync with the document (decision 6) is not covered by a unit test: the web tests
  run without a DOM, so the hook is not driven; the e2e flows cover it only indirectly (an undo
  clicked outside the card closes it).

### Known bugs

None found in this work besides the one fixed above.

### Uncertain

- e2e in this container: the style card, review, persist and measurement flows pass on desktop
  and mobile (29 of 30; the failure is the pixel-ratio emulation test that fails on untouched
  main too). No spec of the projects that do not run here (pwa, file-url, long-task,
  drag-frame, fallback) opens the style card (checked by searching them).

### Changed frozen tests

For [ADR-0063](adr/0063-style-card-applies-at-once.md); each asserts the same style and name
lines as before, now without "Write to script":

- `apps/web/e2e/style-popover.spec.ts` (frozen at run-16c): the first test asserts the text
  after each control and one undo per control (it asserted no change before the write and one
  undo for the write); the second asserts that closing keeps the change (it asserted the draft
  was discarded); the segment and label tests lost their "Write to script" clicks; the header
  comment.
- `apps/web/e2e/flows-review.spec.ts` (frozen): the label test's title; the typed label is in
  the text without a click and one undo takes it back; leaving the card keeps `label="pq"` (it
  asserted it was discarded).
- `apps/web/e2e/flows-persist.spec.ts` (frozen): one "Write to script" click removed.
- Not frozen at run-16c, changed the same way: `apps/web/e2e/style-card-rename.spec.ts` (Rename
  and two undos instead of one write), `apps/web/e2e/flows-measurements.spec.ts` (one click
  removed), `apps/web/test/style-card-name.test.tsx` (the Rename button instead of Write).

### Acceptance command output

```
typecheck: every package Done; tsc -p tsconfig.tests.json clean
lint: eslint 0 problems; prettier: All matched files use Prettier code style!
✔ no dependency violations found (959 modules, 5629 dependencies cruised)
ok   tolerance: 1334 files scanned, 0 violation(s)
ok   file-length: 1334 files scanned, 0 violation(s)
ok   test-count: 4845 tests, floor 4845, 0 violation(s)
ok   disabled-tests: 1334 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)   (after the commit)
ok   forbidden-words: 1334 files scanned, 0 violation(s)
 Test Files  528 passed (528)
      Tests  4845 passed (4845)
All files          |   96.53 |    90.49 |   99.45 |   98.36 |
```

`docs/test-count.txt`: 4833 → 4845 (12 new tests: 9 in packages/editor, 3 in apps/web).

### Requests (decisions for the maintainer)

None new.

## Maintainer request: the selection box (ADR-0062): NOT ACCEPTED, awaiting the maintainer (2026-11-10)

Not a kit run, no tag. The maintainer's decision (1) of 2026-11-10: a drag selects with a box,
panning moves to the right button. Decision:
[ADR-0062](adr/0062-selection-box-and-right-button-pan.md); SPEC §12 updated in the same
commit. Base: main = 89032c1 (PR #33 merged: the short notation below; CI green on it). Branch:
claude/quirky-einstein-wp1t4h, restarted from main after the merge.

### Done (each item → the tests that show it)

1. **The selection box** (decisions 1–2): in the Move tool a left drag on empty canvas draws a
   box; the objects wholly inside are selected, in construction order; Shift or Ctrl adds them.
   → `packages/scene/test/box.test.ts` (each shape; unbounded lines never; hidden objects
   never; a larger box never loses an object, 300 random boxes),
   `apps/web/test/gestures-box.test.ts` ("the left button on empty canvas, Move tool"),
   `apps/web/e2e/flows-box.spec.ts` (first test: the box is shown, then the bar hides what it
   selected).
2. **The right (and middle) button pans in every tool; a still right press opens the style
   card** (decision 3). → `gestures-box.test.ts` ("the right button"), `flows-box.spec.ts`
   (second test), and the frozen right-click flows of `style-popover.spec.ts`, which pass
   unchanged.
3. **Unchanged, and tested as unchanged** (decision 4): a press on a point drags it; a finger
   pans; a left drag in a construction tool pans; a second finger ends a box. →
   `gestures-box.test.ts` ("what stays as it was").

### Not done

- The maintainer's decisions (2) and (3): the style card applying at once; select first, then
  the tool. Next milestones.
- A key for panning (Space+drag): ADR-0062, Alternatives.
- The Move tool's help line and the Help panel do not mention the box or the right button
  (the help is generated from the key table, which has no mouse gestures).

### Known bugs

None found in this work.

### Uncertain

- On a laptop trackpad with no right button there is no drag that pans in the Move tool any
  more (two-finger scrolling zooms, as before). See Requests.
- Browsers send `contextmenu` at the press (macOS, Linux) or at the release (Windows). The
  card is opened by the release in both; I could only run Chromium on Linux here, and the
  unit tests drive the gesture class, not a browser's event order on Windows or macOS.
- e2e in this container: 123 of 128 desktop and mobile tests pass; the 5 failures are the same
  5 as on untouched main (four screenshot baselines, one pixel-ratio emulation). I checked the
  specs of the projects that do not run here (pwa, file-url, long-task, drag-frame, fallback)
  for mouse drags on empty canvas: drag-frame presses on a point (a drag, unchanged); none
  pans with the left button.

### Changed frozen tests

For [ADR-0062](adr/0062-selection-box-and-right-button-pan.md):

- `apps/web/e2e/flows-build.spec.ts` ("dragging a free point moves it…"): a left drag from a
  point that is not free used to pan, and the test required the view to move. It now requires
  the view to STAY (the drag draws a box) and B to be unchanged, then pans with the right
  button and requires the view to move, B still unchanged. One import line added.
- `packages/scene/test/exports.test.ts`: lines added only (`./box`).

### Acceptance command output

`pnpm verify` on this branch, locally (`pnpm typecheck && pnpm lint && pnpm depcruise &&
pnpm rules`, then `pnpm test:coverage`); the rules after the commit (the add-only guard reads
commit messages):

```
typecheck: every package Done; tsc -p tsconfig.tests.json clean
lint: eslint 0 problems; prettier: All matched files use Prettier code style!
✔ no dependency violations found (957 modules, 5621 dependencies cruised)
ok   tolerance: 1331 files scanned, 0 violation(s)
ok   file-length: 1331 files scanned, 0 violation(s)
ok   test-count: 4833 tests, floor 4833, 0 violation(s)
ok   disabled-tests: 1331 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1331 files scanned, 0 violation(s)
 Test Files  526 passed (526)
      Tests  4833 passed (4833)
All files          |   96.52 |    90.48 |   99.45 |   98.36 |
```

`docs/test-count.txt`: 4815 → 4833 (18 new tests: 8 in packages/scene, 10 in apps/web; the 2
new e2e tests are not in this count).

### Requests (decisions for the maintainer)

1. **Trackpads:** should two-finger scrolling pan (and pinch or Ctrl+scroll zoom), as in most
   drawing programs? Today the wheel zooms (a frozen e2e flow pins it).

## Maintainer request: the short notation (ADR-0061): NOT ACCEPTED, awaiting the maintainer (2026-11-10)

Not a kit run, no tag. The maintainer's decisions of 2026-11-10 on the Requests of the GUI
milestone below: (1) box selection on a drag, panning on the right button; (2) the style card
applies at once; (3) select first, then the tool, is acceptable, the palette stays; (4) the
script language is in scope: "now do the script language simplification". THIS entry is (4)
only; (1)–(3) are not started (Not done). Decision:
[ADR-0061](adr/0061-the-short-notation-printed.md). SPEC §11.1, §11.3, §15 updated in the same
commit. Base: main = 8bb6915 (PR #32 merged: the GUI milestone below), `pnpm verify` green on
its content before any change (4776 tests). Branch: claude/quirky-einstein-wp1t4h, restarted
from main after the merge.

What was measured first: the maintainer's example line and 25 typical mistakes through the
existing parser (scratch script, not committed). The reader already took `foot(A, BC)`,
`circumcenter(ABC)` and `P, Q = tangents(X, w)` and already gave specific diagnostics; what
made the script verbose was the PRINTER, which the text panel used to replace what was typed.
So this is not a new language: it is a second notation of the same documents, and three
reading additions. A parser rebuilt from scratch was rejected (ADR-0061, Alternatives).

### Done (each item → the tests that show it)

1. **`printShort`: the short notation** (`@geomira/lang/print-short`, ADR-0061 decisions 1–4):
   a line or circle argument of point names as a run, a call of exactly three point names
   glued, the two branches of one call as one statement; only where the reader reads it back
   to the same definition (the printer calls the reader's own `runReading`, `conditionReading`,
   `branchLow`, factored out of geomdraw.ts and build-geomdraw.ts without changing them). →
   `packages/lang/test/print-short.test.ts` (each rule; what stays canonical and why; every
   example and export fixture round-trips), `packages/lang/test/laws/short.test.ts` (S1–S3 on
   generated documents: 300 per run, 3000 with NIGHTLY=1, run once here: passed).
2. **The text panel shows it** (decision 5): typed short stays as typed; what tools build
   appears short; the Claims panel's line numbers are the short text's. →
   `apps/web/test/text-short.test.ts`, `packages/editor/test/command-statements.test.ts` ("the
   panels count the lines of the short text"), `apps/web/e2e/flows-short.spec.ts`.
3. **Reading** (decision 6): `ABC triangle`; `centre` for `center` in a tool name; the `;` hint.
   → `packages/lang/test/reading-short.test.ts`; `docs/language.md` regenerated (its freshness
   test); ADR-0025's grammar block (its verbatim test).
4. **Several statements in the command bar** (decision 7): `;`-separated, one edit, diagnostics
   at their place in the command. → `reading-short.test.ts` (`splitStatements`),
   `command-statements.test.ts`, `flows-short.spec.ts` (the maintainer's example, one undo).

### Not done

- The maintainer's decisions (1)–(3): box selection with right-button panning, the style card
  applying at once, select-then-tool. Next milestones, each with its ADR (they overturn
  ADR-0013 decision 6 and ADR-0029 decisions 3–5 and their frozen tests).
- Saved files, share links and exports still hold the canonical (long) text. See Requests.
- Two point names are not glued (`midpoint(B, C)` stays; `midpoint(BC)` is read but not
  printed), nor four or more: ADR-0061 decision 3 says why. See Requests.
- `;` separates statements only in the command bar, not in a file or the text panel (a line of
  the text is one statement: decision 6).
- "Implicit object creation" beyond what exists: `circle(A, B, C)` and nested calls need no
  declarations (as before); a name used before it is defined is still an error.
- A call with two candidates and ONE name is still an error (the request: "never silently pick
  one"); its message is the kernel's and does not yet suggest `X, Y = …`.

### Known bugs

None found in this work. The two of the GUI milestone below (Circle tool with three points;
fractions in the Objects panel) are unchanged.

### Uncertain

- The desktop screenshot baseline `main-desktop.png` shows the text panel of the nine-point
  example, whose lines are now short (`ninepoint_circle(ABC)`). Here it still passes against
  the old baseline within its 1 % tolerance; CI's renderer decides. If it fails there, the
  baseline is to be regenerated by CI (ADR-0016 decision 19), not edited by hand.
- e2e in this container: 121 of 126 desktop and mobile tests pass; the 5 that fail are the same
  5 that fail on untouched main (four screenshot baselines, one pixel-ratio emulation: this
  container's Chromium is not the pinned one).
- Whether rule (b) should exclude some three-point tools: `harmonic_conjugate(ABC)` and
  `arc(ABC)` are correct and read back, but a reader may prefer them spelled out.

### Changed frozen tests

All for [ADR-0061](adr/0061-the-short-notation-printed.md): e2e flows that read the text panel
now expect the short form of the same line. No assertion removed, no tolerance loosened; each
line is the same figure in the other notation.

- `apps/web/e2e/flows-build.spec.ts`: `c_ABC = circle(A, B, C)` → `c_ABC = circle(ABC)` (three
  places), `poly = polygon(A, B, C)` → `poly = polygon(ABC)` in the panel's lines.
- `apps/web/e2e/flows-centers.spec.ts`: `O = circumcenter(ABC)`, `ω = incircle(ABC)`.
- `apps/web/e2e/flows-claims.spec.ts`, `flows-design.spec.ts`: `H = orthocenter(ABC)`.
- `apps/web/e2e/pwa.spec.ts`: `H = orthocenter(ABC)` (two places). Missed at first: the `pwa`
  project does not run in the dev container; CI's first run on the pull request failed on it
  (ci / verify and deploy / build, the same test), and this is the fix.
- `apps/web/e2e/flows-discovery.spec.ts`: `O = circumcenter(ABC)`.
- `apps/web/e2e/flows-maps.spec.ts`: `c = arc(ABC)`.
- `apps/web/e2e/flows-geomdraw.spec.ts`: the Tangent tool's two tangents are one line `…, … =
tangents(P, ω)` (was two `tangent_from(P, ω, …)` lines; the test still requires both, by the
  two names); after undo, no `tangents(` line; `X, Y = intersect(PQR, QR)` (was the `X =
intersect(circle(P, Q, R), line(Q, R), along(+))` line).
- Not frozen at run-16c but changed the same way: `flows-claimtool.spec.ts` (`claim
concurrent(AP, BQ, CR)`), `flows-measurements.spec.ts` (`angle(BAC)`),
  `flows-selection.spec.ts` (`ω = circle(ABC)`).
- `packages/lang/test/exports.test.ts`: lines added only (`./print-short`, `./statements`).

### Acceptance command output

`pnpm verify` on this branch, locally (`pnpm typecheck && pnpm lint && pnpm depcruise &&
pnpm rules`, then `pnpm test:coverage`), after the commit (the add-only guard reads commit
messages):

```
typecheck: every package Done; tsc -p tsconfig.tests.json clean
lint: eslint 0 problems; prettier: All matched files use Prettier code style!
✔ no dependency violations found (954 modules, 5607 dependencies cruised)
ok   tolerance: 1325 files scanned, 0 violation(s)
ok   file-length: 1325 files scanned, 0 violation(s)
ok   test-count: 4815 tests, floor 4815, 0 violation(s)
ok   disabled-tests: 1325 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1325 files scanned, 0 violation(s)
 Test Files  524 passed (524)
      Tests  4815 passed (4815)
All files          |   96.53 |    90.47 |   99.45 |   98.36 |
```

`docs/test-count.txt`: 4776 → 4815. I wrote 37 of the 39 new tests (26 in packages/lang, 7 in
packages/editor, 4 in apps/web); I have not identified where the other 2 are generated. The 3
new e2e tests are not in this count.

e2e (`playwright test`, desktop and mobile, with the container's Chromium): 121 passed, 5
failed, the 5 of Uncertain. CI's runs are the source of truth: see the pull request.

### Requests (decisions for the maintainer)

1. **Should saved files, share links and the export's text be short too?** Today only the text
   panel is. The reader takes both, so nothing breaks either way; making `print` short rewrites
   the export goldens, the PNG text chunk and the editor baselines (one ADR, many snapshot
   updates, no behaviour change).
2. **Two point names:** print `midpoint(BC)`, `segment(AB)`, `perp_bisector(AB)`? It needs a
   rule for which tools read well that way (`circle(OA)` does not); the registry's symmetry
   data (ADR-0029) could decide it: glue only where the two points may be swapped.
3. **`;` in the text panel:** accept it there by splitting the line on apply (the panel would
   then show one statement per line)?

## Maintainer request: GUI, milestone 1 (ADR-0060): NOT ACCEPTED, awaiting the maintainer (2026-11-10)

Not a kit run, no tag. The request (2026-11-09/10): keep the engine, make the GUI and its
interaction logic good; "no option for even creating new layer". The maintainer narrowed it
during the session: no audit of the engine's edge cases or stability (done separately), only
the GUI and its logic. Decision: [ADR-0060](adr/0060-several-objects-and-layers-from-the-panel.md).
SPEC §12 and §15 are updated in the same commit. Base: main = 1a6d663 (PR #31), on which
`pnpm install && pnpm verify` was green before any change (516 files, 4744 tests; rules clean).
Branch: claude/quirky-einstein-wp1t4h.

What was looked at first (in the running app, driven with Playwright, and in the code): the
toolbar and every tool's prompt, building with the Point, Line, Circle, Intersection and Tangent
tools, the text panel on Geomdraw's notation, selection, the style card, Delete, the Objects
and Layers panels. Findings that this milestone fixes are in ADR-0060's context; the others are
under Not done and Requests.

### Done (each item → the tests that show it)

1. **A layer can be made, named and filled from the Layers panel** (ADR-0060 decision 6): "New
   layer" with an offered name (layer1, layer2, …), the new layer becomes the active one; each
   layer's name is a field (Enter renames); a name is refused in place with the kernel's words;
   "← selection" moves the selected objects to a layer. →
   `packages/editor/test/selection-actions.test.ts` ("layers from the panel": the offered name;
   one history entry and its undo; `layerNameProblem` refuses exactly what `addLayer` refuses),
   `apps/web/test/selection-web.test.tsx` ("the Layers panel"), `apps/web/e2e/flows-selection.spec.ts`
   (second test).
2. **Several objects can be selected** (decisions 1–2): Shift, Ctrl or Cmd + click toggles an
   object in the selection on the canvas and in the Objects panel; Ctrl+A selects what is
   drawn. → `selection-actions.test.ts` ("the extended click of the Move tool", "select all"),
   `packages/editor/test/keymap-select-all.test.ts`, `selection-web.test.tsx` ("a click with
   Shift or Ctrl held": through the real gestures; a moved press still drags),
   `flows-selection.spec.ts` (first and third tests).
3. **Actions on the whole selection, one undo each** (decisions 3–4): the selection bar on the
   canvas: Hide / Show, Label off / Label on, move to a layer, Delete, clear; only what would
   change something is offered. → `selection-actions.test.ts` ("selection actions: one edit,
   one undo", "refusals change nothing and say why", "the selection bar summary"),
   `selection-web.test.tsx` ("the selection bar"), `flows-selection.spec.ts`.
4. **An eye on every row of the Objects panel** (decision 5): one click hides or shows that
   object. → `selection-actions.test.ts` ("acts on given ids instead of the selection"),
   `selection-web.test.tsx` ("an object row's eye"), `flows-selection.spec.ts` (third test).
5. **Bug fixed with its test** (decision 3): Delete on a selection where one object is built
   from another was refused whole ("there is no object #…"); unreachable before, since only one
   object could be selected. → `selection-actions.test.ts` ("remove: an object another selected
   object takes with it is not named twice").
6. `CHANGELOG.md` (new, asked for by the request). `docs/test-count.txt`: 4734 → 4776 (32 new
   tests: 20 + 2 in packages/editor, 10 in apps/web; the 3 e2e tests are not in this count).

### Not done

- The rest of the request: the tools' input logic (one Circle tool for centre + point and three
  points; select first, then choose the tool), box selection, styling several objects at once,
  the toolbar's 70 buttons in one scrolling palette, and the text panel rewriting what was typed
  into the long canonical form. Each needs a decision of the maintainer: see Requests.
- The scripting language is untouched. The maintainer's last instruction limited this work to
  the GUI and its logic.
- No audit of the engine (withdrawn by the maintainer during the session). A reviewer that had
  started on the kernel's tools was stopped; it reported nothing, so nothing from it is recorded.
- Three of the five background reviewers of this session (language, editor, web app) ended on
  an API rate limit before reporting; only the digest of ADR-0001 to ADR-0059 was delivered.
  I read the SPEC, STATUS's last three sections, that digest, and the kernel, editor and web
  sources this milestone touches; I did NOT read every ADR in full myself (CLAUDE.md's session
  protocol, step 1).

### Known bugs

- Found while trying the app, not fixed (outside this milestone):
  - The Circle (center, point) tool given three existing points builds circle(A, B) from the
    first two and starts a new circle with the third; there is a separate tool for three points
    (K). Reproduction: key C, click A, B, C.
  - The Objects panel prints a free point's coordinates as fractions (`point(-29/10, -3/2)`)
    where the text shows `(-2.9, -1.5)`.

### Uncertain

- e2e in this container: 118 of 123 desktop and mobile tests pass; 5 fail, and the same 5 fail
  on the untouched base (checked by stashing the change and re-running them): the screenshot
  baselines `claims-desktop`, mobile `euler-line`, `nine-point-circle`, `reflection-layer`, and
  "the canvas takes the new pixel ratio" (CDP emulation). The container's Chromium (build 1243)
  is not the one Playwright 1.56.1 pins (1194), and the baselines are CI's renders (ADR-0016
  decision 19). CI decides; if a baseline does differ there because of this change, it is the
  Layers or Objects panel in a screenshot, and I have not seen one that shows them.
- Whether the selection bar should also appear right after a tool builds an object (the tool
  selects what it built, so the bar shows): it is useful for "hide what I just made", and it is
  one more thing on the canvas. Left as built; a maintainer call.

### Changed frozen tests

None. `packages/editor/test/exports.test.ts` gained lines only (the `./selection-actions`
subpath and its names).

### Acceptance command output

`pnpm verify` on this branch, locally (its five steps, run as `pnpm typecheck && pnpm lint &&
pnpm depcruise && pnpm rules` and then `pnpm test:coverage`):

```
typecheck: every package Done; tsc -p tsconfig.tests.json clean
lint: eslint 0 problems; prettier: All matched files use Prettier code style!
✔ no dependency violations found (946 modules, 5565 dependencies cruised)
ok   tolerance: 1314 files scanned, 0 violation(s)
ok   file-length: 1314 files scanned, 0 violation(s)
ok   test-count: 4776 tests, floor 4776, 0 violation(s)
ok   disabled-tests: 1314 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1314 files scanned, 0 violation(s)
 Test Files  519 passed (519)
      Tests  4776 passed (4776)
All files          |   96.52 |     90.4 |   99.44 |   98.36 |
```

e2e (`playwright test`, the desktop and mobile projects, with the container's Chromium): 118
passed, 5 failed before this change's last layout edit; the same 5 fail on the untouched base
(Uncertain). After it, the specs of the panels this change touches (flows-selection,
flows-build, flows-audit, flows-views, flows-inversion, scene, mobile): 32 passed, the same 3
mobile screenshot baselines failed. CI's runs are the source of truth: see the pull request.

### Requests (decisions for the maintainer)

1. **Rebuild or extend the editor core?** My recommendation: extend. Its design is sound (one
   immutable state, every change an edit, tools as data, one history); what made the GUI poor
   was missing wiring, as this milestone shows (the selection list and its modes existed and
   nothing used them). A rebuild from scratch deletes or rewrites about 9,400 lines of frozen
   editor tests and most of 50 e2e specs for behaviour that is mostly kept.
2. **Box selection.** A drag on empty canvas pans today (ADR-0013 decision 6). Options: (a) the
   Move tool's drag on empty canvas draws a selection box, and panning moves to the middle
   button, the right button and two fingers (GeoGebra's way; changes ADR-0013 and its e2e
   flows); (b) Shift+drag draws the box, plain drag still pans (additive).
3. **Style card: apply at once?** Today a change is a draft until "Write to script" (ADR-0029).
   Applying each change immediately, as one undoable edit per change (a slider drag coalesced),
   is what GeoGebra does; it overturns ADR-0029 decisions 3–5 and their frozen tests.
4. **The tools.** (a) One Circle tool cannot tell centre + point from the first two of three
   points by clicks alone; it can by SELECTION FIRST (select three points, press Circle →
   through them; select two → centre and point), which also gives every tool an any-order
   input. (b) The palette: 70 buttons in one scrolling column; grouping the long tail (inversions,
   similitude, conics) behind fly-outs is a change of ADR-0016's layout.
5. **The text panel.** It replaces what was typed with the canonical long form: `P, Q =
tangents(X, w)` becomes two `tangent_from(…, orient(±))` lines, `foot(A, BC)` becomes
   `foot(A, line(B, C))` (ADR-0025 decision 1, "read but never printed"). Printing the short
   forms, or keeping the typed text, changes the canonical text that the language laws, the
   export goldens and saved files pin; a new ADR and a migration plan would come first. Say
   whether the language is in scope again.

## Fix: "fit to the figure" on an extent of rounding noise (2026-11-06)

Both nightlies on main after PR #30 (https://github.com/youseng/geomira/actions/runs/42160893083,
https://github.com/youseng/geomira/actions/runs/42206353891) failed the same label law again, on a
different bug: for Z' = (18.2, 0.5) and Z = homothety(Z', Z', 17.5) the scene's bounds were two
floats of one point (3.6·10⁻¹⁵ wide), `fitViewport` zoomed to about 5·10¹⁶ and the page refused to
draw ("zoomed in beyond the precision of the coordinates"); the law read that message as a label.

- Done: `fitViewport` (`packages/scene/src/viewport.ts`) treats an extent it could only show past
  `viewProblem`'s precision limit as one point (the default zoom, as for zero extent) →
  `packages/scene/test/fit-precision.test.ts` (the nightly's case and a property; both failed
  before the fix).
- Changed frozen tests: none.
- Acceptance output: `pnpm verify` locally: 516 files, 4744 tests passed; rules clean. The label
  law passes 5 times in a row with NIGHTLY=1.

## Fix: the nightly's label law on main (2026-11-05)

The first nightly after PR #29's merge (https://github.com/youseng/geomira/actions/runs/41634497192)
failed one test: `apps/web/test/laws/label-hit-laws.test.ts` ("generated documents") found a point
labelled `"*"` (a single superscript run) whose hit box reached down to the label's reference
point, 6.8 px below the drawn star. Mutation shards and the gate passed in that run.

- Done: `labelGlyphs` (`packages/scene/src/label-hit.ts`) boxes a label by its runs only; a label
  with no runs keeps its empty box at the reference point (ADR-0049 unchanged) →
  `packages/scene/test/label-hit-raised.test.ts` (failed before the fix: 6.8 px for a lone
  superscript, 6.95 px for a lone subscript under a top-anchored label).
- Changed frozen tests: none.
- Acceptance output: `pnpm verify` locally: 515 files, 4741 tests passed; rules clean (add-only
  compared with run-16c). The label law also passes with NIGHTLY=1.

## Maintainer request: usability (items 1–10): ACCEPTED (2026-11-03)

Not a kit run, no tag. Decisions: one ADR per item, [ADR-0045](adr/0045-common-tangents-and-similitude-centres.md)
(1), [ADR-0046](adr/0046-rename-in-the-style-card.md) (2), [ADR-0047](adr/0047-text-applies-as-you-type.md)
(3), [ADR-0048](adr/0048-measurements-are-visible.md) (4), [ADR-0049](adr/0049-drag-a-label.md) (5),
[ADR-0050](adr/0050-descriptive-names.md) (6), [ADR-0051](adr/0051-claims-from-the-gui.md) (7),
[ADR-0052](adr/0052-what-is-special-budget-fairness.md) (8), [ADR-0053](adr/0053-node-engines-22-19.md) (9),
[ADR-0054](adr/0054-kernel-mutation-survivors.md) (10), and
five found while driving CI and the nightly to green: [ADR-0055](adr/0055-package-test-timeout.md)
(the package tests' timeout, and the slow-test threshold), [ADR-0056](adr/0056-lehmer-gcd.md) (gcd
by Lehmer's algorithm), [ADR-0057](adr/0057-mutation-shards-cold-within-the-limit.md) (the mutation
shards), [ADR-0058](adr/0058-cheaper-mutation-timeouts.md) (cheaper mutation timeouts) and
[ADR-0059](adr/0059-cold-shard-limit-150-minutes.md) (a shard's cold run within 150 minutes,
amending ADR-0038). The maintainer's decisions of 2026-11-01 and 2026-11-02 are in ADR-0045's
amendment (concentric circles), ADR-0055's amendment, ADR-0058 and ADR-0059. SPEC §6.2, §7,
§10.1, §11.1, §12, §13, §14 and §15 are updated in the commits of those ADRs. Base: main = 9ade9a3 (PR
#28, tag run-16c), ACCEPTED; `git fetch --tags && pnpm install && pnpm verify` was green on it
before any change (4213 tests; add-only guard against run-16c: 0 violations). Branch:
ccr-ab97e07e-93qqyk. PR: https://github.com/youseng/geomira/pull/29.

How the work was done: each item was built on its own branch (a git worktree), with its tests
first, then merged into this branch with a merge commit; after each merge the suites of the
packages it touched were run again on the merged code, and the branch was pushed (CI on every
push). Merge conflicts and cross-item fixes are in the merge commits and listed under "Merges".

Accepted on the maintainer's rule (2026-11-02: one cold nightly after ADR-0059; if every shard
finishes and the gate passes, the request is accepted on that run), confirmed by the maintainer on
2026-11-03. On 98dd441, the last code commit (this STATUS commit changes docs only), everything is
green:

- CI: https://github.com/youseng/geomira/actions/runs/41434684548 (push) and
  https://github.com/youseng/geomira/actions/runs/41434695044 (pull_request).
- tex: https://github.com/youseng/geomira/actions/runs/41434684524 (push) and
  https://github.com/youseng/geomira/actions/runs/41434694893 (pull_request; they compile the new
  fixture `tests/fixtures/export/measurements.geo`).
- deploy (build and e2e, the single file in three engines):
  https://github.com/youseng/geomira/actions/runs/41434684781.
- Nightly, cold (dispatched with `full`: every one of the 30 mutation shards from scratch, as main's
  first nightly after the merge will run them; the NIGHTLY=1 test job with the 20,000-run fuzz):
  https://github.com/youseng/geomira/actions/runs/41434694361: success. Every shard finished within
  ADR-0059's 150 minutes (the longest kernel-a 104 and kernel-c 90; the others 4–82), and the gate
  passed (scores under Acceptance command output).

The kernel's mutation score is 92.76 %, up from 89.49 % on main before the request (item 10), and
0.24 points short of the request's 93 % aim (Not done).

### Done (each item → the tests that show it)

1. **Common tangents and centres of similitude** (ADR-0045).
   - `tangent(c1, c2, …)` and `tangent_point(c1, c2, …)` (the touch point on c1) for two circles,
     two conics, a circle and a conic: up to four candidates; a selector judges the touch point
     on the first curve. Two circles in closed form in every field; the external and internal
     pairs each counted on their own gap as a length with the band; touching circles → one
     double tangent; one inside the other, concentric or equal → Undefined with the reason. A
     conic: the dual problem through ADR-0043's pencil, floats only (Inexact over Q and mod p);
     the line at infinity and an asymptote of the first curve are not candidates.
   - Low-level selectors of two circles: `along(−)` / `along(+)` = the external / internal pair
     (no line, an achiral direction O₁→O₂: reflection-equivariant by SPEC §7's definition);
     `orient(±)` = the side of O₁O₂ (orientation-dependent, written only when nothing else
     decides). A vanishing pair gives "no common tangent satisfies …", never the other pair.
   - `exsimilicenter(c1, c2)`, `insimilicenter(c1, c2)`: exact over Q when both radii are
     rational, else Inexact (`radical`); equal radii → the exsimilicenter is the point at
     infinity of O₁O₂; concentric circles of different radii → both are the common centre, exact
     in every field (the maintainer's decision, ADR-0045 amendment, 21b1a14 →
     `kernel/test/similitude-concentric.test.ts`, failed before); identical circles → Undefined; symmetry c1 ↔ c2 ('value'); guarantee: collinear
     with the centres; export numeric.
   - GUI: the Tangent tool's second click on a curve builds every common tangent as one batch,
     each with the GUI choice (filters, then along(±) with near/far_from, then orient);
     Exsimilicenter and Insimilicenter in Centers (keys `.` and `:`: every letter and digit is
     taken).
   - → `kernel/test/helpers/degenerate-common-tangents.ts`, `helpers/degenerate-similitude.ts`,
     `helpers/similitude-properties.ts`, `kernel/test/laws/l3-common-tangents.test.ts` (1922 exact
     samples), `laws/l11-common-tangents.test.ts`, `common-tangents-mirror.test.ts` (L16),
     `theorems-common-tangents.test.ts` (the tangents meet at the centres of similitude; Monge's
     theorem in both forms, exact over Q; each tangent touches both curves),
     `lang/test/common-tangents.test.ts`, `editor/test/common-tangents-tool.test.ts`.
2. **Rename in the style card** (ADR-0046): a Name field; Write to script is one batch of the
   kernel's rename and the style edit (one history entry); images follow (A* → P*, A** → P**);
   an invalid or taken name shows the kernel's message, Write disabled; a managed image's field
   is read-only ("A* is the image of A in layer inv: rename A"). → `editor/test/style-card-rename.test.ts`,
   `web/test/style-card-name.test.tsx`, `web/e2e/style-card-rename.spec.ts`.
3. **The text applies as you type** (ADR-0047).
   - `TEXT_APPLY_PAUSE_MS = 500` (apps/web/src/text-apply.ts); the decision is taken when the
     pause ends (`editor/src/text-draft.ts`). The field keeps the text as typed (caret and scroll
     stay); Apply text, Ctrl+Enter and leaving the field print the figure.
   - The merging rule: automatic applies at most `TEXT_MERGE_MS = 3000` ms apart are one history
     entry; leaving the field, Apply text, Ctrl+Enter, any other entry, undo, redo or a drag end
     the session; typing back to the document before the session drops its entry.
   - A text with errors is never applied; its diagnostics stay.
   - The race (the audit's hunt item): any document change that is not the text panel's own drops
     the pending apply; the typed text is kept, marked stale ("The figure changed meanwhile…"),
     applied only by Apply text or Ctrl+Enter as an entry of its own (Revert text drops it).
   - One parse per text: the diagnostics' parse is handed to replaceText
     (`@geomira/lang/parse-text`). On the 150-object figure an automatic apply takes 3–4 ms (12 ms
     with a second parse); the diagnostics' parse per keystroke (unchanged) 12–18 ms.
   - → `web/test/text-apply.test.ts` (fake timers; every kind of other change, the label drag
     added after the merge), `editor/test/text-draft.test.ts`, `editor/test/text-typing.test.ts`,
     `lang/test/parse-text.test.ts`, `web/test/caret.test.ts`, `web/e2e/flows-typing.spec.ts`.
4. **Measurements are visible** (ADR-0048).
   - The language: `show[=true|false]` draws a measurement, `digits=N` (0–10, default 2) sets its
     decimals, printed after `label_dist`; absent `show` = not drawn, so old files and every
     golden snapshot are unchanged. → `lang/test/measure-attrs.test.ts` (P1/P2; the P1–P3
     generator draws both).
   - What is drawn: `dist` of two points and `dist(P, l)` (to the foot), `angle` and `dangle`, with
     named arguments. A distance is its value label at the middle of the segment, 6 px to the left
     of A→B at any zoom; an angle is the mark arc (14 px) with its value in degrees on the
     bisector; a style `label` is a prefix ("AB = 3.61"). Every other number is "not drawn" with
     the reason; an Undefined measurement is listed with its reason, not drawn. →
     `scene/test/measure.test.ts` (offsets at zooms 0.5 to 10⁶, L8 and L9).
   - The Distance and Angle tools build with `[show]` (an existing unshown one is shown by one
     style edit); its value label drags with ADR-0049's gesture; a Move click on a label selects
     its object; the Measurements list (`editor/src/measurements.ts`: name, definition, value,
     Undefined with its reason) at the top of the Objects panel; the style card gives a shown
     measurement the fields of a drawn object plus Decimals. → `editor/test/measurements.test.ts`,
     `web/test/measurements-web.test.tsx`, `web/e2e/flows-measurements.spec.ts`.
   - Exports draw shown measurements (SVG, PNG, TikZ, Asymptote; values through `texLabel`);
     `tests/fixtures/export/measurements.geo` with its golden snapshots, compiled by tex.yml. →
     `export/test/measure-export.test.ts`.
5. **Drag a label** (ADR-0049).
   - Labels are hit-tested on the box the renderer draws (`scene/src/label-hit.ts`; the renderer
     draws through it, pixel for pixel as before); labels stay out of `hitTest`.
   - The gesture (`editor/src/label-drag.ts`): dragStart(id, 'label') → dragLabel(angle, dist) →
     dragEnd | dragCancel, one history entry writing `label_angle` / `label_dist`; any styled
     object (points, lines, circles, marks, images).
   - Priority in the Move tool: a draggable point's dot plus the 6 px pick radius wins; elsewhere
     the label box (plus 2 px) drags the label; else the view pans. Whole degrees, whole px,
     distance clamped to 0–100 px (`MAX_LABEL_DRAG_PX`; the text still takes up to 1000 px).
   - Touch: a move of more than 4 px before 500 ms is a label drag; a still 500 ms press opens the
     style card (ADR-0029) and cancels the started drag.
   - SPEC §12, §13 and ADR-0010 decision 13 (amended by a note) say labels are hit.
   - → `scene/test/label-hit.test.ts`, `web/test/laws/label-hit-laws.test.ts` (drawn = hit),
     `editor/test/label-drag.test.ts`, `web/test/gestures-label.test.ts`, `web/e2e/label-drag.spec.ts`.
6. **Names that say what an object is** (ADR-0050): `l_AC`, `s_AC`, `r_AC`, `c_ABC`, `c_O` (both
   circle tools with a centre), `t_A`, the tangents from P `t_P`, `t_P_2`, perpendiculars and
   parallels `l_P`, `l_P_2`, a polygon side made by a click `s_AB`. `l_{AC}` is not grammatical
   (braces only in point names). Fallback to l, l_1 … when a point's name cannot be glued (a
   lowercase name, A*, M_{ab}, a prime not last) or the name passes 12 characters
   (`MAX_DESCRIPTIVE_NAME`); taken → `base_2`, `base_3`, …; conventional names win; nothing is
   renamed. → `editor/test/descriptive-names.test.ts` (31 tests, 22 failed before).
7. **Claims from the GUI** (ADR-0051).
   - Reproduced first: a line step refused points (cevians not drawn), concurrent waited for a
     fourth line without saying Finish (cevians as segments), the claim bar answered `AP, BQ, CR
are concurrent` with `expected "=", found ","`, and the kinds with a number were not in the
     tool. → `editor/test/claim-tool-lines.test.ts`, `lang/test/claim-read-problems.test.ts`.
   - Every registry kind is in the claim tool, each number from the tool's field
     (`editor/src/claim-tool.ts`) → `editor/test/claim-tool-kinds.test.ts` (enumerates the
     registry).
   - Lines by two points (`line(A, P)` in the text) or by line, segment or ray objects (carriers)
     → `claim-tool-lines.test.ts`, `web/e2e/flows-claimtool.spec.ts`.
   - The claim bar: accepted forms, completions, and the word it could not read
     (`editor/src/claim-bar.ts`) → `editor/test/claim-bar.test.ts`, `flows-claimtool.spec.ts`.
   - New kinds: `similar` (either orientation), `similar_direct`, `similar_opposite`, `congruent`,
     `congruent_direct`, `congruent_opposite`, `length_product` (AB·CD = EF·GH, polynomial),
     `length_sum` (AB + CD = EF, not polynomial) → `claims/test/kinds-triangles.test.ts`,
     `claims/test/laws/l12-triangles.test.ts` (L12 and L17), `lang/test/triangle-claims-notation.test.ts`.
   - Discovery: the new kinds come in through the registry, not searched (listed with the
     reason) → `discovery/test/new-kinds-no-flood.test.ts`.
8. **"What is special?" budget fairness** (ADR-0052).
   - The cause: the find job screened every kind to its budget before testing anything; a stop
     during the screen ended with nothing. On an idle machine run-16c found 11 facts on the
     reported figure, so the tests stop the job after a number of steps, not a time.
   - The rule: every searched kind first screens min(firstLook = 1,000, candidatesPerKind)
     candidates (half in construction order, half newest first); when some kind is not settled,
     the first round tests those facts with half the test runs, the long scan continues, and a
     second round tests the rest. Caps are listed ("checked 1,000 of more than 20,000 conconic
     candidates: time budget").
   - A stop while the ranking rebuilt its knowledge ran the rest of the rebuild in one step
     (185 ms): fixed.
   - ADR-0037's gate (`fallback-discovery.spec.ts`): longest task 49–79 ms, 7–9 of about 4,750 over
     16 ms (run-16c: 55–83 ms, 11–14).
   - → `web/test/find-fairness-150.test.ts` (the reported 156-object figure: 0 facts on run-16c,
     now at least 3 with D = X), `discovery/test/find-fairness.test.ts`,
     `discovery/test/scan-rounds.test.ts`, `discovery/test/rank-stop.test.ts`.
9. **engines.node ≥ 22.19** (ADR-0053) → `scripts/engines.test.ts`.
10. **Kernel mutation** (ADR-0054).
    - Survivors from the nightly on main 9ade9a3 (run 40897490665: kernel 89.49 %, kernel-j
      75.92 %, kernel-b 78.63 %). Eight behaviour-test files, each under a second:
      `kernel/test/conic-pencil-edges-behaviour.test.ts`, `conic-conic-behaviour.test.ts`,
      `conic-pairs-edges-behaviour.test.ts`, `proj-edges-behaviour.test.ts`,
      `conic-core-behaviour.test.ts`, `arcs-rays-behaviour.test.ts`, `map-edges-behaviour.test.ts`,
      `tool-edges-behaviour.test.ts`.
    - Three no-op branches removed, each shown by a test: conic-conic's `ranged` flag and
      `vertexNear`'s non-finite-centre check, proj-side's affine shortcut. The rest are listed in
      ADR-0054 decision 4 with the reason (equality boundaries at EPS and BAND, redundant
      terminators, the most isolated root, polish guards, near-infinity guards, …).
    - A bug fixed on the way (test first): two conics without a known point, the first shaped
      like a circle, far from the origin, were reported as not meeting.
    - Local measurement: kernel 89.49 % → 93.96 % (kernel-j 81.42 %); the nightly's numbers are
      under Acceptance command output.

### Nightly findings (found by the nightly, fixed on this branch)

- **The L14 fuzz test (20,000 runs, NIGHTLY=1)** found that a label drag (item 5) moved away and
  back to where it started removed its history entry at dragEnd; the frozen model of the drag
  protocol shrinks the history only on dragCancel (run 41218368581, seed 20261021, path 1830). The
  drop now keeps the entry, as a point drag does (ADR-0049 amendment) →
  `editor/test/label-drag.test.ts` (failed before), the nightly test job green since.
- **Thirteen of twenty mutation shards past 100 minutes** on the first cold run: item 1's tools
  shift the seeded walk of the frozen `kernel/test/hunt-extreme.test.ts`, which then draws an exact
  `foci` call on a conic with 16,700-digit coefficients (37–48 s, 97 % in Euclid's gcd). gcd by
  Lehmer's algorithm and bitLength from hex (ADR-0056): that call 3.5 s, hunt-extreme's exact part
  95.7 → 14.2 s (run-16c 14.7), the kernel's mutation test set 302 → 213 s (run-16c 199) →
  `num/test/gcd-lehmer.test.ts` (equal to Euclid on 1,500 pairs and edge cases; faster than Euclid
  on large numbers; failed before). Its first speed bound (3 times on 30,000 bits) failed num's dry
  run under Stryker's instrumentation on 4fd0fc5 (2.65 measured: the source's gcd is instrumented,
  the test's Euclid is not); it is 2 times on 50,000 bits with a median of three since 98dd441.
- **claims and discovery-b/-c/-d/-e past 100 minutes cold**, older than this branch (discovery-d's
  sources are unchanged and its mutants ran at run-16c's rate side by side; claims had 6,456 mutants
  on run-16c, its last measured full run 47 minutes with 2,342). Shards rebalanced (ADR-0057):
  claims in four shards, discovery in fourteen, kernel files moved between the eleven kernel shards
  → `scripts/mutation-claims.test.ts`, `scripts/mutation-discovery.test.ts`,
  `scripts/mutation-shards.test.ts`.
- **CI's verify on 56ab141**: the frozen `kernel/test/tools-circles.direct.test.ts` sweep past
  vitest's 5 s default (about 4 s under coverage on an idle machine, run-16c too): the package
  tests' timeout is a 15 s hang guard (ADR-0055); at the maintainer's request the reporters list
  every test slower than 2.5 s, in CI's log too (ADR-0055 amendment, e2716c7 →
  `scripts/vitest-config.test.ts`).
- **The cold-run limit** (the maintainer's decisions): cheaper timeouts, timeoutFactor 1.2 and
  timeoutMS 2,500, no test out of the mutation run (ADR-0058 → `scripts/stryker-timeouts.test.ts`),
  then a shard's cold run within 150 minutes, the job's limit 170 (ADR-0059, amending ADR-0038; cold
  runs happen only after merges; incremental runs are unaffected), and ADR-0045's two tool files
  out of the catch-all kernel-h into kernel-f and kernel-d.

Cold nightly shard minutes (every shard from scratch; a shard at 100 ran out of time):

| run (commit)                                      | layout                | shards past 100                                             | the others                                                            |
| ------------------------------------------------- | --------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| 41218368581 (5fef14e)                             | 20 shards (run-16c's) | 13                                                          | kernel-b 44, -c 54, -f 67, -j 56, num 5, discovery 65, discovery-a 42 |
| 41230221798 (a0d505b, ADR-0056)                   | 20                    | claims, discovery-b, -c, -d, -e                             | kernel 18–95 (a 95, i 86), num 7, discovery-a 70, discovery 33        |
| 41242777649 (d08200e, ADR-0057)                   | 25                    | kernel-h, discovery-b, -d                                   | 7–87 (claims-a 87)                                                    |
| 41254264516 (bbd6b41, amendment)                  | 30                    | kernel-f (63 timeouts)                                      | 7–82; kernel-c 100 (finished)                                         |
| 41296971836 (9784b4e, ADR-0058)                   | 30                    | kernel-h (94 %, 147 timeouts)                               | 4–93                                                                  |
| 41407651278 (4fd0fc5, ADR-0059, 150-minute limit) | 30                    | none; num stopped at its dry run (the gcd speed test above) | 10–86                                                                 |
| **41434694361 (98dd441)**                         | **30**                | **none**                                                    | **4–104 (kernel-a 104, kernel-c 90, kernel-g 82): gate passed**       |

A timed-out mutant cost about 1.5 times its covering tests (1.2 since ADR-0058; the kernel suite runs
107 s under coverage), so how many mutants cross the timeout on a given runner decides a shard's
minutes: the same files took 48, 62 and more than 100 minutes in kernel-f. Hence ADR-0059's
150-minute limit with margin rather than more splits.

### Merges and cross-item changes

- Item 1 + item 7: `editor/src/machine-build.ts`, `prompt.ts` (both prompts kept),
  `machine.ts` (item 1's `pairPick` renamed `secondCurvePick`).
- Item 7 + item 8: `discovery/test/scan-rounds.test.ts` (new in this branch) lists ADR-0051's kinds
  among the kinds not searched (7818ec0).
- Items 2/5 + 7, item 3 + the rest: the editor's exports list, `web/src/SidePanel.tsx`, SPEC §12
  (both coalescings named).
- Item 3 + item 5: `web/test/text-apply.test.ts` gains the label drag (56ab141).
- The four cold nightlies and their fixes: Nightly findings, above.
- ADR-0055: CI failed on 56ab141 with the frozen `tools-circles.direct.test.ts` sweep past vitest's
  5 s default; it takes about 4 s under coverage on an idle machine on run-16c as well. The
  `packages` project's timeout is a 15 s hang guard (a7e4b2e).

### Not done

- Item 1: no e2e spec for the common-tangent GUI flow (editor tests cover it); two conics have no
  low-level selector, so the GUI may build only some of four tangents (its notice names the
  others).
- Item 2: the Name field takes the stored name (`\omega`, not ω).
- Item 3: `flows-typing.spec.ts` runs on the desktop layout only (on the phone the drawer covers
  the canvas the drag presses).
- Item 5: no hover highlight or cursor change over a label (not asked).
- Item 6: tools outside the list keep generic names (perpendicular bisector, bisectors, symmedian,
  polar, radical axis, circle on a diameter, excircle, nine-point circle, conics, arcs, images);
  a line's label, when shown, draws `l_AC` as l with subscript A, then C (a `label="l_{AC}"`
  would be a follow-up).
- Item 7: "What is special?" does not search the new kinds (a closure rule for similar triangles
  first); `O, G, H are collinear` is still refused (it names "are" now).
- Item 8: `hunt` keeps the single scan.
- Item 10: the remaining survivors of ADR-0054 decision 4. **The kernel's score is 92.76 % on the
  accepted cold run (89.49 % on main before), 0.24 points short of the request's 93 % aim.**
- The request's constraint "shards within 100 minutes on a COLD run" is replaced by ADR-0059's
  150 minutes (the maintainer's decision); on the accepted cold run kernel-a took 104 minutes.
- Per-shard targets (75 %, the gate is per package): claims-c 76.26 % is the lowest shard; every
  package passes.
- Item 4: no dimension line (ADR-0048 decision 7, a later style option); radius, ratio, area and
  measurements of inline expressions are not drawn (each says why); the precision is per object
  (`digits`), not a document directive; the Measurements list shows the settled figure (it updates
  at the drop, like every panel; the labels on the figure are live in every frame).

### Known bugs

- Found by item 8, present on run-16c, not fixed:
  - A measure kind's candidate list ends at candidatesPerKind silently when its match count is under
    countLimit: no stop and no cap line. Reproduction: the corpus base figure plus the two conics,
    candidatesPerKind 400: dangle reports `{checked: 400, total: 6536}` without a stop.
  - A construction fact listed twice among the hidden ones: B, C, M = midpoint(B, C),
    N = midpoint(B, M) and eight free points list BM = CM twice.
  - One grouping step of about 80 ms on the 150-object figure (ADR-0037's follow-up).
- Found by item 10, not fixed: an angle mark's arms collapse onto its vertex under a projective map
  whose matrix is scaled small (the derivative lacks the 1/W(b)² factor; matrices are never
  normalised, ADR-0040). Reproduction: `applyProjective(FloatField, {type: 'projective', m:
[-1e-12, 0, 0, 0, -1e-12, 0, 0, 0, -1e-12]}, mark b = (1, 1), from = (3, 1), to = (1, 2))` gives
  from = to = b.
- The 150-object figure's diagnostics parse per keystroke costs 12–18 ms (mostly the
  repeated-construction check); item 3 adds no parse per keystroke.

### Uncertain

- Item 1: the band for the common tangents of conics is applied in the dual chart (scale 1), not as
  a primal length.
- Item 7: `similar` means either orientation (with `_direct` / `_opposite` kinds); the names
  `length_product` and `length_sum` are open. `length_sum` is decided by the exact rung over Q as
  well as numerically ((e² − a² − c²)² = 4a²c² with the order item e² − a² − c² ≥ 0, exactly
  equivalent, ADR-0051 decision 10), never mod p; the maintainer accepted it (2026-11-01).
- Item 10: far from the origin (about (2²³, 2²³), scale 1) common points of two conics hold to about
  10⁻²·scale; an osculating circle at an ellipse's vertex shifted by 10⁻⁸ gives one double point at
  (2.000000004, 0) where the true points are about (1.9998, ±0.0107) (ADR-0043 decisions 6–7's
  band, or not?); a four-point contact's multiplicity is 4 or 2 by the order of the curves
  (internal: it only decides the polish).
- Item 4: an `angle` near 180° draws its arc by the float sign of the cross product, so the arc
  changes side as the convex angle passes 180° (stated in ADR-0048).
- Local Playwright: this container's Chromium (1243) is not the repository's Playwright's (1194);
  five specs fail identically on run-16c here (flows-design:28, flows-review:85, three mobile
  scene:19 baselines) and `drag-frame.spec.ts` is over 8 ms here on run-16c too. CI's deploy job
  is the reference.

### Changed frozen tests

Every modified line cites its ADR in its commit message. Fifty-seven lines in sixteen files; no
frozen line was deleted without its replacement:

| file                                                | lines                                     | change                                                                                                                                                                                            | ADR, commit                   |
| --------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `packages/editor/test/geomdraw-tools.test.ts`       | 75, 79, 86, 94, 125, 152–153, 169, 181    | the generic name of a line, segment, ray or circle built from named points → its descriptive name                                                                                                 | ADR-0050, e98f279             |
| `packages/editor/test/machine.test.ts`              | 228, 231–234                              | the tangents from P are `t_P`, `t_P_2` (were `l_1`, `l_2`)                                                                                                                                        | ADR-0050, e98f279             |
| `packages/editor/test/machine.test.ts`              | 283                                       | `claimToolKinds()` contains `length` (every kind is in the claim tool)                                                                                                                            | ADR-0051, 9261f13             |
| `packages/editor/test/tangent-coincidence.test.ts`  | 36, 38, 44, 46                            | tangent names                                                                                                                                                                                     | ADR-0050, e98f279             |
| `packages/editor/test/choice-tangent-other.test.ts` | 16                                        | finds the tangents by the initial `t` instead of `l`                                                                                                                                              | ADR-0050, e98f279             |
| `packages/editor/test/hidden-side-reuse.test.ts`    | 18–19                                     | a polygon side made by a click is `s_AB`                                                                                                                                                          | ADR-0050, e98f279             |
| `packages/editor/test/polygon-sides.test.ts`        | 15, 17–18, 27, 32–33, 39, 45–46, 55–57    | side names `s_AB`, and the references to them (`perp(C, s_AB)`)                                                                                                                                   | ADR-0050, e98f279             |
| `packages/editor/test/glider-sides.test.ts`         | 17–19, 28–29                              | side names                                                                                                                                                                                        | ADR-0050, e98f279             |
| `packages/editor/test/same-construction.test.ts`    | 108–109                                   | a line's name                                                                                                                                                                                     | ADR-0050, e98f279             |
| `packages/editor/test/geomdraw-tools-more.test.ts`  | 135                                       | a circle's name                                                                                                                                                                                   | ADR-0050, e98f279             |
| `apps/web/e2e/flows-build.spec.ts`                  | 28, 34, 36, 39                            | `c_ABC`; the command-bar half types `c_ABC = circle(A, B, C)` so the two texts are still compared for identity                                                                                    | ADR-0050, e98f279             |
| `apps/web/e2e/flows-geomdraw.spec.ts`               | 53                                        | a line's name                                                                                                                                                                                     | ADR-0050, e98f279             |
| `packages/kernel/test/selector-check.test.ts`       | 162                                       | the generated list of tools that choose among candidates includes `tangent`                                                                                                                       | ADR-0045, 2ab0776             |
| `packages/kernel/test/helpers/conic-samples.ts`     | 14                                        | the construction-key samples add `exsimilicenter` and `insimilicenter` (one line became an object over several lines)                                                                             | ADR-0045, 2ab0776             |
| `scripts/mutation-shards.test.ts`                   | 105 (one statement, re-wrapped), 110, 114 | files a shard names may lie in packages/claims/src; "num and claims run their whole config" → "num runs its whole config; claims and discovery by file groups" (the claims entries from `SHARDS`) | ADR-0057, d08200e             |
| `scripts/mutation-discovery.test.ts`                | 25, 32                                    | the id list gains discovery-f … -m, the parents' list grows to fourteen, the title says fourteen shards                                                                                           | ADR-0057, d08200e and bbd6b41 |
| `scripts/mutation-gate.test.ts`                     | 99                                        | a low package writes every shard of it (with claims split, a low `claims` shard beside passing ones no longer makes the package low); the assertion is unchanged                                  | ADR-0057, d08200e             |

No assertion is weakened: each changed line asserts the new name or the new kind exactly. Lines
only added (no ADR needed): kernel `degenerate.test.ts`, `registry.test.ts`, `radical.test.ts`,
`tools.property.test.ts`; discovery `guarantees-hold.test.ts`, `find.test.ts`; claims
`kinds.test.ts`; editor `exports.test.ts`, `helpers/fuzz-commands.ts`,
`fixtures/run-16a-baseline.json`, `fixtures/run-16b-baseline.json` (the measurements fixture's
summary); lang `exports.test.ts`, `helpers/gen-doc.ts`; scene `exports.test.ts`.

### Acceptance command output

Local `pnpm verify` on 98dd441 (exit 0):

```text
All matched files use Prettier code style!
✔ no dependency violations found (939 modules, 5539 dependencies cruised)
ok   tolerance: 1303 files scanned, 0 violation(s)
ok   file-length: 1303 files scanned, 0 violation(s)
ok   test-count: 4734 tests, floor 4720, 0 violation(s)
ok   disabled-tests: 1303 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16c, 0 violation(s)
ok   forbidden-words: 1303 files scanned, 0 violation(s)
 Test Files  514 passed (514)
      Tests  4734 passed (4734)
All files          |   96.51 |    90.41 |   99.44 |   98.36 |
```

docs/test-count.txt: 4213 → 4734.

Nightly mutation gate on 98dd441, the cold run (41434694361, every shard from scratch):

```text
num mutation score: 92.58% (774 detected, 62 undetected; target 80%, gated from v1.1)
kernel mutation gate: 92.76% (4252 detected, 332 undetected; threshold 75%): pass
claims mutation gate: 85.14% (2509 detected, 438 undetected; threshold 75%): pass
discovery mutation gate: 85.16% (3283 detected, 572 undetected; threshold 75%): pass
```

(num's gate line is num's whole-package score above, threshold 80 %: pass; the gate job succeeded.)

Shards (score %, minutes): kernel-a 96.25 (104), b 87.48 (67), c 99.18 (90), d 95.19 (28),
e 95.00 (60), f 90.77 (69), g 99.37 (82), h 98.02 (58), i 94.34 (39), j 84.13 (66), k 86.88 (50);
claims-a 88.44 (65), b 88.70 (23), c 76.26 (15), claims 83.29 (52); discovery-a 96.18 (28),
b 93.46 (48), c 77.93 (61), d 93.94 (73), e 80.49 (8), f 89.61 (45), g 80.49 (65), h 81.47 (51),
i 88.60 (52), j 89.29 (15), k 98.91 (16), l 88.00 (14), m 98.51 (38), discovery 77.17 (72); num
(4). Before (main's nightly on 9ade9a3, run 40897490665): kernel 89.49 %, kernel-j 75.92 %,
kernel-b 78.63 %.

Local Playwright: this container's Chromium (1243) is not the repository's Playwright's (1194). The
items' new specs pass (style-card-rename, label-drag, flows-typing, flows-measurements,
flows-claimtool); five frozen screenshot/pixel specs fail here identically on run-16c
(flows-design:28, flows-review:85, three mobile scene:19 baselines); CI's deploy job runs them all
green.

### Requests

- None open. Decided by the maintainer (2026-11-01, 2026-11-02): `length_sum` exact over Q (kept);
  concentric centres of similitude (fixed); the 15 s hang guard with a 2.5 s slow-test report;
  cheaper mutation timeouts (ADR-0058); the 150-minute cold-shard limit (ADR-0059).

## Run 16c: conic ∩ conic, foci, the scoped audit of Run 16: ACCEPTED (2026-10-29)

Decisions: [ADR-0043](adr/0043-conic-intersections-and-foci.md) (conic ∩ conic and conic ∩
circle, other(P, Q, R), the choice among four candidates, foci) and
[ADR-0044](adr/0044-run-16c-audit-changes.md) (the audit's decisions: refusal words, the slice
test's measure, the conic type at the figure's scale, the tangent labels, every changed frozen
line). SPEC §1, §3.1, §6.2 and §7 are updated in the commits of those ADRs. Base: main = 8bcca80
(PR #27, tag run-16b), ACCEPTED; `git fetch --tags && pnpm install && pnpm verify` was green on
it before any Run 16c change, and main's nightly on it (40828486953, 40853994653) passed.
Branch: ccr-48d72f20-14hnl9. PR: https://github.com/youseng/geomira/pull/28. Audit report:
[docs/audit/2026-10-29.md](audit/2026-10-29.md).

Accepted on the criteria and CI (CLAUDE.md: the maintainer's review is the merge). On 769dbfc,
the last code commit (the pencil tests, after the nightly), CI is green:

- CI: https://github.com/youseng/geomira/actions/runs/40892505139 (push) and
  https://github.com/youseng/geomira/actions/runs/40892515504 (pull_request).
- tex: https://github.com/youseng/geomira/actions/runs/40892505435 (push) and
  https://github.com/youseng/geomira/actions/runs/40892515333 (pull_request).
- deploy (build and e2e, the single file in three engines):
  https://github.com/youseng/geomira/actions/runs/40892505064.

On 758b5c4 (everything but the pencil tests) CI was green too (ci 40877343146 and 40877349950,
tex 40877342954 and 40877349957, deploy 40877342942), and the nightly dispatched on it, with
mutation testing, passed its gate:
https://github.com/youseng/geomira/actions/runs/40878931952 (scores under Acceptance command
output). A push to the branch cancels a running nightly, so 769dbfc was pushed after it.

### Done (each item → the test file that proves it)

1. **Conic ∩ conic and conic ∩ circle** (a circle stays a circle): `intersect` gains (conic,
   conic), (conic, round) and (round, conic), one compute and `candidates` for the GUI.
   - Up to four candidates from the pencil of the two curves, in floats (ADR-0043 decisions
     3–9):
     - a frame at points of the curves;
     - coincidence on the Frobenius sine, with the band;
     - the binary cubic's most isolated real root, and a triple contact at the cube root of EPS;
     - the degenerate member split into lines, each line meeting a curve by ADR-0042's
       line ∩ conic;
     - candidates merged within the band, a point near infinity ambiguous, Newton polish.
   - Inexact over Q and mod p: the quartic's roots are not rational in general.
   - Degenerate cases by name: coincident curves, tangency, osculation, four-fold contact,
     common points at infinity, no common point. → `kernel/test/degenerate.test.ts`
     (`helpers/degenerate-conic-conic.ts`), `kernel/test/conic-conic-far-centre.test.ts`.
   - Properties → `kernel/test/tools.property.test.ts` (`helpers/conic-conic-properties.ts`):
     - other(A, B, C) of two conics through A, B, C, D is D in either order, on both;
     - near(B) and far_from(B) pick common points;
     - the midpoint of the foci is the centre, and other(other(F)) = F;
     - the foci of a circle are its centre.
   - L3 (floats agree with the exact other(P, Q, R) and foci; L3's own ambiguity watch) →
     `kernel/test/laws/l3-conic-conic.test.ts`.
2. **Selectors on four candidates** (SPEC §7 extended, ADR-0043 decisions 10–13).
   - `other(P, Q, R)`: the fourth point, rational and exact over Q and mod p; the three given
     points are checked on both curves and distinct.
   - Side and arc filters with points of the construction, and `near(P)`.
   - No along/orient: nothing orientation-dependent is needed, since reflection-equivariant
     filters decide (L16).
   - Every written selector is verified by the kernel (parse-level checks:
     `kernel/selector-check.ts`).
   - → `kernel/test/degenerate.test.ts`, `kernel/test/theorems-conic-conic.test.ts`,
     `kernel/test/selector-check.test.ts`, `scripts/exactness/table.test.ts` (5 exact examples
     of 7).
3. **The text**: `other(P, Q, R)` parses as the selector, and a trailing `other(point, …)` call
   is lifted into it (ADR-0009's grammar gains one line). → `lang/test/other-three.test.ts`.
4. **The GUI choice for four candidates** (choice.ts tiers, `editor/src/choice-many.ts`).
   - Tier 1 is other(P, Q, R) with the three points in candidate order. Otherwise one filter or
     two, then near(P).
   - Firm at 5 deviations of the LOCAL noise. A choice firm only to 2 is written with a note.
   - The intersection tool builds every candidate it can single out.
   - → `editor/test/choice-four.test.ts`.
5. **Continuity (L11)**: candidates move continuously along drags until a merge (tangency);
   within the band of the merge the result is Undefined or ambiguous (ADR-0006, ADR-0027 item
   3); osculation, near and far_from across sweeps → `kernel/test/laws/l11-conic-conic.test.ts`.
6. **foci(k)** (ADR-0043 decisions 15–16).
   - A circle's centre; a parabola's focus, exact over Q and mod p.
   - An ellipse's or hyperbola's two foci from the dual conic, with selectors. Inexact where a
     square root is needed.
   - Degenerate cases by name.
   - → `kernel/test/degenerate.test.ts` (`helpers/degenerate-foci.ts`),
     `kernel/test/laws/l3-conic-conic.test.ts`, `kernel/test/theorems-conic-conic.test.ts`,
     `kernel/test/conic-type-scale.test.ts`.
7. **Theorem tests, classical results only**, each in the fields where it is decided →
   `kernel/test/theorems-conic-conic.test.ts`:
   - two conics through four common points, the fourth from the other three;
   - the diagonal triangle of the four common points is self-polar for both conics;
   - a circle meets a conic in four points whose opposite chords are equally inclined to its
     axes;
   - the reflective property: the tangent at a point bisects the lines to the foci;
   - the focal sum (ellipse) or difference (hyperbola) is the same at every point;
   - focus and directrix: the polar of a focus is the directrix, and |PF| = e·dist(P, directrix);
   - the parabola: the image of (0, 1/4) is the focus of the image of y = x².
8. **The scoped audit of Run 16**: [docs/audit/2026-10-29.md](audit/2026-10-29.md).
   - Fourteen findings, each with a test that failed before its fix in the same commit: five
     high, five medium, four low or flaky (the report's table names each test file).
   - The hunt list covered item by item, and what is still open.
9. **The 16b queue.**
   - conic_to_circle in floats → `kernel/test/conic-to-circle-eccentric.test.ts`.
   - The refusal words, under ADR-0044 → `editor/test/curve-words.test.ts`,
     `lang/test/on-words.test.ts`, `kernel/test/glider-words.test.ts`.
   - The flaky slice test, under ADR-0044 → `apps/web/test/host-discovery.test.ts`.
   - The claims test near 5 s, from a faster `tryToNumber` → `num/test/pow2-exact.test.ts`.
   - Mutation, with tests against the survivors:
     - kernel-b → `kernel/test/proj-images-behaviour.test.ts`,
       `kernel/test/conic-pairs-behaviour.test.ts`;
     - the discovery catch-all → `discovery/test/harmonic-rules.test.ts`;
     - the new files in shards (kernel-j: the pencil; kernel-f: the type and the images around a
       point) → `scripts/mutation-shards*.test.ts`.
10. The single file without Web Workers with conics and a projective image →
    `apps/web/e2e/file-url.spec.ts` (last test).

### Not done

- Discovery's branch fixes keep two-candidate sites only (ADR-0043): a conic ∩ conic call is not
  a branch-fix site.
- No GUI tool for foci (no free key; the text and the panel's command line give it).
- Discovery starves on a 150-object figure with conics: "What is special?" finds nothing in its
  20 s budget. It is a scheduling shape of ADR-0035's budgets, not a wrong result (audit §3;
  Requests).
- The maintainer's aim of a kernel score back above 93 %: the kernel is at 88.56 % (it was 89.98 %
  on main). The two shards under the per-shard target are above it now (kernel-b 77.97 %, the
  discovery catch-all 78.45 %), but conic-pencil.ts, new in the mutation scope, put kernel-j at
  68.12 %. 769dbfc's tests kill its Newton and accuracy survivors, checked by hand-made mutants;
  the next nightly measures them. Many of the other survivors are fallbacks that no input I
  could construct exercises: the merge of two near points, the near-infinity branch of `finish`
  (the line meet decides first), and equality boundaries of float thresholds.

### Known bugs

- Discovery's starvation with conics (above). Reproduction:
  - the figure of `apps/web/e2e/fallback-discovery.spec.ts`;
  - plus `D = (6, 6)`, `E = (-2, 4)`, `F = (2, -3)`, `kk = conic(A, B, C, D, E)` and
    `mm = conic(A, B, C, D, F)`;
  - plus `X = intersect(kk, mm, other(A, B, C))`.

  "What is special?" ends at its time budget in the conconic scan with 0 facts. The same figure
  without conics gives 8.

- The pole of a line within the band of a conic's centre is a far finite point, not ambiguous:
  the test is EPS without a band, as for circles (ADR-0042 decision 9). On an ill-conditioned
  projective image the pole of an axis can be a point near 10¹⁵. Reproduction: audit §3.

### Uncertain

- Judgement calls, tested on fixtures and laws, not derived:
  - the triple-contact threshold (the cube root of EPS, ADR-0043 decision 6);
  - the pencil's 96 samples of the binary cubic;
  - the frame's reference points;
  - FALLBACK_SIGMAS = 2 for a choice written with a note;
  - the parabola decision at the figure's scale (ADR-0044 decision 4; a semi-axis beyond
    scale/EPS reads as a parabola in floats).
- The theorem tests are classical results stated in ADR-0043, with no contest attribution. None
  of them is uncertain to me.

### Changed frozen tests

Every change cites ADR-0044, with its reasons there (Context 1–5, Decision 1–5). Sixteen lines in
nine files:

| file                                                | change                                                                                   | commit  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------- |
| `packages/editor/test/new-tools-review.test.ts:41`  | 1 line: "first curve: pick a line, circle or conic"                                      | 5582bb8 |
| `packages/editor/test/machine.test.ts:66`           | 1 line: "click a line, a circle or a conic"                                              | 5582bb8 |
| `packages/lang/test/errors.test.ts:71`              | 1 line: "on(…) takes a line, a circle or a conic"                                        | 5582bb8 |
| `packages/kernel/test/glider.test.ts:260, 263`      | 2 lines: "a glider needs a line, a circle or a conic, not point"                         | 5582bb8 |
| `packages/kernel/test/selector-check.test.ts:162`   | 1 line: the hint lists foci among the tools with candidates                              | 910fddc |
| `scripts/exactness/table.test.ts:49, 50`            | 2 lines: intersect has 5 exact examples of 7 (was 4 of 5)                                | 910fddc |
| `apps/web/test/host-discovery.test.ts:48`           | 1 line: a task counts min(wall time, thread CPU time)                                    | aaac657 |
| `packages/kernel/test/helpers/degenerate-conics.ts` | 5 lines: NEAR_PAR's ε 10⁻⁸ → 10⁻⁹ (it stays inside the parabola band under the new rule) | f9bdb1c |
| `tests/fixtures/export/conics.geo`                  | 2 lines: t_1 and t_2 swap orient(+)/orient(−), so the figure is unchanged                | f8f34da |

Lines added only (no ADR needed): kernel `registry.test.ts`, `conic-dispatch.test.ts`,
`exports.test.ts`, `degenerate.test.ts`, `tools.property.test.ts`; discovery
`guarantees-hold.test.ts`; web `e2e/file-url.spec.ts`.

### Acceptance command output

Local `pnpm verify` on 758b5c4 (769dbfc adds the five pencil tests; CI ran them, above):

```text
✔ no dependency violations found (870 modules, 5037 dependencies cruised)
ok   tolerance: 1196 files scanned, 0 violation(s)
ok   file-length: 1196 files scanned, 0 violation(s)
ok   test-count: 4208 tests, floor 4208, 0 violation(s)
ok   disabled-tests: 1196 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16b, 0 violation(s)
ok   forbidden-words: 1196 files scanned, 0 violation(s)
 Test Files  464 passed (464)
      Tests  4208 passed (4208)
All files          |   96.21 |    89.91 |   99.22 |   98.12 |
```

The run before the choice-four fix failed only that test's 5 s timeout under coverage
(4207/4208): it followed 60 copies per candidate; it now follows them once (e416952).

Nightly mutation gate on 758b5c4 (run 40878931952):

```text
num mutation gate: 93.36% (731 detected, 52 undetected; threshold 80%): pass
kernel mutation gate: 88.56% (3732 detected, 482 undetected; threshold 75%): pass
claims mutation gate: 84.70% (2392 detected, 432 undetected; threshold 75%): pass
discovery mutation gate: 83.70% (3097 detected, 603 undetected; threshold 75%): pass
kernel-b mutation score: 77.97% (354 detected, 100 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.68% (316 detected, 1 undetected; target 75%, gated from v1.1)
kernel-h mutation score: 87.42% (667 detected, 96 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 68.12% (297 detected, 139 undetected; 4 mutants outside the shard not counted; target 75%, gated from v1.1)
discovery mutation score: 78.45% (608 detected, 167 undetected; 992 mutants outside the shard not counted; target 75%, gated from v1.1)
```

Every other shard is at or above 75 % (kernel-a 84.69, c 95.11, d 94.46, e 98.99, g 99.37,
i 97.28, k 91.18; claims 84.70; discovery-a 92.12, b 90.72, c 77.72, d 86.77, e 88.66). Minutes
per shard: discovery (catch-all) 85, discovery-d 55, kernel-h 47, kernel-f 42, kernel-a 39; every
other under 30. All are under the 100-minute limit.

### Requests

- Discovery's budgets with conics (Known bugs): test the first candidates of every kind before
  the long scans, or give conconic a smaller per-kind budget. This is a decision on ADR-0035's
  scheduling, for the maintainer.
- The slice test uses `process.threadCpuUsage` (Node ≥ 22.19) while package.json's engines field
  says ≥ 22.12. Raise the engines field, or accept that the test needs a recent Node 22 (CI runs
  the latest).

## Run 16b: conics: ACCEPTED (2026-10-28)

Decisions: [ADR-0042](adr/0042-conics.md) (and [ADR-0041](adr/0041-add-only-guard-nearest-run-tag.md):
the add-only guard compares with the previous run's tag, not the highest run number). SPEC §1,
§3, §4, §10.1 and §18 E8 are updated to match. Base: main = 335803e (tag run-16a), ACCEPTED, and
`pnpm verify` was green on it before any Run 16b change. Branch: claude/charming-knuth-k8eclp.
PR: https://github.com/youseng/geomira/pull/27.

Accepted on the criteria and CI (CLAUDE.md: the maintainer's review is the merge). On c83fb2a,
the PR's head, which includes the scan step fix 00482eb, everything is green:

- CI: https://github.com/youseng/geomira/actions/runs/40743015997 (push) and
  https://github.com/youseng/geomira/actions/runs/40743025075 (pull_request).
- tex: https://github.com/youseng/geomira/actions/runs/40743017030 (push) and
  https://github.com/youseng/geomira/actions/runs/40743025034 (pull_request).
- deploy (build and e2e): https://github.com/youseng/geomira/actions/runs/40743016164.
- Nightly: https://github.com/youseng/geomira/actions/runs/40743028098, mutation gate passed.

Before the fix, the slice test (`apps/web/test/host-discovery.test.ts`) failed in CI on 8db5f13
(https://github.com/youseng/geomira/actions/runs/40717841539, first attempt; the re-run passed)
and again on 7fa114a (https://github.com/youseng/geomira/actions/runs/40736845921). So it was
treated as a real failure and fixed (Known bugs). The commit after c83fb2a changes only this
file.

### Done (each item → the test file that proves it)

1. The Conic value (ADR-0042 decisions 1–5): `{ kind: 'conic', a, b, c, d, e, f, anchor? }` in
   the normal form det M = a² + 2b² + c²; only non-degenerate real conics (degeneracy decided
   on the semi-latus rectum as a length, with the band); the type derived; a circle is never a
   conic and every example and fixture draws and reports as on the base; capability `conic`
   with E2 dispatch.
   - `kernel/test/value.test.ts`, `kernel/test/degenerate.test.ts` (with
     `helpers/degenerate-conics.ts`), `editor/test/figure-baseline-16b.test.ts`,
     `kernel/test/conic-dispatch.test.ts` (a conic in every argument position of every tool's
     examples that takes none: Undefined "… is a conic: <tool> does not take one", all fields).
2. Tools, each with one compute, degenerate cases by name, a property, L3, a theorem, export
   `numeric`, generated docs, symmetry (ADR-0029) and guarantees (ADR-0035):
   - `conic(A, B, C, D, E)`: coincident or three collinear points → Undefined, four collinear →
     Undefined; exact over Q; B…E in any order give equal coefficients ('value'), all five
     ('figure', the anchor is the first point).
   - `conic_center`, `tangent(P, k)`, `tangent_point` / `tangent_from(P, k, …)` (both tangents
     from an external point), `polar(P, k)`, `pole(l, k)`, `intersect(l, k, …)` with along(±),
     other(P) by Vieta, near(P); continuous until a tangency (L11), `other(l, k, P)`.
   - `on(k, u, v)` gliders: the pencil through the known point; a hyperbola's two points at
     infinity and a parabola's one are where the glider is Undefined (ADR-0042 decision 12);
     drag and Randomize.
   - `kernel/test/degenerate.test.ts`, `kernel/test/tools.property.test.ts`
     (`helpers/conic-properties.ts`), `kernel/test/laws/l3-oracle.test.ts`
     (`helpers/l3-plans-conics.ts`), `kernel/test/laws/l11-conic.test.ts`,
     `kernel/test/construction-key.test.ts`, `discovery/test/guarantees-hold.test.ts`,
     `editor/test/conic-glider.test.ts`, docs/tools.md.
3. Maps: a projective map sends circles and conics to conics (never a circle: decided by the
   map's type, not numerically); similarities send conics to conics; a Möbius map with a pole
   sends a conic that is not a circle to Undefined; an arc under a projective map → Undefined.
   `helpers/degenerate-projective.ts`, `helpers/similarity-gen.ts`, `kernel/test/radical.test.ts`.
4. `conic_to_circle(k)` (k to its osculating circle at its known point; the identity on a circle)
   and `circle_to_centre(c, P)` (the Klein model's translation along OP; P on or outside c →
   Undefined; radical), as derived layers' maps, no separate mode:
   `kernel/test/theorems-conics.test.ts`, `kernel/test/conic-to-circle-conditioning.test.ts`,
   `discovery/test/conic-facts.test.ts`.
5. Claims: on(P, k) and tangent(l, k) with a conic; `conconic(A, …, F, …)` (one determinant
   condition per point after the fifth; NDG distinct, no three collinear); polynomial kinds with
   L12 and L17 tests; "What is special?" finds conconic through the registry and a conic layer
   does not flood it: `claims/test/kinds-conics.test.ts`, `claims/test/laws/l12-conics.test.ts`,
   `claims/test/laws/l17-conics.test.ts`, `claims/test/claim-key-symmetric.test.ts`,
   `discovery/test/conic-facts.test.ts`.
6. Drawing and exports: canvas (one polyline per branch, chords within 1/4 px, clipped), hit
   testing and snapping, labels; SVG/PNG/TikZ/Asymptote draw the visible part, hyperbola branches
   separately, numeric paths; the style card treats a conic as a curve; the fixture
   `tests/fixtures/export/conics.geo` is compiled by tex.yml: `scene/test/conic-display.test.ts`,
   `export/test/conic-export.test.ts` (golden snapshots), `web/test/style-card-conic.test.ts`;
   the toolbar's "Conic (5 points)" (key ;) and the Tangent tool on a conic:
   `editor/test/conic-tools.test.ts`.
7. Theorem tests (FloatField and exactly over Q, 200 figures each): Pascal on a conic and on a
   circle, Brianchon, La Hire (pole–polar reciprocity), the conic through A, B, C, H is a
   rectangular hyperbola centred on the nine-point circle, images under conic_to_circle and
   circle_to_centre keep incidence and the cross ratio: `kernel/test/theorems-conics.test.ts`.
8. Run 16a's queue: the GUI intersection of two parallel lines builds their point at infinity
   with the notice "point at infinity, direction of l" and selects it
   (`editor/test/intersection-lines.test.ts`); pole(l, c) with l through the centre is the ideal
   point (`kernel/test/pole-at-infinity.test.ts`).

Bugs found and fixed during the run (each with its reproducing test in the same commit): the
asymptotic-direction test of line ∩ conic was not scale-free (`helpers/degenerate-conics.ts`,
"every decision is scale-free"); conic_to_circle's first frame was nearly singular in floats
(`conic-to-circle-conditioning.test.ts`); a huge conic at a zoom beyond its precision could be
left out silently instead of listed as not drawable (`scene/test/conic-display.test.ts`);
claimKey listed 720 arrangements per six-point candidate (four times slower finder); a
discovery scan step visited 16 candidates, too many for the page's 16 ms slices
(`discovery/test/scan-steps.test.ts`, Known bugs).

### Not done

- Out of this run's scope (Run 16c): conic ∩ conic, foci, the scoped audit, the two mutation
  shards under 75 %.

### Known bugs

- conic_to_circle in floats on a very eccentric conic: the image's coefficients can lose
  accuracy. Reproduction: `theorems-conics.test.ts`, the conic_to_circle theorem in FloatField
  mode, figure 80 of seed 1617 (osculating radius about 4·10⁴; the image's a and c differ by
  1 %). That theorem runs exactly over Q only; L3 compares floats with Q on its own figures.
- The refusal "pick a line or circle" also accepts a conic (the words of a frozen test are
  kept).
- Fixed in this run (00482eb): the slice test (`apps/web/test/host-discovery.test.ts`, "without
  a worker the page finds the Euler line in slices within its budget"). It was listed as a
  known flake, but it failed in CI on 8db5f13 and on 7fa114a and once in a local full
  `pnpm verify`. The cause comes from run-16a, not from conics: under CPU load (4 busy loops on
  4 cores) it failed 9/20 at run-16a and 9/20 at 8db5f13. A discovery scan step visited
  BATCH = 16 candidates, and a cold visit of an angle kind (dangle, angle_eq, angle_sum) takes
  up to about 1.5 ms, so a single step made a 16–25 ms slice. BATCH is now 4, and a kind's part
  batch ends its step (`discovery/test/scan-steps.test.ts`). Under the same load the test now
  fails 1/30, so it can still fail on a heavily loaded machine.

### Uncertain

- The normalisations are choices, not mathematics: the conic's normal form det M = a² + 2b² + c²;
  conic_to_circle's image (the osculating circle at the known point); circle_to_centre (the
  Klein model's translation along OP, so the centre goes to the reflection of P); the glider's
  pencil through the known point with (u : v) as for circles, and its rounding length
  2/|∇Q(A)/2|.
- The degeneracy measure (the semi-latus rectum √(|det M|/(a² + 2b² + c²)^{3/2}) against EPS·scale)
  and the dimensionless asymptotic-direction test are judgement calls tested on fixtures, not
  derived from a conditioning analysis.
- That conconic's pencil form equals the 6×6 determinant up to a constant is checked on random
  rational points (`kinds-conics.test.ts`), not derived symbolically here.

### Changed frozen tests

All listed with reasons in ADR-0042 decision 30; every commit that changes one cites ADR-0042.

| file                                                    | change                                                                |
| ------------------------------------------------------- | --------------------------------------------------------------------- |
| `packages/kernel/test/value.test.ts`                    | 3 lines: the unknown future kind is `locus` (was `conic`)             |
| `packages/scene/test/shapes.test.ts`                    | 2 lines: the same                                                     |
| `packages/kernel/test/cline.test.ts`                    | 1 line: on's signatures gain on(conic, number, number)                |
| `packages/kernel/test/helpers/degenerate-projective.ts` | 4 lines: a circle under a projective map is a conic (was Undefined)   |
| `packages/kernel/test/helpers/degenerate-v11.ts`        | 4 lines: pole(l, c) with l through the centre is the ideal point      |
| `packages/kernel/test/construction-key.test.ts`         | 4 lines (400-line limit): the conic samples come from a helper        |
| `packages/editor/test/intersection-lines.test.ts`       | 4 lines: parallel lines give their point at infinity (was a refusal)  |
| `packages/claims/test/kinds.test.ts`                    | 2 lines inserted in the pinned kind lists (conconic): no line changed |
| `packages/editor/test/fixtures/run-16a-baseline.json`   | the new fixture's summary, inserted lines only                        |

Lines added only: kernel `exports.test.ts`, `registry.test.ts`, `image-kinds.test.ts`,
`radical.test.ts`, `ideal-points.test.ts`, `degenerate.test.ts`, `tools.property.test.ts`,
`helpers/degenerate.ts`, `helpers/similarity-gen.ts`, `helpers/l3-plans.ts`, `helpers/doc.ts`;
discovery `guarantees-hold.test.ts`.

### Acceptance command output

Local `pnpm verify` on 00482eb, the scan step fix (4058 tests at 8db5f13 plus the 2 new ones;
the floor is now 4060):

```text
✔ no dependency violations found (836 modules, 4825 dependencies cruised)
ok   tolerance: 1159 files scanned, 0 violation(s)
ok   file-length: 1159 files scanned, 0 violation(s)
ok   test-count: 4060 tests, floor 4060, 0 violation(s)
ok   disabled-tests: 1159 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-16a, 0 violation(s)
ok   forbidden-words: 1159 files scanned, 0 violation(s)
 Test Files  440 passed (440)
      Tests  4060 passed (4060)
All files          |   96.41 |    90.35 |   99.21 |   98.19 |
```

Before the fix, on 8db5f13, one full local run failed only the slice test (4057/4058) and the
next run was green.

CI on GitHub: the URLs at the top of this section. Nightly mutation gate on c83fb2a:

```text
num mutation gate: 93.47% (730 detected, 51 undetected; threshold 80%): pass
kernel mutation gate: 89.98% (3071 detected, 342 undetected; threshold 75%): pass
claims mutation gate: 84.99% (2395 detected, 423 undetected; threshold 75%): pass
discovery mutation gate: 81.86% (3029 detected, 671 undetected; threshold 75%): pass
kernel-b mutation score: 66.19% (278 detected, 142 undetected; target 75%, gated from v1.1)
discovery mutation score: 73.03% (566 detected, 209 undetected; 529 mutants outside the shard not counted; target 75%, gated from v1.1)
```

Every other shard is at or above 75 %. The two shards above are the ones under the per-shard
target that the maintainer moved to Run 16c (Not done).

### Requests

- None.

## Run 16a: ideal points, projective maps, cross ratios: ACCEPTED (2026-10-28)

Decisions: [ADR-0040](adr/0040-ideal-points-and-projective-maps.md). SPEC §1, §4, §6.2, §10.1 and
§18 (E2, E3, E8) are updated to match. PR: https://github.com/youseng/geomira/pull/26 (branch
claude/run-16a-ideal-point-epfqc8) against main. Base: main = a9753c0. The add-only guard compares
with `run-17b`. The maintainer chose, when asked during the run: "collinear" takes points at
infinity, "concurrent" stays affine, and the finder never uses points at infinity as candidates.
No conic work: circles under projective maps are Undefined ("… a conic, which is not an object
until Run 16b").

Accepted on the criteria and CI (CLAUDE.md: the maintainer's review is the merge): CI on d1a6105,
the PR's head, is green (below), as are CI and the nightly mutation run on cebd9bb, the last code
commit. The maintainer's decisions on the open questions, after review:

1. send_to_infinity keeps the chart of ADR-0040 decision 12.
2. "On the circle" for concyclic cross ratios is a condition of the claim, not an NDG item.
3. Building the ideal point from the GUI intersection tool (with an info notice and the object
   selected) and `pole(l, c)` at infinity go to Run 16b (Not done).
4. The two shards under the 75 % per-shard target go to Run 16b's scoped audit.

### Done (each item → the test file that proves it)

1. IdealPoint (SPEC §18 E8, ADR-0040 decisions 1–6):
   - The meet of two parallel full lines is the ideal point (the first line's direction and flag).
     Parallel segments and rays stay Undefined; coincident lines stay Undefined.
   - E2: every overload of every tool, with an ideal point in each point position, is either
     declared or Undefined with a reason naming infinity (kind safety).
   - Declared in: `line(P, X∞)` (the parallel through P), `line(X∞, Y∞)` (Undefined: the line at
     infinity), `apply` (similarity, projective; a Möbius map with a pole gives Undefined),
     `harmonic_conjugate`, `projective`, and the `collinear` claim.
   - Not drawn: the Objects panel and the scene show "at infinity, direction θ°", every export
     lists a warning, and it is not draggable.
   - Tests: `packages/kernel/test/ideal-points.test.ts`, `kernel/test/degenerate.test.ts` (with
     `helpers/degenerate-projective.ts`), `claims/test/kinds-projective.test.ts` (collinear with
     ideal points), `editor/test/projective-layer.test.ts` (panel), `export/test/ideal-points.test.ts`
     (scene and all six export formats).
2. TransformData 'projective' (3×3) and 'composite' (Möbius and projective factors):
   - compose, inverse and apply on every kind, with one compute per tool. Exact over Q and mod p
     (L3), and compose/inverse/apply laws (L13).
   - A point on the line sent to infinity becomes an ideal point. A segment crossing it becomes
     two rays (`outside`), and ranges are mapped as projective arcs.
   - Circles → Undefined ("… a conic …: Run 16b"). Polygons crossing → Undefined, segment marks →
     Undefined, angle marks are mapped (no longer right angles).
   - Tests: `kernel/test/laws/l3-projective.test.ts`, `kernel/test/laws/l13-projective.test.ts`,
     `helpers/degenerate-projective.ts` (the apply cases), and `helpers/projective-properties.ts`
     (spread into `tools.property.test.ts`).
3. Constructors:
   - `projective(A, B, C, D, A′, B′, C′, D′)`: no three collinear, else Undefined with the reason.
   - `send_to_infinity(l)`: the chart (t, s) ↦ (t/s, 1/s) in the frame of l, an involution.
     ADR-0040 decision 12 states why this chart and why drags are continuous.
   - Full checklist (registry, degenerate cases, properties, theorem tests, `numeric` export,
     generated docs): `kernel/test/registry.test.ts`, `degenerate-projective.ts`,
     `projective-properties.ts`, `theorems-projective.test.ts`, docs/tools.md.
4. The derived layer `@layer inf = image(send_to_infinity(l), main)`:
   - Views and drag-through through f⁻¹ = f.
   - A cursor whose preimage is at infinity is refused ("the preimage under f is a point at
     infinity"). Images of points of l are ideal points; images of ideal points are points of l.
   - Tests: `editor/test/projective-layer.test.ts`, `kernel/test/ideal-points.test.ts`.
5. Claims `cross_ratio(A, B, C, D) = k` and `harmonic(A, B; C, D)` (four collinear or concyclic
   points: the complex cross ratio), and `cross_ratio_lines` and `harmonic_lines` (four
   concurrent lines):
   - Field-generic, on the polynomial whitelist (L12, L17).
   - Notation: `harmonic(A, B; C, D)` and `cross_ratio(A, B, C, D) = k`; four line arguments
     build the line kinds.
   - Invariance under projective maps is a corpus entry ("a projective map keeps the cross
     ratio") and a theorem test.
   - Tests: `claims/test/kinds-projective.test.ts`, `claims/test/helpers/corpus-true-projective.ts`
     (true, false and degenerate entries, run by the L12 and L17 laws),
     `lang/test/cross-ratio-notation.test.ts`.
6. Tool `harmonic_conjugate(A, B, C)`, with a line form `harmonic_conjugate(a, b, c)`:
   - C the midpoint → the ideal point of AB. C at infinity in AB's direction → the midpoint.
     C = A or C = B → Undefined.
   - Symmetric in A ↔ B (ADR-0029, 'value'). Guarantees: harmonic and collinear.
   - Full checklist: `degenerate-projective.ts` (HARMONIC_CASES), `projective-properties.ts`,
     `kernel/test/construction-key.test.ts`, `discovery/test/guarantees-hold.test.ts`,
     `theorems-projective.test.ts`.
7. Theorem tests, in `kernel/test/theorems-projective.test.ts` (FloatField, and exactly over Q;
   200 figures each):
   - cross-ratio invariance under `projective` and under `send_to_infinity`;
   - Desargues with AB ∥ A′B′ (the axis is parallel to AB);
   - Pappus with two pairs of cross-joins parallel (the third pair is parallel too);
   - the complete quadrilateral's harmonic division (also equal to `harmonic_conjugate`);
   - Brokard (the polar of P is EF, and the centre is the orthocenter of PEF);
   - the cyclic quadrilateral with the tangents at A and C meeting on BD is harmonic, and the
     tangents at B and D then meet on AC;
   - projecting a harmonic quadruple of a circle from a point of it onto a line keeps it harmonic.
     Desargues and Pappus in general position were already in the corpus.
8. Discovery:
   - The new kinds join "What is special?" through the claim-kind registry (symmetries, finder
     hints; cross_ratio with a free k is not searched).
   - Projective maps keep incidence and cross ratios (transport), and send_to_infinity records
     the image of the line at infinity as map data.
   - New knowledge rules: image lines, the inversion harmonic rule, and sections of a pencil.
   - Results:
     - A projective layer reports nothing.
     - The complete quadrilateral reports (A, C; P, X) = −1 alone; its pencil from F is listed
       under it.
     - The harmonic quadrilateral on a circle reports (A, C; B, D) = −1.
     - Each rule has a false neighbour.
   - Tests: `discovery/test/projective-facts.test.ts`, and `trivial-facts.test.ts` (the inversion
     rule).
9. Every existing example and fixture evaluates identically: all 20 figures (examples/,
   tests/fixtures/export, the language's migration fixtures) were summarised on a9753c0 (values,
   drawn and unavailable objects, claim badges, local verdicts). `editor/test/figure-baseline.test.ts`
   compares them with the summaries now: no difference.

Visible differences elsewhere (none in any example or fixture):

- `intersect` of two parallel lines shows "at infinity, direction θ°" instead of "undefined:
  parallel lines".
- Its dependents say "X is a point at infinity: <tool> does not take one" instead of "X is
  undefined".
- `collinear(…)` on such a point is true or false instead of undefined.
- Exports list "X is a point at infinity (direction θ°): not drawn" instead of "X is undefined in
  this figure (parallel lines): not drawn".
- docs/tools.md has the new tools and the "takes the line at infinity onto l" map datum, and
  docs/language.md has the new claims.

### Not done

Moved to Run 16b by the maintainer's decision:

- → 16b: the GUI intersection tool builds the ideal point of two parallel lines, with an info
  notice and the object selected. It still refuses them: it builds only points it can show. The
  text, and any tool taking a line, builds the ideal point.
- → 16b: `pole(l, c)` with l through the centre gives the ideal point. It stays Undefined ("l passes through the center: its
  pole is at infinity").
- → 16b's scoped audit: two shards are under the 75 % per-shard target. The gate is per package,
  and all four packages pass.
  - kernel-b at 68.39 %: proj-lines.ts and proj-apply.ts, the range and polygon cases of
    projective apply.
  - The discovery catch-all at 73.03 %: the three new rule files.
  - The kernel package went from 97.95 % to 93.03 %.

### Known bugs

- None known. Found and fixed during the run, each with a test:
  - `harmonic_conjugate` called with argument lists its signatures reject answered with a
    degeneracy reason instead of "received arguments it does not accept"
    (`kernel/test/tools-circles.direct.test.ts`).
  - A find job in `projective-facts.test.ts` exceeded CI's 5 s default timeout; it now has
    ADR-0039's 120 s.

### Uncertain

Resolved by the maintainer (see the decisions above):

- send_to_infinity's chart and orientation (ADR-0040 decision 12) stay as they are. The
  normalisation (origin p, unit |d|, the side of l by rot90(d)) is a choice, not mathematics. A
  projective map sending a line to infinity cannot commute with a mirror symmetry of that line, so
  under a mirrored figure the image is the mirrored image followed by a reflection: congruent
  figures, and claims invariant under isometries keep their truth.
- "NDG: on the circle" (the brief, for concyclic cross ratios) is a condition. An NDG item must be
  non-zero, and "on one circle" is an equation; a claim on four points on neither a line nor a
  circle is false, never silently true.
- The GUI intersection tool: Run 16b (Not done).

Still open, for the record:

- **The ideal-point representative under 'value' symmetry**: `harmonic_conjugate(A, B, M)` and
  `harmonic_conjugate(B, A, M)` give ideal points with directions B − A and A − B. They are the
  same point with opposite representatives, so a line built from them has the opposite direction.
- **A frozen test name kept**: "parallel(C, AB) never meets AB" (tools.property.test.ts) now
  asserts that the meet is the ideal point. Its name is kept, since renaming would be a further
  modification.

### Changed frozen tests

All listed with their reasons in ADR-0040 decision 22, and every commit that changes one cites
ADR-0040.

| file                                                     | change                                                                                             |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `packages/kernel/test/degenerate.test.ts`                | 3 lines: "parallel lines → Undefined" becomes "→ their ideal point"; cases added                   |
| `packages/kernel/test/tools.property.test.ts`            | 2 lines: the meet is the ideal point (not chiral), not Undefined; properties added                 |
| `packages/kernel/test/helpers/degenerate-transforms.ts`  | 1 line: the Undefined fixture point uses coincident lines; narrowing lines added                   |
| `packages/kernel/test/helpers/degenerate-mobius.ts`      | 1 line: narrows `h.t.type === 'mobius'` first                                                      |
| `packages/kernel/test/laws/l13-compose-collapse.test.ts` | 3 lines: the Möbius fields read through a `vs` constant after narrowing                            |
| `packages/kernel/test/derived.test.ts`                   | 1 line: an Undefined meet uses line(B, A) instead of a parallel line                               |
| `packages/kernel/test/image-kinds.test.ts`               | 1 line: the applied kinds gain `ideal_point`                                                       |
| `packages/claims/test/eval-claim.test.ts`                | 1 line: an Undefined object is intersect(l, l), not the meet of parallels                          |
| `packages/claims/test/helpers/corpus-degenerate.ts`      | 1 line: collinear(midpoint(X, A), A, C); the old claim (false projectively) joins the false corpus |
| `packages/claims/test/screen.test.ts`                    | 1 line: collinear(A, B, X∞ of AB) is true (was undefined)                                          |
| `packages/discovery/test/find.test.ts`                   | 1 line: the kinds not searched add cross_ratio and cross_ratio_lines                               |
| `packages/lang/test/triangle-existing.test.ts`           | 1 line: an Undefined vertex uses coincident lines (an ideal vertex has its own test)               |
| `docs/adr/0009-grammar.md` (tested verbatim)             | the claim rule gains the cross-ratio notation and `;`                                              |

Lines added only: claims `exports.test.ts`, `corpus-false.ts`, `corpus-true.ts`, `kinds.test.ts`;
discovery `guarantees-hold.test.ts`; kernel `construction-key.test.ts`, `exports.test.ts`,
`helpers/degenerate.ts`, `helpers/fuzz-circles.ts`, `helpers/similarity-gen.ts`,
`inverse-range.test.ts`, `radical.test.ts`, `registry.test.ts`.

### Acceptance command output

#### Local (`pnpm verify` on the commit before the STATUS update; typecheck, lint and depcruise passed)

```
✔ no dependency violations found (802 modules, 4572 dependencies cruised)
ok   tolerance: 1114 files scanned, 0 violation(s)
ok   file-length: 1114 files scanned, 0 violation(s)
ok   test-count: 3875 tests, floor 3693, 0 violation(s)
ok   disabled-tests: 1114 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-17b, 0 violation(s)
ok   forbidden-words: 1114 files scanned, 0 violation(s)
 Test Files  422 passed (422)
      Tests  3875 passed (3875)
All files          |   96.68 |    90.64 |   99.23 |   98.34 |
```

Theorem tests (`kernel/test/theorems-projective.test.ts`, local):

```
a projective map keeps the cross ratio of four collinear points: float 196 hold, 4 ill-conditioned; rational 200 hold
send_to_infinity(l) keeps the cross ratio of four collinear points: float 194 hold, 6 ill-conditioned; rational 200 hold
Desargues with AB ∥ A′B′: float 200 hold; rational 200 hold
Pappus with P₁Q₂ ∥ P₂Q₁ and P₂Q₃ ∥ P₃Q₂: float 196 hold, 4 ill-conditioned; rational 200 hold
the complete quadrilateral: float 195 hold, 5 ill-conditioned; rational 200 hold
Brokard: float 190 hold, 10 ill-conditioned; rational 200 hold
the tangents at A and C meet on BD: float 197 hold, 3 ill-conditioned; rational 200 hold
projecting a harmonic quadruple of a circle from a point of it: float 192 hold, 8 ill-conditioned; rational 200 hold
```

L3 (local): `L3 projective images: 1831 defined + 1169 Undefined agree, 0 not exact, 0 excluded (band); mod p 964`.

#### CI on GitHub

On d1a6105 (the PR's head; STATUS only): ci (push) https://github.com/youseng/geomira/actions/runs/40645416112:
success; deploy https://github.com/youseng/geomira/actions/runs/40645416091: success.

On cebd9bb (the last code commit):

- ci (push) https://github.com/youseng/geomira/actions/runs/40637072522: success. The verify step
  (typecheck, lint, depcruise, rules with the floor 3875, tests) passed; end-to-end 125 passed,
  with ADR-0037's gate:

  ```
  main thread during find on 150 objects without workers: {"objects":150,"tasks":2091,"seconds":7.9,"longest":[26.7,16.3,13,12,11.8],"over16":2,"longTasks":[]}
  ```

- ci (pull request) https://github.com/youseng/geomira/actions/runs/40637078888: success.
- deploy https://github.com/youseng/geomira/actions/runs/40637072724: success.
- tex https://github.com/youseng/geomira/actions/runs/40637072497 (push) and
  https://github.com/youseng/geomira/actions/runs/40637078834 (pull request): success.
- Earlier heads: 2067a1f failed one test on CI (a find job past the 5 s default timeout; fixed in
  1668528), and the nightly on 1668528 stopped in Stryker's initial test run (the float Brokard
  theorem at law scale 0.25; fixed in cebd9bb).

- nightly https://github.com/youseng/geomira/actions/runs/40637076823 (dispatch, incremental, on
  cebd9bb): success; the test job (NIGHTLY=1) and every mutation shard passed, and the gate:

```
num mutation gate: 93.47% (730 detected, 51 undetected; threshold 80%): pass
kernel mutation gate: 93.03% (2748 detected, 206 undetected; threshold 75%): pass
claims mutation gate: 85.43% (2334 detected, 398 undetected; threshold 75%): pass
discovery mutation gate: 80.92% (2879 detected, 679 undetected; threshold 75%): pass
kernel-a mutation score: 86.67% (273 detected, 42 undetected; target 75%, gated from v1.1)
kernel-b mutation score: 68.39% (212 detected, 98 undetected; target 75%, gated from v1.1)
kernel-c mutation score: 95.56% (280 detected, 13 undetected; target 75%, gated from v1.1)
kernel-d mutation score: 97.26% (284 detected, 8 undetected; target 75%, gated from v1.1)
kernel-e mutation score: 98.99% (197 detected, 2 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.59% (241 detected, 1 undetected; target 75%, gated from v1.1)
kernel-g mutation score: 99.37% (313 detected, 2 undetected; target 75%, gated from v1.1)
kernel-i mutation score: 94.90% (279 detected, 15 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 100.00% (117 detected, 0 undetected; 4 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-k mutation score: 91.10% (215 detected, 21 undetected; 143 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-h mutation score: 98.83% (337 detected, 4 undetected; target 75%, gated from v1.1)
claims mutation score: 85.43% (2334 detected, 398 undetected; target 75%, gated from v1.1)
discovery-a mutation score: 90.09% (209 detected, 23 undetected; target 75%, gated from v1.1)
discovery-b mutation score: 91.34% (485 detected, 46 undetected; target 75%, gated from v1.1)
discovery-c mutation score: 77.38% (787 detected, 230 undetected; target 75%, gated from v1.1)
discovery-d mutation score: 81.82% (450 detected, 100 undetected; target 75%, gated from v1.1)
discovery-e mutation score: 84.33% (382 detected, 71 undetected; target 75%, gated from v1.1)
discovery mutation score: 73.03% (566 detected, 209 undetected; 851 mutants outside the shard not counted; target 75%, gated from v1.1)
```

Stryker minutes per shard (this run; tests changed in every package, so most shards ran without
reusable results): num 0, kernel-a 18, b 7, c 15, d 31, e 10, f 3, g 5, h 7, i 38, j 2, k 5,
claims 37, discovery-a 35, discovery-b 77, discovery-c 66, discovery-d 77, discovery-e 68,
discovery (catch-all) 47. Every shard is under the 100-minute limit.

### Requests

- No new runtime dependencies. The test-count floor is raised to 3875 (docs/test-count.txt).
- Mutation shards (ADR-0040 decision 19):
  - No source file of discovery-d changed. The three new discovery files are in the catch-all
    `discovery` shard (56 minutes cold before this run); with them it took 47 minutes on this
    branch.
  - discovery-b and discovery-d took 77 minutes each, discovery-e 68 and discovery-c 66: tests
    changed in the package, so their results were not reused. A run after the merge reuses them.
    If one nears 100 minutes, split it. That changes `scripts/mutation-discovery.test.ts`
    (frozen), so it needs an ADR.
- For Run 16b (the maintainer's decisions): the GUI intersection tool and `pole(l, c)` at
  infinity (Not done), and the kernel-b and discovery catch-all mutation scores, in its scoped
  audit.

---

## Maintainer request: trivial facts in What is special?: ACCEPTED (2026-10-27)

Not a kit run (no tag). Decisions: [ADR-0039](adr/0039-no-trivial-facts-in-what-is-special.md)
(amends ADR-0035 decisions 6, 7, 11, 12 and SPEC §6.1). PR: https://github.com/youseng/geomira/pull/25
(branch ccr-74881050-rsktgq) against main. Base: main = 385ada7 (Run 17 merged, ACCEPTED below);
the add-only guard compares with `run-17`. The maintainer chose (question during the work) that
collinear(A, I, I_a, M) in the incenter figure is a construction fact (I and I_a are declared on
bisector(B, A, C), M on line AI): it is shown once, as the maximal set, under the construction
facts.

### Done (each item → the test file that proves it)

- Case 1 (images under a map): the inversion and reflection figures report nothing; equal(A, A*),
  collinear(O, B, B*), concyclic(B, B*, C, C*), C*D* = CD, … are construction facts →
  `packages/discovery/test/trivial-facts.test.ts` (case 1).
- Case 2 (consequences): the incenter–excenter figure reports only the class
  MB = MC = MI = MI_a (three links); collinear(A, I, I_a, M) is one construction fact; the
  inscribed angles (∡AMC = ∡ABC, ∡ACM = ∡ABM) and the base angles (∡IBM = ∡AIB, ∡ICM = ∡AIC)
  are hidden: angle chasing over the bisectors and the circumcircle derives them from the
  construction alone, so they are listed under the construction facts; what follows from the
  class (II_a = 2·IM) is listed under it, with its parents → trivial-facts.test.ts (case 2).
- Case 3 (one fact per configuration): the nine-point figure reports ONE concyclic fact of the
  nine points, then the class M_aK_a = M_bK_b = M_cK_c (its three diameters); no subset, no
  pairwise equal lengths → trivial-facts.test.ts (case 3, full list).
- More maps (the request's "try some examples"): rotation by 90°, homothety with ratio 2, a
  spiral similarity and the inversion of a line and a circle report nothing; the
  incenter–excenter figure inverted in circle(M, B) reports I = I* and I_a = I_a* (I and I_a lie
  on the circle: the lemma) → trivial-facts.test.ts ("more maps").
- Map facts as registry data (`Signature.map`, `Signature.imageOf`; kernel/map-facts.ts;
  docs/tools.md "As a map") → `packages/kernel/test/map-facts.test.ts`, kernel exports test.
- The knowledge (closure rules, angle lattice, transport) → `knowledge-rules.test.ts` (each rule
  with a false neighbour it must not derive), `lattice.test.ts`.
- Groups and classes → `group.test.ts`; the listing → `consequences.test.ts`; Add as claim for a
  class (one batch, one undo) and an n-ary claim → `packages/editor/test/discovery-groups.test.ts`;
  the class text → `apps/web/test/discovery-facts.test.ts`.
- Soundness property tests → `packages/discovery/test/derivations.test.ts`: on ten figures every
  hidden fact holds (evaluated; the local test on a sample), every consequence's parents are the
  shown facts up to it, and no candidate the screen calls false, no false mutant of a hidden fact
  and no claim of the false corpus is ever derived.
- The existing find tests (Euler line first, exact over Q, caps, determinism, commands at every
  step, corpora, lemma tags) pass; four frozen lines changed (below).

Manual examples (seed 1, default budget; Run 17's count in brackets, measured on `run-17`):

| Figure                                                                    | Reported now                                               | Run 17            |
| ------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------- |
| inversion in w                                                            | nothing                                                    | 57                |
| reflection in AB                                                          | nothing                                                    | 50                |
| incenter–excenter                                                         | MB = MC = MI = MI_a                                        | 60                |
| nine-point                                                                | the nine-point circle; M_aK_a = M_bK_b = M_cK_c            | 60                |
| rotation by 90° / homothety 2 / spiral / inversion of a line and a circle | nothing                                                    | 25 / 53 / 22 / 29 |
| incenter–excenter inverted in circle(M, B)                                | I = I*, I_a = I_a*                                         | 60                |
| triangle centres (find.test.ts)                                           | 8 (Euler line, 2:1 ratios, AH = 2·OM_a, …)                 | 31                |
| 150 objects (ADR-0037's figure)                                           | 10 (P_8 = P_121 first: the coincidence explains its class) | 50                |

### Not done

- The rules are incomplete by nature: a trivial fact no rule reaches is still reported (e.g. on
  the synthetic 150-object figure, an undirected-angle class at P_21 whose links follow from a
  collinearity only on the same side). Each new rule must be a theorem with a property test.

### Known bugs

- None found. (During the work: a class rebuilt after a failed check could carry the first
  class's key, so the listing took the failed member as its part; reproduced by
  derivations.test.ts on the nine-point figure, fixed in confirm.ts/find.ts with `unitOf`.)

### Uncertain

- None on mathematics. Rules used, all standard: midline theorem, Thales, isosceles base angles,
  inscribed angles, bisectors mod 180° (internal and external alike), similar triangles P X X*
  about the centre of a direct similarity, ∡OXY = ∡X*Y*O under an inversion.

### Changed frozen tests

| file                                   | change                                                                                                                                                   |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/discovery/test/find.test.ts` | 4 lines (ADR-0039 decision 10): `toBeGreaterThan(10)` → `toBeGreaterThanOrEqual(8)`; the small-budget check `results: 2` → `1` with its two expectations |
| `packages/kernel/test/exports.test.ts` | lines added only (`./map-facts`)                                                                                                                         |
| `scripts/mutation-discovery.test.ts`   | 3 lines (ADR-0039 decision 11): six discovery shards (ids and parents lists), the catch-all checked as the last shard                                    |

### Acceptance command output

#### Local (`pnpm verify` on af4ec62, the final commit)

```
✔ no dependency violations found (773 modules, 4373 dependencies cruised)
ok   tolerance: 1084 files scanned, 0 violation(s)
ok   file-length: 1084 files scanned, 0 violation(s)
ok   test-count: 3693 tests, floor 3609, 0 violation(s)
ok   disabled-tests: 1084 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-17, 0 violation(s)
ok   forbidden-words: 1084 files scanned, 0 violation(s)
 Test Files  1 failed | 411 passed (412)
      Tests  1 failed | 3692 passed (3693)
```

The one local failure is `Test timed out in 5000ms` in a frozen claims test this request does
not touch (`packages/claims/test/sampler-local-10sigma.test.ts`, "four points on a circle", 5.6 s
under the container's load); alone it passes (`pnpm exec vitest run <file>`: 10 passed), as Run
17 recorded for the same file. CI's verify on the same commit passed every test (below).

#### CI on GitHub (af4ec62)

- ci (push) https://github.com/youseng/geomira/actions/runs/40554408018: success. Verify:
  `Test Files 412 passed (412)`, `Tests 3693 passed (3693)`, `All files | 96.85 | 90.78 | 99.16 | 98.44`;
  end-to-end 125 passed, with ADR-0037's gate (≤ 150 ms, under 1 % over 16 ms):

  ```
  main thread during find on 150 objects without workers: {"objects":150,"tasks":2981,"seconds":11.9,"longest":[41.8,22.2,20.4,16.5,16],"over16":5,"longTasks":[]}
  ```

  (On 241eebe this gate failed, 65 of 3,545 tasks over 16 ms, from the knowledge rebuilds in long
  steps; c47299a split them, see its commit.)

- ci (pull request) https://github.com/youseng/geomira/actions/runs/40554415076: success.
- deploy https://github.com/youseng/geomira/actions/runs/40554408005: success.
- tex https://github.com/youseng/geomira/actions/runs/40554415184: success.
- nightly https://github.com/youseng/geomira/actions/runs/40554417064 (dispatch): success, the
  gate (six discovery shards, ADR-0039 decision 11):

```
num mutation gate: 93.47% (730 detected, 51 undetected; threshold 80%): pass
kernel mutation gate: 97.95% (2391 detected, 50 undetected; threshold 75%): pass
claims mutation gate: 85.70% (2248 detected, 375 undetected; threshold 75%): pass
discovery mutation gate: 82.65% (2743 detected, 576 undetected; threshold 75%): pass
discovery-a mutation score: 89.69% (200 detected, 23 undetected; 387 mutants outside the shard not counted; target 75%, gated from v1.1)
discovery-b mutation score: 94.16% (500 detected, 31 undetected; target 75%, gated from v1.1)
discovery-c mutation score: 77.43% (782 detected, 228 undetected; target 75%, gated from v1.1)
discovery-d mutation score: 81.27% (447 detected, 103 undetected; target 75%, gated from v1.1)
discovery-e mutation score: 81.96% (359 detected, 79 undetected; target 75%, gated from v1.1)
discovery mutation score: 80.25% (455 detected, 112 undetected; 853 mutants outside the shard not counted; target 75%, gated from v1.1)
```

Shard times: discovery-a 1 min (its cache), discovery-b 12, discovery-c 35, discovery-d 78 (a cold
run: a new shard), discovery-e 69, discovery 56; num, kernel and claims unchanged (every shard
under 3 minutes). Earlier dispatches on this branch were cancelled by pushes (72fd001, 241eebe:
"no report"), and the one on c47299a ran out of time in its last shard (four shards), which this
layout fixes.

### Requests

- No new runtime dependencies. The test-count floor is raised to 3693 (docs/test-count.txt).
- Follow-up (nightly): discovery-d took 78 minutes cold (closure-merge, closure-maps,
  closure-mid: their mutants often loop until the timeout). Main's first nightly after the merge
  runs it cold again; if it nears 100 minutes, split closure-merge from the other two.

---

## Run 17: discovery (the finder, special positions, branch fixes): ACCEPTED (2026-10-27)

SPEC §1 (the finder, special-position hunting and branch-fix diagnosis leave Phase 2 for Run 17),
§2 (packages/discovery → kernel, claims, num; editor → discovery), §6.1 (Signature data includes
`guarantees`), §10.1 (claim kinds carry symmetries and finder hints; the claim-kind registry),
§16 ('find', 'hunt', 'branchFix'). Decisions: [ADR-0035](adr/0035-finder-and-special-positions.md)
(the finder: candidates, triviality filter, ranking, caps; special positions; lemma tags),
[ADR-0036](adr/0036-branch-fix-diagnosis.md) (branch-fix diagnosis),
[ADR-0037](adr/0037-find-on-150-objects-budget.md) (the maintainer's decision on the page's budget
for find on 150 objects), [ADR-0038](adr/0038-mutation-shards-within-the-limit.md) (every nightly
mutation shard within Stryker's time limit). PR: https://github.com/youseng/geomira/pull/24 (branch ccr-74881050-rsktgq) against main.

Base check: main = 0668422 (PR #23 = Run 14, ACCEPTED below); `git fetch --tags` brought `run-14`,
so the add-only guard compares with it ("add-only: frozen tests compared with run-14").

Run order (the maintainer's decisions, not a red base): Run 11 (beta triage) and Run 9b's
examples part stay skipped; Run 15 (the prover) is skipped; Run 17 runs before Run 16. Nothing of
Run 16 (conics, ideal points, cross-ratio, harmonic claims) or Run 18 is in this run, and nothing
refers to a prover, a 'prove' job, PolyFraction or a PROVED verdict. No contest problem was added.

Lockfile incident (this run): cbc6b14 and bee7c94 regenerated pnpm-lock.yaml with
`pnpm install --offline`, which resolves from the local store only and dropped every
platform-specific optional package (about 530 lines, e.g. @rollup/rollup-linux-x64-gnu), so CI's
vitest and the deploy build could not start (red on 94e4fd7 and 8fc01e6). 7d7999d restores main's
lockfile and re-resolves it with `pnpm install --lockfile-only` (18 lines added, only
packages/discovery). The container's pnpm configuration was checked: no `supportedArchitectures`,
no `optional=false`, no `--no-optional`; the cause was the `--offline` flag alone. Never use
`--offline` in this repository.

## Done (each item → the test file that proves it)

1. **ADRs and SPEC** (brief: ADRs): ADR-0035 (finder), ADR-0036 (branch-fix diagnosis); SPEC §1,
   §2, §6.1, §10.1, §16 updated in the same commit (1618d31), citing them. ADR-0037 (the
   maintainer's decision on the 150-object budget) amends ADR-0035 decision 15; SPEC §1 cites it.
2. **packages/discovery**, pure (no DOM, no framework, no module-level mutable state), → num,
   kernel, claims only; only apps/web's worker (and the page's runner) and the editor's apply step
   import it; dependency-cruiser and the exports tests updated → `scripts/depcruise.test.ts`,
   `packages/discovery/test/exports.test.ts`, `packages/discovery/test/index.test.ts`. Seeded RNG
   only; every result carries its seed → `packages/discovery/test/find.test.ts`,
   `hunt.test.ts`, `branch-fix.test.ts` (seed and determinism).
3. **Construction facts as registry data** (triviality from tools' guarantees, never names):
   `Signature.guarantees`, a guarantee table for every tool with definitional facts, the tool
   reference prints them → `packages/kernel/test/guarantees.test.ts` (no stale entry, every
   overload), `packages/discovery/test/guarantees-hold.test.ts` (each declared overload has a figure,
   and every guarantee holds there in the local test), `packages/kernel/test/docs.test.ts` (docs/tools.md).
4. **Generic over claim kinds**: the kinds are a registry value (`claimKindRegistry`) with
   symmetries and finder hints; the finder reads only the registry →
   `packages/claims/test/kind-registry.test.ts`, `claim-symmetry.test.ts` (truth and values kept under each symmetry),
   `kind-hints.test.ts`; a TEST-ONLY kind joins without finder changes →
   `packages/discovery/test/test-kind.test.ts` (an isosceles kind: searched, deduplicated by its
   symmetry, reported), `candidates.test.ts` (later kinds with a circle parameter, a rotation
   symmetry, a literal without hints).
5. **Candidates** (tuples per kind, deduplicated by argument symmetries in the style of ADR-0029;
   measure pairing for lengths and angles; undirected forms included and numeric only) →
   `packages/discovery/test/candidates.test.ts`, `ticking.test.ts` (the sliced index sort against
   a stable sort, a property).
6. **Cheap float screen, then the LOCAL test on survivors; only HOLDS IN THIS CONFIGURATION is
   reported, with the rungs used ("exact over Q, 200/200")** →
   `packages/claims/test/screen.test.ts`, `packages/discovery/test/find.test.ts` (the Euler line exact over Q; a
   coincidence of the figure rejected by the local test), `corpora.test.ts` (the degenerate corpus
   never yields a reported fact; no false claim is reported), `text.test.ts` (rung texts).
7. **Triviality filter** (the closure of construction facts; count shown, expandable) →
   `packages/discovery/test/closure.test.ts`, `rules.test.ts` (kind by kind, with near misses);
   "N construction facts hidden" → `apps/web/e2e/flows-discovery.spec.ts`.
8. **Ranking** (ADR-0035 decision 12) → `packages/discovery/test/find.test.ts`, `rank.test.ts`.
9. **Caps, every one visible** ("checked a of b candidates: budget", the test and result budgets,
   the time budget) → `packages/discovery/test/text.test.ts`, `find.test.ts`,
   `commands.test.ts` (stop at every step of every job says "stopped at the time budget").
10. **Special-position hunting** (free inputs of every kind; positions contradicting an `assume`
    line skipped; degenerate positions undefined; each a complete document; the current document
    never changed) → `packages/discovery/test/hunt.test.ts`, `hunt-inputs.test.ts` (line, angle and
    stereographic gliders, params, literal radii), `solve.test.ts`, `corpora.test.ts` (a true
    theorem never fails at a special position).
11. **Branch-fix diagnosis** (every assignment that makes the claim hold, cap 64 visible; order:
    nothing moves first, then one flip, later steps first; "what moves"; preview as a draft;
    one edit; reflection-equivariant selectors from the GUI choice) →
    `packages/discovery/test/branch-fix.test.ts`, `branch-sites.test.ts`, `branch-fix-moves.test.ts`,
    `packages/editor/test/discovery.test.ts` (Apply is one undoable edit),
    `apps/web/e2e/flows-discovery.spec.ts` (Preview leaves the text unchanged; Apply; one undo).
    Every written selector is verified (the GUI choice's too), and a definition that would be the
    same construction as another object is written only when nothing else picks the candidate:
    such a fix is still listed (it makes the claim hold) with "X would be the same construction as
    R: use R instead of X", and its Apply is disabled. The edit itself would be accepted, but it
    would leave two objects with one construction, which the language warns about and says to
    resolve by deleting one (ADR-0036 decisions 3 and 7) →
    `packages/discovery/test/branch-sites.test.ts`, `branch-fix.test.ts` (the
    circle ∩ circle flips report their repeats), `apps/web/test/branch-fix-text.test.ts`.
12. **Lemma tags** (Euler line, nine-point circle, Simson line, radical centre, Miquel point; a
    one-line hint each; no contest problem, no attribution) →
    `packages/discovery/test/lemmas.test.ts`, `lemmas-variants.test.ts` (forms and near misses).
13. **UI**: "What is special?" in the Claims panel; each fact with "Add as claim" (one undoable
    edit, shown in the text) and its objects ringed on the canvas on hover; "Special positions"
    with View (a draft scene) and Open as new figure; branch fixes under MIXED and
    ORIENTATION-DEPENDENT verdicts → `apps/web/e2e/flows-discovery.spec.ts`,
    `apps/web/test/render-highlight.test.ts` (the rings), `apps/web/test/discovery-runs.test.ts`
    (jobs, seeds, time budgets, stale results, the canvas snapshot).
14. **Worker jobs 'find', 'hunt', 'branchFix'** with progress, cancel and budgets, in the worker
    and in the time-sliced fallback (ADR-0030) → `apps/web/test/host-discovery.test.ts`,
    `packages/discovery/test/job.test.ts`, `commands.test.ts`; from the single file over file://
    → the find flow appended to `apps/web/e2e/file-url.spec.ts` (Chromium, Firefox, WebKit in CI).
15. **A 150-object figure on the page** (ADR-0037) → `apps/web/e2e/fallback-discovery.spec.ts`
    in its own Playwright project `measure-discovery`, which runs after `measure-fallback`
    (`apps/web/playwright.config.ts`): in one project the two measurements ran in parallel
    and the claim-test measurement (`fallback-long-task.spec.ts`, ≤ 16 ms) saw a 20 ms task;
    alone it measures 8–10 ms. The gate: the job completes on the page, no task over 150 ms,
    under 1 % of tasks over 16 ms; the numbers are logged. ADR-0030's strict 16 ms is waived for this job in
    Run 17 (Known bugs).
16. **Mutation**: `stryker.discovery.json`, four discovery shards (ADR-0038: one shard of 3,589
    mutants was on course for two hours, past Stryker's 100-minute limit), gated in the nightly
    at ≥ 75 % with num ≥ 80 %, kernel and claims ≥ 75 % → `scripts/mutation-gate.test.ts`,
    `scripts/mutation-shards.test.ts`, `scripts/mutation-discovery.test.ts` (the shards partition
    the config's files); scores below.
    **Base fix** (ADR-0038): main's nightly gate has been red since Run 14's merge
    (https://github.com/youseng/geomira/actions/runs/40413679232): kernel-j (map-ops.ts and
    inversion-tools.ts, 814 mutants) ran out of Stryker's 100 minutes at 78 % and never saved its
    incremental file. Its Run 14 files are now cut between their functions and their tool specs
    and spread over light shards (inversion-tools.ts to kernel-i and kernel-k, map-ops.ts to
    kernel-e and kernel-g); kernel-j keeps transforms.ts:133-265. There are still eleven kernel
    shards with the same parents. The discovery groups were rebalanced by measured time: on
    e33cf50 discovery-a took 81 minutes, 391 of its 542 mutants timeouts, so rules.ts and rank.ts
    moved to the two shards that took 17–18 minutes.
17. **Bugs found and fixed in this run, each with its test first**: the hunt's degeneracy check
    read the screen's probe values (every glider position was skipped) → `hunt-inputs.test.ts`;
    the triviality rule hid ∠ABC = ∠DEF for arms on the same lines (supplementary with one arm
    reversed) → `rules.test.ts`, `closure.test.ts`; a stop during ranking was ignored →
    `commands.test.ts`; a side midpoint on a drawn nine-point circle was not tagged →
    `lemmas-variants.test.ts`; a branch fix wrote one object's definition into another (two
    objects with one construction) where an equivalent selector existed, and never verified the
    GUI choice's selectors → `branch-sites.test.ts`; "what moves" judged a line's turn by the length band →
    `branch-fix-moves.test.ts`; steps of 50–140 ms on 150 objects → `ticking.test.ts` and the
    150-object measurement.

## Not done

- ADR-0030's ≤ 16 ms for every main-thread task during find on a 150-object figure without
  workers: waived by the maintainer for Run 17 (ADR-0037); see Known bugs.

CI on 4424eee was red (the e2e branch-fix flow): the test read the text panel before it showed
the applied edit (a read race; the trace's snapshot right after shows the edit applied, with
the language's warning that X and R were one construction). Fixed in the test (it waits for the
text), in the figure (R is built so the fix repeats nothing), and in the job (decision 7 above).
CI on a933455 was red for the same kind of race in the special-positions flow (the text read
right after "Open as new figure"); e33cf50 makes that flow and the Add-as-claim step wait for
the text panel before reading it.

## Known bugs

- **Find on 150 objects without workers: sporadic pauses of 27–72 ms** (ADR-0037). Reproduction:
  `pnpm --filter @geomira/web exec playwright test --project=measure-fallback fallback-discovery`
  (after `pnpm build`); the run logs `longest` and `over16`. Over six local runs the longest task
  was 27, 30, 39, 57, 66 and 72 ms, with a long task (≥ 50 ms) in three; about 13–35 of
  5,100–5,900 tasks are over 16 ms. They look like collector pauses from allocation churn (an
  inference from traces). Follow-up (ADR-0037 decision 4): a heap-allocation profile, less
  allocation in the screen, the candidate keys and the tuple copies, then the claim tester's
  steps and the slice loop's prediction.
- The measure pairing's wrap-around windows (`windows` in candidates.ts, for measures within the
  window of 0 or π) cannot be reached while flat measures within the same window are dropped as
  trivial; harmless, left as written.

## Uncertain

- None on mathematics. The five lemma tags are standard named results (Euler line; nine-point
  circle; Simson line; radical centre of three circles with non-collinear centres; Miquel point
  for points on the side lines); their hints say only that. A tag never decides whether a fact is
  reported.

## Changed frozen tests

Under ADR-0035 decision 17 and ADR-0038 decision 3 (commit messages cite them); `pnpm rules`
reports 0 violations against run-14:

| file                                          | change                                                                                                                                    |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/depcruise.test.ts`                   | the package list and editor's line gain `discovery` (2 lines changed), discovery's line and its sample file added                         |
| `scripts/mutation-gate.test.ts`               | `3 + SHARDS.length` → `4 + …`; the three-entry pass list → four (2 lines changed)                                                         |
| `scripts/mutation-shards.test.ts`             | lines added for the discovery shards; one line changed (ADR-0038): "every file a shard names exists" also looks in packages/discovery/src |
| exports tests of kernel, claims, editor, lang | lines added only (new subpaths and names)                                                                                                 |
| `apps/web/e2e/file-url.spec.ts`               | one test appended (the find flow from file://)                                                                                            |

## Acceptance command output

### Local (`pnpm verify` on 8ec3cfd, the final code commit)

```
✔ no dependency violations found (749 modules, 4231 dependencies cruised)
ok   tolerance: 1058 files scanned, 0 violation(s)
ok   file-length: 1058 files scanned, 0 violation(s)
ok   test-count: 3609 tests, floor 3305, 0 violation(s)
ok   disabled-tests: 1058 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-14, 0 violation(s)
ok   forbidden-words: 1058 files scanned, 0 violation(s)
 Test Files  2 failed | 401 passed (403)
      Tests  2 failed | 3607 passed (3609)
```

The two local failures were `Test timed out in 5000ms` in frozen tests that this run does not
change (`apps/web/test/laws/scene-laws.test.ts`, `packages/lang/test/display-notation.test.ts`),
with the container's load average at 3.5; both pass alone
(`pnpm exec vitest run <both files>`: 7 passed), and earlier local runs timed out in other frozen
tests the same way (`sampler-local-10sigma`), each passing alone. CI's verify on the same commit
passed every test (below), which is the source of truth.

### CI on GitHub (code head 8ec3cfd; the commit marking the run ACCEPTED changes only docs)

- ci (push) https://github.com/youseng/geomira/actions/runs/40493072277: success. Verify:

  ```
  ok   test-count: 3609 tests, floor 3305, 0 violation(s)
  ok   add-only: frozen tests compared with run-14, 0 violation(s)
   Test Files  403 passed (403)
        Tests  3609 passed (3609)
  All files          |   96.93 |    90.99 |   99.23 |   98.38 |
  ```

  End-to-end: 125 passed (Chromium, Firefox, WebKit, mobile, pages), including
  `flows-discovery.spec.ts` (3), the file:// find flow in `file-url.spec.ts`, and the
  measurement (ADR-0037's gate: ≤ 150 ms, under 1 % over 16 ms):

  ```
  main thread during find on 150 objects without workers: {"objects":150,"tasks":3792,"seconds":14.9,"longest":[17.9,17.6,16.1,15.9,15.9],"over16":3,"longTasks":[]}
  ```

- ci (pull request) https://github.com/youseng/geomira/actions/runs/40493077573: its verify step (3609 tests, the
  rules) and both builds passed on both attempts, but "Install Playwright browsers" (`playwright
install --with-deps`, apt from azure.archive.ubuntu.com at about 50 kB/s) ran into the job's
  40-minute limit both times, before any end-to-end test; the push run above, on the same commit
  and workflow, installed the browsers in 51 s and passed every end-to-end test. Not a failure of
  this run's code; the next commit's pull-request run is the check.
- deploy https://github.com/youseng/geomira/actions/runs/40493072020: success.
- tex https://github.com/youseng/geomira/actions/runs/40493077923: success.
- nightly https://github.com/youseng/geomira/actions/runs/40493078895 (dispatch): success (the
  test suite with NIGHTLY=1, every mutation shard, the gate):

```
num mutation gate: 93.47% (730 detected, 51 undetected; threshold 80%): pass
kernel mutation gate: 97.95% (2391 detected, 50 undetected; threshold 75%): pass
claims mutation gate: 85.70% (2248 detected, 375 undetected; threshold 75%): pass
discovery mutation gate: 85.25% (1682 detected, 291 undetected; threshold 75%): pass
num mutation score: 93.47% (730 detected, 51 undetected; target 80%, gated from v1.1)
kernel-a mutation score: 96.40% (241 detected, 9 undetected; target 75%, gated from v1.1)
kernel-b mutation score: 96.10% (148 detected, 6 undetected; target 75%, gated from v1.1)
kernel-c mutation score: 94.51% (241 detected, 14 undetected; target 75%, gated from v1.1)
kernel-d mutation score: 99.00% (198 detected, 2 undetected; target 75%, gated from v1.1)
kernel-e mutation score: 98.99% (197 detected, 2 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.59% (241 detected, 1 undetected; target 75%, gated from v1.1)
kernel-g mutation score: 99.34% (301 detected, 2 undetected; target 75%, gated from v1.1)
kernel-i mutation score: 98.24% (167 detected, 3 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 100.00% (117 detected, 0 undetected; 213 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-k mutation score: 97.14% (204 detected, 6 undetected; 143 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-h mutation score: 98.53% (336 detected, 5 undetected; target 75%, gated from v1.1)
claims mutation score: 85.70% (2248 detected, 375 undetected; target 75%, gated from v1.1)
discovery-a mutation score: 90.94% (271 detected, 27 undetected; 453 mutants outside the shard not counted; target 75%, gated from v1.1)
discovery-b mutation score: 93.26% (415 detected, 30 undetected; target 75%, gated from v1.1)
discovery-c mutation score: 81.75% (587 detected, 131 undetected; target 75%, gated from v1.1)
discovery mutation score: 79.88% (409 detected, 103 undetected; 910 mutants outside the shard not counted; target 75%, gated from v1.1)
```

Shard times (ADR-0038). Against main before this run, the scores are unchanged for num (93.47 %)
and claims (85.70 %); main's own gate has been red since Run 14's merge (kernel-j out of time,
https://github.com/youseng/geomira/actions/runs/40413679232), which this run fixes.

- Cold runs on e33cf50 (https://github.com/youseng/geomira/actions/runs/40479162163, gate
  passed, the first layout): kernel-j 91 min, discovery-a 81, discovery-b 55, discovery-c 18,
  discovery 17, kernel-k 16; every other shard under 3 minutes.
- On 8ec3cfd, which reuses those results and runs only the moved files: discovery 23.6 min
  (rank.ts new there), kernel-g 17.9 (map-ops.ts specs), discovery-c 8.1 (rules.ts), kernel-e
  4.1 (map-ops.ts functions); the others under 3 minutes. Estimated cold times of the final
  layout: kernel-j about 69 min (91 less map-ops.ts' 22), discovery-a about 52 (81 less
  rules.ts' 8 and rank.ts' 21), the last discovery shard about 38, every other shard under 30. These are estimates from the two
  runs, not a measured cold run (see Requests).
- The counted totals are the same before and after the move (kernel 2,441 mutants, discovery
  1,973), so no mutant dropped out of the gate.

Earlier nightlies on this branch: 40465577525 (4424eee) failed the gate because a push cancelled
its discovery and kernel-j shards (both were also on course to run out of time); dispatches
cancelled by a later push reported "no report", not a failure of the code.

## Requests

- Tag this run's merge as `run-17`, so the add-only guard freezes the new tests.
- The test-count floor is raised to 3609 (docs/test-count.txt).
- ADR-0037's follow-up (every task within 16 ms on 150 objects) needs a run of its own.
- Follow-up (nightly, ADR-0038): main's first nightly after a merge runs every mutation shard in
  full, because a branch's incremental caches are not visible to main. Shard sizes must
  therefore fit a cold run within Stryker's 100 minutes with margin, not only the branch's
  incremental runs. On e33cf50 the cold runs were kernel-j 91 min and discovery-a 81 min; both
  were spread further before acceptance, to an estimated 69 and 52 minutes (Acceptance command
  output). The first post-merge nightly on main is the first measured cold run of the final
  layout: check every shard's "Stryker took N min" line, and split any shard over about 70
  minutes. kernel-j is the one to watch: its range (transforms.ts:133-265) is fixed by the frozen
  `scripts/mutation-summary.test.ts`, so splitting it needs an ADR that changes that test.

---

## Run 14: inversion via Möbius transformations: ACCEPTED (2026-10-26)

SPEC §1 (inversion leaves "Phase 2, documented only"), §4 (`outside`), §6.2, §8.1, §18 E3/E5.
Decisions: [ADR-0032](adr/0032-mobius-inversion.md); the maintainer's extra item 6:
[ADR-0033](adr/0033-symmedian-point.md); the two presets the maintainer confirmed after the
first acceptance: [ADR-0034](adr/0034-feet-inversion-sqrt-bc2.md). PR: https://github.com/youseng/geomira/pull/23
(branch claude/exciting-dirac-h0mxvl) against main.

Base check: main = 8f5c147 (PR #22 = Run 13, ACCEPTED above). `git fetch --tags` brought
`run-13` = 8f5c147, so the add-only guard compares with it ("add-only: frozen tests compared
with run-13"). On 8f5c147 `pnpm install && pnpm verify` passed locally (3154 tests, exit 0), and
CI on main was green: ci https://github.com/youseng/geomira/actions/runs/40283299700, deploy
https://github.com/youseng/geomira/actions/runs/40283299598, tex
https://github.com/youseng/geomira/actions/runs/40283299720, nightly (push to main, mutation)
https://github.com/youseng/geomira/actions/runs/40283299751 and the scheduled nightly
https://github.com/youseng/geomira/actions/runs/40295998953, whose gate was:

```
num mutation gate: 93.47% (730 detected, 51 undetected; threshold 80%): pass
kernel mutation gate: 98.33% (1938 detected, 33 undetected; threshold 75%): pass
claims mutation gate: 85.79% (2011 detected, 333 undetected; threshold 75%): pass
```

Run 11 (beta triage) and Run 9b's examples part stay skipped by the maintainer's decision: not
a red base. No contest problem was added (docs/examples-source.md does not exist).

## Done (each item → the test file that proves it)

1. **ADR and SPEC** (item 1): [ADR-0032](adr/0032-mobius-inversion.md) records the Möbius
   design and that inversion leaves Phase 2; SPEC §1, §4 (Line `outside?`, Transform
   'mobius'), §6.2, §8.1, §18 E3/E5 updated in the same commit (9396020). Each preset's exact
   composition is written in ADR-0032 decision 4 before its code.
2. **TransformData 'mobius' {anti, a, b, c, d}** (decisions 1–3), compose and inverse of any
   pair (matrix product, adjugate), validity ad − bc ≠ 0 →
   `packages/kernel/test/laws/l13-mobius.test.ts` (involution apply∘apply = id, apply∘inverse =
   id, compose then apply = apply twice, as point sets; Float, Rational and mod p),
   `packages/kernel/test/helpers/degenerate-mobius.ts` (spread into `degenerate.test.ts`).
3. **Constructors and presets** (item 1): `inversion(c)`, `inversion(O, k)` (k < 0 = inversion
   then half turn; k = 0 → Undefined), and the presets as compositions only: `sqrt_bc`,
   `orthocenter_inversion`, `inversion_fixing`, `inversion_swap` → "the presets are
   compositions of registry tools" in `packages/kernel/test/mobius-kinds.test.ts` (each preset
   equals the composition built from the registry tools, entry by entry, in all three fields;
   no preset file contains a mapping formula); registry symmetries (sqrt_bc B ↔ C value,
   orthocenter_inversion any order value, inversion_swap A ↔ B value, checked; inversion and
   inversion_fixing none) → the samples added to `construction-key.test.ts`. `sqrt_bc2` and
   `feet_inversion`: item 13.
4. **apply on every kind, one compute<T>** (item 2; decisions 5–9): the centre →
   Undefined("… the center of inversion: its image is at infinity"); lines ↔ circles by kind
   at run time; segment → arc (Circle `arc`, ADR-0031); a segment ending at the centre → a ray;
   a segment through the centre → the two rays `outside`; the chirality of image lines →
   `packages/kernel/test/mobius-ranges.test.ts` (every range and arc through an inversion,
   exactly, point by point: more than 10 000 checks), `packages/kernel/test/mobius-kinds.test.ts`
   (chirality against actually mirrored figures, static kinds, a tangency at the centre, the
   inversion circle fixed), `packages/kernel/test/outside-range.test.ts` (the two rays in
   intersect, other, on, gliders, the drag map), the degenerate cases above.
5. **Exact runs over Rational and ModP (L3)** (item 3) → `packages/kernel/test/laws/l3-mobius.test.ts`
   (random Möbius chains of inversions, presets, compositions and similarities applied to
   points, lines, circles, segments, rays and arcs: Float agrees with Rational, mod p reduces the
   exact value; "1927 defined") and the registry-wide L3 (every new tool sampled; e.g.
   `inversion: 2192 defined`, `inversion_fixing: 2109`).
6. **Laws and theorems** (item 4) → `l13-mobius.test.ts` (involution), incidence and tangency
   preserved on fuzzed figures (`packages/kernel/test/theorems-inversion.test.ts`: 200/200
   exactly; in floats 196 hold and 4 are set aside as ill-conditioned, none fails), and the
   theorem tests in the same file (200/200 each, outputs below): √(bc) swaps B and C and maps
   the circumcircle to line BC; the orthocentre inversion maps the circumcircle to the
   nine-point circle and A to the foot of its altitude; Ptolemy through the inversion at A
   (`B*`, `C*`, `D*` collinear, AB·CD + AD·BC = AC·BD).
7. **Acceptance: under sqrt_bc(A, B, C) in a derived layer `B*` = C and `C*` = B** (local and
   global regimes; `B*` = B is false) → `packages/claims/test/mobius-claims.test.ts`.
8. **Acceptance: Playwright "derive an inverted layer, build in it, drag an image"** →
   `apps/web/e2e/flows-inversion.spec.ts` (Inversion tool → `f = inversion(w)`; Layer from
   transform → `@layer image = image(f, main)`; the centre's image listed as undefined with its
   reason; a midpoint built in the layer; dragging `C*` moves C to its preimage). Passed locally
   (Chromium) and in CI.
9. **Downstream consumers** (decisions 10–15): claims (the frame's `absolute` size argument,
   `on` and gliders on two rays) → `packages/claims/test/mobius-claims.test.ts`; scene (two rays
   drawn and hit as two pieces, placement, coincidence; the inversion circle and its points
   hidden as coincident, the centre unavailable) → `packages/scene/test/two-rays.test.ts`;
   export (no Asymptote variable for a Möbius map, images numeric, two rays in every format,
   arcs only) → `packages/export/test/inversion-export.test.ts` with
   `tests/fixtures/export/inversion.geo`; editor (GUI tools ⇧W, ⇧U, ⇧F; drag-through; chain
   scale |f′| at the source) → `packages/editor/test/inversion-tools.test.ts`; style card →
   `apps/web/test/style-card-inversion.test.ts`. docs/tools.md and docs/language.md regenerated
   from the registry.
10. **Maintainer request (not Run 14 scope): `symmedian_point(A, B, C)`**, the Lemoine point,
    own commit 0ed6541, [ADR-0033](adr/0033-symmedian-point.md): one compute<T>, exact over Q
    (a² : b² : c²), symmetry any order of A, B, C with the same value, degenerate cases as the
    other triangle centres, export 'numeric', GUI "Symmedian point" (⇧D) right after Symmedian
    → `packages/kernel/test/helpers/degenerate-symmedian-point.ts`,
    `packages/kernel/test/helpers/symmedian-point-properties.ts` (exact: equals
    isogonal(centroid) and lies on symmedian(A, B, C), (B, C, A), (C, A, B)),
    `packages/kernel/test/theorems-symmedian-point.test.ts`, the sample in
    `construction-key.test.ts`, `packages/editor/test/symmedian-point-tool.test.ts`; L3
    `symmedian_point: 2180 defined`.
11. **Bug found and fixed** (by L3 on the new Möbius images): `power(P, c)` lost every digit
    for a huge circle (|P − O|² − r² cancels when the circle is the cline through three nearly
    collinear points); it is now measured from the circle's anchor → failing test first,
    `packages/kernel/test/power-huge-circle.test.ts`, fix in the same commit (3c430b1).
12. **Mutation scope** (decision 18): the new files under `packages/kernel/src/transform/` are
    in stryker.kernel.json and in the eleven kernel shards (scripts/mutation-shards.ts) → the
    frozen shard tests pass unchanged; the nightly on this branch is under "Acceptance command
    output". Its first run (40317340317, all gates passed) left kernel-k at 41.27 %: the
    double-range verdicts of a Möbius map and `localScale` had no kernel test, and five checks
    were redundant. Killed by behaviour tests → `packages/kernel/test/mobius-mutation-kills.test.ts`
    (overflow, underflow and non-finite entries in floats, none over Q or mod p; |f′| with the
    conjugate of an anti map; apply on a string or number; the centre, ranges and arcs mod p; an
    arc whose ends are both the centre; rangeStatus's "ray" and "pair of rays"; inversion_swap
    with A = B); the redundant guards were removed (`mobiusProblem`'s entry check and `n > 0`,
    the Undefined guard before S₂, `den > 0` in `localScale`, the pole line of
    `containsPole`), each a no-op the tests show.
13. **feet_inversion and sqrt_bc2** (maintainer decision after the first acceptance,
    [ADR-0034](adr/0034-feet-inversion-sqrt-bc2.md), own commit): feet_inversion(A, B, C) =
    inversion(A, power(A, diameter_circle(B, C))), power AB⃗·AC⃗ (signed; a right angle at A,
    or A = B or A = C → Undefined with that reason); sqrt_bc2(A, B, C) =
    compose(reflect(bisector(B, A, C)), inversion(A, AB·AC/2)). Both compositions only, symmetry
    B ↔ C with the same value (checked), export 'numeric', GUI "Feet inversion" (`o`) and
    "√(bc/2) inversion" (`,`) after √(bc) inversion, docs regenerated →
    degenerate cases `packages/kernel/test/helpers/degenerate-presets.ts`; equal to their
    compositions in every field `packages/kernel/test/mobius-kinds.test.ts`; theorems
    `packages/kernel/test/theorems-inversion.test.ts` (feet_inversion over floats and exactly:
    `B*` = the foot from C, `C*` = the foot from B, `H*` = the foot from A, the circumcircle →
    line EF, line BC → circle AEF = the circle on diameter AH; sqrt_bc2 over floats and Heronian
    figures: `B*` = the midpoint of AC, `C*` = the midpoint of AB, the circumcircle → the midline
    through them, twice = the identity); properties `helpers/mobius-properties.ts`; L3
    (`feet_inversion: 2306 defined`, mod p 2306; `sqrt_bc2` radical like sqrt_bc); the samples in
    `construction-key.test.ts`; GUI `packages/editor/test/inversion-presets-tools.test.ts`.

## Not done

- No constructive Asymptote mapping for a Möbius map (Asymptote has no such `transform`); its
  images export as coordinates (ADR-0032 decision 15).
- Images of polygons and segment marks under a Möbius map are Undefined with a reason (a
  polygon's sides would become arcs; ADR-0032 decision 6).
- `releases/geomira.html` is not rebuilt (ADR-0030: on request).

## Known bugs

None open. Found and fixed: item 11. Unchanged: the open lists of docs/audit/2026-10-23.md §3.

Local only (this container): Playwright needs the Chromium build shim of Run 12 (outside the
repository); Firefox and WebKit run only in CI.

## Uncertain

- **inversion_swap(O, A, B)** is defined only when O lies on line AB (an inversion centred at O
  maps A onto ray OA); otherwise Undefined with that reason. Checked symmetric in A ↔ B.
- **The layer line names the map** (ADR-0032 decision 19): the brief's
  `image(inversion(w), main)` is written as `f = inversion(w)` and `@layer inv = image(f, main)`,
  because ADR-0009's grammar takes a transform name there; the language is unchanged.
- **The static kind 'mobius'** (decision 13): the v1 extension point (static kinds of
  `apply`) was not enough; this is the one kernel-core change the run needed beyond the
  transform files, recorded in the ADR as asked.
- **Equivalent mutants judged by hand** (not killed): the `assertNever` messages (mobius.ts
  twice, apply-map.ts twice, j-core.ts); `applyJ`'s cases for strings, numbers and transforms
  (S₁ refuses them first with the same reason); `poleTest`'s `||` as `&&` (a field without
  order gives 'none' for both signs); rangeStatus's `lo !== null && hi !== null` beside
  `outside` (an `outside` line always has both ends); inversion_swap's early return for an
  undefined diameter circle (the power step propagates the same reason; kept for clarity) and
  its helper line's `chiral` flag (unused by the incidence test); `run`'s reason for a tool
  that is not a preset part (unreachable: a bug); `arcStatus`'s "center of inversion" (the pole
  test of the arc's ends decides first in every case found); and, re-tested because the new
  feet_inversion theorem calls `foot`, the pre-existing `chiral: false` of foot(P, A, B)'s
  helper line in points.ts (footOn never reads the flag).
- The angle mark's image under an inversion is the mark of the images' tangents at the image
  vertex (conformality), with the arms swapped by the orientation reversal; a mark at the
  centre is Undefined.

## Changed frozen tests

Two frozen files modified under [ADR-0032](adr/0032-mobius-inversion.md) (commit 6a5cba1 cites
ADR-0032; type-level, equivalent for similarities):
`packages/kernel/test/inverse-range.test.ts` and `packages/kernel/test/laws/l13-model.test.ts`
(`Transform.t` became a union; details in the ADR's "Frozen tests changed" section). Lines only
added to frozen files: `registry.test.ts` (eight names), `radical.test.ts` (sqrt_bc,
sqrt_bc2), `construction-key.test.ts` (six samples), `degenerate.test.ts` and
`tools.property.test.ts` (imports and spreads), the kernel's `exports.test.ts` (two subpaths). `pnpm rules`:
"add-only: frozen tests compared with run-13, 0 violation(s)".

### Files changed outside packages/kernel/src/transform and the registry

The brief asked for none ideally. Each change below is a type switch the compiler listed, a
reader of the new `outside` flag, or registry data (GUI entries, icons); the reasons are in
ADR-0032 decisions 8, 11, 13 and 14.

- kernel core: `value.ts` (Mobius, `outside?`, static kind 'mobius'), `kinds.ts` (images under
  a maybe-Möbius map), `tool.ts` (Signature `absolute`), `similarity.ts` (keeps `outside`),
  `drag.ts` (inverse of a Möbius map), `docs.ts` (formatting), `glider.ts` (gliders on two
  rays), `tools/range.ts` (status on two rays), `tools/transforms.ts` → `tools/map-ops.ts`
  (compose, inverse, apply moved, the 400-line limit), `tools/index.ts` (registry),
  `tools/circle-measures.ts` (item 11's bug fix), `tools/conjugates.ts` (item 10),
  `package.json` (two subpaths).
- claims: `frame.ts` (`absolute`), `kinds-curves.ts` (`on` two rays), `sampler.ts` (gliders on
  two rays).
- scene: `types.ts`, `shapes.ts`, `display.ts`, `placement.ts`, `coincide.ts` (two rays).
- export: `asy-plan.ts`, `check.ts` (no Asymptote variable for a Möbius map or two rays).
- editor: `drag.ts` (`chainScale` = |f′| at the source: a type switch), and as registry data
  `tool-state.ts`, `tool-groups.ts`, `tools.ts`, `tools-inversion.ts`, `tools-v11.ts`.
- apps/web: `style-draft.ts` ('mobius' and "two rays"), `icons.tsx`, `icons-inversion.tsx`.
- scripts and config: `scripts/mutation-shards.ts`, `stryker.kernel.json`.

No editor logic changed besides `chainScale`'s type switch (the layer, view and drag machinery
reads the transform object unchanged).

## Acceptance command output

### Local (`pnpm verify`, on 143eb86, exit 0; de484e8 adds one assertion to an existing test)

```
✔ no dependency violations found (684 modules, 3762 dependencies cruised)
ok   add-only: frozen tests compared with run-13, 0 violation(s)
ok   disabled-tests: 979 files scanned, 0 violation(s)
ok   file-length: 979 files scanned, 0 violation(s)
ok   forbidden-words: 979 files scanned, 0 violation(s)
ok   test-count: 3305 tests, floor 3282, 0 violation(s)
ok   tolerance: 979 files scanned, 0 violation(s)
L3 Möbius images: 1787 defined + 493 Undefined agree, 716 not exact, 4 excluded (band); mod p 1006; [["circle",1143],["undefined",493],["text",227],["point",198],["angle_mark",194],["line",20],["line (two rays)",5]]
L3 feet_inversion: 2306 defined + 82 Undefined agree, 0 not exact, 12 excluded (band); mod p 2306
L3 inversion: 2192 defined + 200 Undefined agree, 0 not exact, 8 excluded (band); mod p 2192
L3 inversion_fixing: 2109 defined + 278 Undefined agree, 0 not exact, 13 excluded (band); mod p 2109
L3 inversion_swap: 215 defined + 2150 Undefined agree, 0 not exact, 35 excluded (band); mod p 250
L3 orthocenter_inversion: 1949 defined + 390 Undefined agree, 0 not exact, 61 excluded (band); mod p 1949
L3 sqrt_bc2: 352 defined + 7 Undefined agree, 2025 not exact, 16 excluded (band); mod p 0
L3 sqrt_bc: 379 defined + 5 Undefined agree, 1998 not exact, 18 excluded (band); mod p 0
L3 symmedian_point: 2180 defined + 180 Undefined agree, 0 not exact, 40 excluded (band); mod p 2180
theorem (float) Ptolemy through the inversion at A: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) feet_inversion: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) incidence and tangency are kept: 196 hold, 0 degenerate, 4 ill-conditioned
theorem (float) sqrt_bc2: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) symmedian_point is isogonal(centroid) and lies on the three symmedians: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the orthocenter inversion maps the circumcircle to the nine-point circle, A to its foot: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the √(bc) map swaps B and C and maps the circumcircle to line BC: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (heronian) sqrt_bc2: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (heronian) the √(bc) map swaps B and C and maps the circumcircle to line BC: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) Ptolemy through the inversion at A: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) feet_inversion: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) incidence and tangency are kept: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) symmedian_point is isogonal(centroid) and lies on the three symmedians: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) the orthocenter inversion maps the circumcircle to the nine-point circle, A to its foot: 200 hold, 0 degenerate, 0 ill-conditioned
      Tests  3305 passed (3305)
 Test Files  369 passed (369)
Lines        : 98.32% ( 9793/9960 )
```

### Nightly on this branch (mutation gate, CI-blocking since ADR-0031)

Dispatch on de484e8: https://github.com/youseng/geomira/actions/runs/40341985091 (incremental):

```
num mutation gate: 93.47% (730 detected, 51 undetected; threshold 80%): pass
kernel mutation gate: 97.95% (2391 detected, 50 undetected; threshold 75%): pass
claims mutation gate: 85.75% (2034 detected, 338 undetected; threshold 75%): pass
num mutation score: 93.47% (730 detected, 51 undetected; target 80%, gated from v1.1)
kernel-a mutation score: 96.40% (241 detected, 9 undetected; target 75%, gated from v1.1)
kernel-b mutation score: 96.10% (148 detected, 6 undetected; target 75%, gated from v1.1)
kernel-c mutation score: 94.51% (241 detected, 14 undetected; target 75%, gated from v1.1)
kernel-d mutation score: 99.00% (198 detected, 2 undetected; target 75%, gated from v1.1)
kernel-e mutation score: 98.88% (176 detected, 2 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.59% (241 detected, 1 undetected; target 75%, gated from v1.1)
kernel-g mutation score: 98.99% (196 detected, 2 undetected; target 75%, gated from v1.1)
kernel-i mutation score: 100.00% (82 detected, 0 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 99.40% (497 detected, 3 undetected; 4 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-k mutation score: 85.37% (35 detected, 6 undetected; 143 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-h mutation score: 98.53% (336 detected, 5 undetected; target 75%, gated from v1.1)
claims mutation score: 85.75% (2034 detected, 338 undetected; target 75%, gated from v1.1)
```

Against main before this run (scheduled nightly 40295998953): num 93.47 %, kernel 98.33 %,
claims 85.79 %. The history of this branch's nightlies: the first dispatch
(https://github.com/youseng/geomira/actions/runs/40317340317, 24a9e94) passed the gate with
kernel-k at 41.27 % (Done item 12; kernel-j took about 80 minutes for its 730 new mutants);
f7592cd (https://github.com/youseng/geomira/actions/runs/40330537339) brought kernel-k to
85.37 %; 143eb86 (https://github.com/youseng/geomira/actions/runs/40338887012, ADR-0034) left
one new survivor in `mobiusProblem` (`re² − im²`, no test had a complex determinant), killed by
de484e8, and showed the pre-existing `foot` mutant listed under Uncertain. Every kernel-k
survivor left is an equivalent mutant listed there. Dispatches cancelled by a later push
reported "no report" for their shards, not a failure of the code.

### CI on GitHub (code head de484e8; the commit marking the run ACCEPTED changes only docs)

- ci (push) https://github.com/youseng/geomira/actions/runs/40341976203: success (verify, both
  builds, Playwright in Chromium, Firefox and WebKit, including `e2e/flows-inversion.spec.ts`).
- deploy https://github.com/youseng/geomira/actions/runs/40341976329: success (build and e2e;
  the Pages deploy and smoke run only on main).
- tex https://github.com/youseng/geomira/actions/runs/40341976108 (push) and
  https://github.com/youseng/geomira/actions/runs/40341984711 (pull request): success.
- nightly https://github.com/youseng/geomira/actions/runs/40341985091 (dispatch): success (the
  test suite with NIGHTLY=1, every mutation shard and the gate above).
- ci (pull request) https://github.com/youseng/geomira/actions/runs/40341984837: its verify
  step (typecheck, lint, depcruise, rules, every unit test) passed; the job then sat over 20
  minutes in `playwright install --with-deps` (the runner's apt mirror, as twice before on
  24a9e94; no test of ours had started). The docs commit's own PR run replaces it and is
  checked after the push.

On 24a9e94 the PR's ci verify and the deploy build were cancelled the same way at their time
limits and passed on one re-run (https://github.com/youseng/geomira/actions/runs/40317338161,
https://github.com/youseng/geomira/actions/runs/40317332814).

## Requests

- Tag this run's merge as `run-14`, so the add-only guard freezes the new tests.
- The GUI keys: every Shift letter is taken, so ADR-0034 put Feet inversion on `o` (the last
  free letter) and √(bc/2) inversion on `,`. The next GUI tool needs a key scheme (for example
  a second palette page or keys made optional, which is an editor change for its own ADR).
- The test-count floor is raised to 3305 (docs/test-count.txt).

---

## Run 13: v1.1 completion: ACCEPTED (2026-10-26)

SPEC §1 v1.1 (views UI, long-tail tools, mutation gates), §6.2, §8.3, §15, §17 L15. Decisions:
[ADR-0031](adr/0031-v11-completion.md). PR: this branch (claude/happy-einstein-n8z4sd) against main.

Base check: main = 8ff2d56 (PR #20 = Run 12, PR #21 = releases/geomira.html). Run 12 is ACCEPTED
above; `git fetch --tags` brought `run-12` = 8ff2d56, so the add-only guard compares with it
("add-only: frozen tests compared with run-12"). On 8ff2d56 `pnpm install && pnpm verify` passed
locally (337 files, 2978 tests, exit 0). Run 11 (beta triage) and Run 9b's examples part stay
skipped by the maintainer's decision (no beta reports; docs/examples-source.md does not exist):
not a red base.

The latest nightly on main before this run (run 40176673374, schedule, 8ff2d56,
https://github.com/youseng/geomira/actions/runs/40176673374), each shard's report scored with
`scripts/mutation-summary.ts` (incremental reports; only in-scope mutants counted):

```
num mutation score: 87.58% (684 detected, 97 undetected; target 80%, gated from v1.1)
claims mutation score: 83.83% (1965 detected, 379 undetected; target 75%, gated from v1.1)
kernel-a mutation score: 85.42% (41 detected, 7 undetected; target 75%, gated from v1.1)
kernel-b mutation score: 100.00% (18 detected, 0 undetected; target 75%, gated from v1.1)
kernel-c mutation score: 99.02% (203 detected, 2 undetected; target 75%, gated from v1.1)
kernel-d mutation score: 99.46% (185 detected, 1 undetected; target 75%, gated from v1.1)
kernel-e mutation score: 98.88% (176 detected, 2 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.59% (241 detected, 1 undetected; target 75%, gated from v1.1)
kernel-g mutation score: 98.99% (196 detected, 2 undetected; target 75%, gated from v1.1)
kernel-h mutation score: 97.63% (329 detected, 8 undetected; target 75%, gated from v1.1)
kernel-i mutation score: 100.00% (82 detected, 0 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 100.00% (31 detected, 0 undetected; 2 mutants outside the shard not counted; target 75%, gated from v1.1)
kernel-k mutation score: 100.00% (180 detected, 0 undetected; target 75%, gated from v1.1)
```

## Done (each item → the test file that proves it)

1. **The six v1.1 tools** (ADR-0031 decisions 1–6), each with one compute<T>, its registry
   entry and argument symmetry, its degenerate cases as tests, L3 (all six are exact over Q:
   `L3 spiral_center: 2398 defined`, `isogonal: 2190`, `symmedian: 2150`, `pole: 2070`,
   `radical_center: 1666`, `arc: 2141`), a 'numeric' export mapping and generated docs
   (docs/tools.md, docs/language.md):
   - degenerate cases → `packages/kernel/test/helpers/degenerate-v11.ts` (spread into
     `degenerate.test.ts`);
   - properties (exact over Q, symmedians also in floats) →
     `packages/kernel/test/helpers/v11-properties.ts` (spread into `tools.property.test.ts`);
   - theorems (float and exact/Heronian) → `packages/kernel/test/theorems-v11.test.ts`:
     isogonal(H) = O, isogonal(I) = I, the tangents at B and C meet on the A-symmedian at the
     pole of BC, the spiral center lies on circles ABX and CDX (X = AC ∩ BD), the radical
     center of the circles on the sides as diameters is H, the midpoint of arc BAC lies on the
     external bisector at A;
   - symmetries (same key, same exact value or figure) → `construction-key.test.ts` (samples
     added); the arc's mirror equivariance → `packages/kernel/test/arcs.test.ts`.
2. **Arcs are honoured by the tools that put a point on a curve** (decision 7: intersect,
   other, on, tangent_point, tangent_from; the carrier circle elsewhere) →
   `packages/kernel/test/arcs.test.ts`, the arc cases of `helpers/degenerate-v11.ts`.
3. **Every exporter draws only the arc** (SVG, TikZ, Asymptote, the PNG plan; style card
   attributes; the mirror image) → `packages/export/test/arc-tool.test.ts`; the style card
   treats an arc as a curve → `apps/web/test/style-card-arc.test.ts`.
4. **Building a transformation alone** (the maintainer's note; decisions 9–10): "Transformation
   only" on Reflect, Rotate, Translate, Homothety and Spiral (`f = reflect(l)`, …), and Apply
   transformation → `packages/editor/test/maps-and-v11-tools.test.ts`,
   `apps/web/e2e/flows-maps.spec.ts`.
5. **GUI tools over the six kernel tools** (decision 11: ⇧K arc, ⇧Y symmedian, ⇧I isogonal,
   ⇧Z spiral center, ⇧X radical center, ⇧E pole; ⇧G apply; keys checked unique) →
   `packages/editor/test/maps-and-v11-tools.test.ts`.
6. **Views UI** (decisions 12–17: save, switch, cycle with `]` / `[`, rename, delete; each one
   document edit; the canvas follows a switch) → `packages/kernel/test/view-rename.test.ts`,
   `packages/editor/test/views-ui.test.ts`, `packages/editor/test/keymap-views.test.ts`,
   `apps/web/e2e/flows-views.spec.ts`; from file:// (the single file) with reload and share link
   → the test appended to `apps/web/e2e/file-url.spec.ts`.
7. **Mutation gates** (decisions 18–21): `scripts/mutation-summary.ts --gate` and the
   `mutation-gate` job of nightly.yml → `scripts/mutation-gate.test.ts`; the new tool files'
   shards → `scripts/mutation-shards-v11.test.ts`. Survivors killed by behaviour tests →
   `packages/num/test/mutation-kills.test.ts`, `packages/num/test/precondition-reasons.test.ts`,
   `packages/kernel/test/mutation-kills.test.ts`, `packages/kernel/test/arcs.test.ts`,
   `packages/claims/test/mutation-kills.test.ts`, `packages/claims/test/mutation-kills-sampler.test.ts`.
   The full run (dispatch with `full`, every shard from scratch) and its gate:

```
num mutation gate: 93.85% (733 detected, 48 undetected; threshold 80%): pass
kernel mutation gate: 98.27% (1932 detected, 34 undetected; threshold 75%): pass
claims mutation gate: 85.40% (2000 detected, 342 undetected; threshold 75%): pass
num mutation score: 93.85% (733 detected, 48 undetected; target 80%, gated from v1.1)
kernel-a mutation score: 97.44% (190 detected, 5 undetected; target 75%, gated from v1.1)
kernel-b mutation score: 94.95% (94 detected, 5 undetected; target 75%, gated from v1.1)
kernel-c mutation score: 95.13% (215 detected, 11 undetected; target 75%, gated from v1.1)
kernel-d mutation score: 99.00% (198 detected, 2 undetected; target 75%, gated from v1.1)
kernel-e mutation score: 98.88% (176 detected, 2 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.59% (241 detected, 1 undetected; target 75%, gated from v1.1)
kernel-g mutation score: 98.99% (196 detected, 2 undetected; target 75%, gated from v1.1)
kernel-i mutation score: 100.00% (82 detected, 0 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 96.77% (30 detected, 1 undetected; target 75%, gated from v1.1)
kernel-k mutation score: 100.00% (175 detected, 0 undetected; target 75%, gated from v1.1)
kernel-h mutation score: 98.53% (335 detected, 5 undetected; target 75%, gated from v1.1)
claims mutation score: 85.40% (2000 detected, 342 undetected; target 75%, gated from v1.1)
```

8. **Bug found and fixed** (by L1 when the registry grew): `ninepoint_circle` threw "division by
   zero" in FloatField for a tiny triangle far from the origin (the medial triangle's cross
   product recomputed from rounded midpoints rounded to 0) →
   `packages/kernel/test/ninepoint-tiny.test.ts` (fails before the fix).

## Not done

- Nothing of the run's three items. The Pages site still does not link to the single file;
  `releases/geomira.html` is not rebuilt (ADR-0030: the maintainer refreshes it on request).
- No constructive Asymptote mapping for the six tools (they export their coordinates;
  ADR-0031 Alternatives).

## Known bugs

None found besides item 8 (fixed). Unchanged: the open lists of docs/audit/2026-10-23.md §3.

Local only (this container): ESLint, Prettier and `pnpm rules` read the subagents' git
worktrees under `.claude/worktrees/` while they existed (ESLint ran out of memory, rules read a
directory as a file); after they were removed `pnpm verify` passes. Playwright needs the Chromium
build shim of Run 12 here; Firefox and WebKit run only in CI.

## Uncertain

- symmedian(A, B, C) is the symmedian LINE from A (the point is isogonal(centroid)); SPEC names
  the tool only. ADR-0031 decision 3 says why; the maintainer may prefer the point.
- arc(A, B, C) names the arc by a point on it (not arc(c, P, Q) counter-clockwise), to stay
  reflection-equivariant (L16). A glider on an arc is clamped at the nearer end; the far point
  where both ends are equally far is Undefined.
- Equivalent mutants judged by hand (not killed): in arc.ts, the `assertNever` message, `case -1`
  folded into the band case and `>` vs `>=` on a nonzero cross product (same results); in
  arc-range.ts, the two `assertNever` messages and the fast path for circles without arcs.
- The `mutation-gate` job uses actions/download-artifact@v8 (the full run above shows it works).

## Changed frozen tests

None modified (`add-only: frozen tests compared with run-12, 0 violation(s)`). Lines added to
frozen files: `packages/kernel/test/registry.test.ts` (six names), `degenerate.test.ts` (the
table's new entries), `construction-key.test.ts` (a third circle, five samples),
`tools.property.test.ts` (the spread), `packages/editor/test/exports.test.ts` (`./views`),
`apps/web/e2e/file-url.spec.ts` (one test).

## Acceptance command output

### Local (`pnpm verify`, on 006fb8b; later commits change only docs)

```
✔ no dependency violations found (653 modules, 3531 dependencies cruised)
ok   tolerance: 942 files scanned, 0 violation(s)
ok   file-length: 942 files scanned, 0 violation(s)
ok   test-count: 3154 tests, floor 2978, 0 violation(s)
ok   disabled-tests: 942 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-12, 0 violation(s)
ok   forbidden-words: 942 files scanned, 0 violation(s)
 Test Files  353 passed (353)
      Tests  3154 passed (3154)
Lines        : 98.27% ( 9482/9648 )
```

The test-count floor is now 3154. Playwright locally (Chromium): flows-maps 2, flows-views 1,
file-url (file-chromium) 5 passed.

### CI on GitHub

- ci https://github.com/youseng/geomira/actions/runs/40262200196 (2476118): success (verify,
  both builds, Playwright in Chromium, Firefox and WebKit).
- deploy https://github.com/youseng/geomira/actions/runs/40262200199 (2476118): success.
- tex https://github.com/youseng/geomira/actions/runs/40261615919 (006fb8b; 2476118 changes
  docs only): success.
- nightly, full mutation run with the gate: https://github.com/youseng/geomira/actions/runs/40262200358 (dispatch with `full`, 2476118): success; every shard from scratch (the longest, kernel-g, 46 min), the `mutation-gate` job passed with the report pasted under Done item 7 (num 93.85 %, kernel 98.27 %, claims 85.40 %, against 87.58 %, 85–100 % per shard and 83.83 % on main before).

The commit that marks this run ACCEPTED changes only docs/STATUS.md and docs/test-count.txt
(the raised floor); its own CI run is checked after the push.

## Requests

- Tag this run's merge as `run-13`, so the add-only guard freezes the new tests.
- Decide whether symmedian should also exist as the symmedian point (Uncertain above).

---

## Run 12: single-file offline build and PWA: ACCEPTED (2026-10-25)

SPEC §1 v1.1 and §16. Decisions: [ADR-0030](adr/0030-single-file-and-pwa.md).

Base check: main = eaf9d28 (PR #19 merged). Run 10 counts as accepted twice (its second audit is
the pre-beta review, PRs #17 and #18; see [docs/audit/2026-10-23.md](audit/2026-10-23.md) and the
sections below). **Run 11 (beta triage) is skipped by the maintainer's decision (2026-10-25):
there are no beta reports yet; this is not a red base.** Run 9b's examples part stays postponed
(docs/examples-source.md does not exist). On eaf9d28 `pnpm verify` passed locally (2932 tests),
and ci, deploy and nightly were green on GitHub (https://github.com/youseng/geomira/actions/runs/40164723583,
https://github.com/youseng/geomira/actions/runs/40164723589, https://github.com/youseng/geomira/actions/runs/40164723579).
The container's clone had no tags: `git fetch --tags` brought `run-10b`, which now points at
eaf9d28, so every test file of that commit is frozen; the add-only guard compares with it.

## Done (each item → the test file that proves it)

1. **Single-file build** (`pnpm build` → `apps/web/dist-single/index.html`, 856 kB, one file;
   CI uploads it as the artifact `geomira-single-file`). vite-plugin-singlefile inlines scripts
   and styles; the test worker is inlined (`?worker&inline` through `worker/spawn-inline.ts`);
   favicon as a data: URL, no manifest. → `apps/web/test/build-plugins.test.ts`;
   `apps/web/e2e/file-url.spec.ts` ("one file and nothing else": no request but the file and
   its data:/blob: URLs) in the projects file-chromium, file-firefox, file-webkit.
2. **Time-sliced fallback without workers** (≤ 16 ms; the page's budget is 8 ms): one slice loop
   for worker and page with a prediction of the next step; reports in their own tasks; fallback
   when there is no Worker, the constructor throws, or the worker fails or is silent before
   `ready`, with the jobs moved to the page. → `apps/web/test/slicer.test.ts`,
   `apps/web/test/host-fallback.test.ts`; e2e "without Web Workers the page runs the tests
   itself, with the same verdicts" in all three engines (`file-url.spec.ts`), and
   `apps/web/e2e/fallback-long-task.spec.ts` (Chromium trace from file:// without workers: every
   main-thread task ≤ 16 ms, no long task; CI measured a longest task of 8.3 ms).
3. **Playwright from file:// in Chromium, Firefox and WebKit**: open, draw (polygon tool),
   local test and the global test the assume line starts, export (SVG shown and downloaded,
   TikZ), share link opened in a new page → `apps/web/e2e/file-url.spec.ts` (4 tests × 3
   engines). In all three the tests ran in the inlined worker ("tests ran in: worker" for
   file-chromium, file-firefox and file-webkit in the deploy log below).
4. **Share link from a file** (bug found by item 3's design: Firefox's `location.origin` is
   "null" for file pages) → `apps/web/test/share-url.test.ts`, and the share test of
   `file-url.spec.ts`.
5. **PWA**: manifest and icons, a generated service worker (precache of every file of the build,
   content-hash version, navigations to index.html, old caches deleted), registration after load,
   offline after the first visit → `apps/web/test/service-worker.test.ts`,
   `apps/web/test/pwa.test.ts`, `apps/web/test/build-plugins.test.ts`,
   `apps/web/e2e/pwa.spec.ts` ("after the first visit the site opens and works offline": the
   test's own server stopped and the browser offline; reload, figure, local test in the cached
   worker, export, an unvisited address). Also passes under the Pages base path `/geomira/`
   (deploy's e2e).
6. **Version banner**: a new version waits; the banner names its build and this page's;
   Reload saves the figure and reloads into the new version; Later keeps the running one. Help's
   "About this copy" gives the build, offline status and where tests run; the debug report names
   the build. → `apps/web/test/pwa.test.ts`, `apps/web/test/about.test.ts`, `pwa.spec.ts` (banner,
   Reload, Later).
7. **The single file in the repository** (maintainer request after acceptance):
   `releases/geomira.html`, the build of 5f0ce3be (sha256 728059b7…4162), with
   `releases/README.md`; a snapshot, not checked against later code (ADR-0030 item 15).

## Not done

- Nothing of the run's four items. Run 13's scope (views UI, long-tail tools, mutation gates) is
  untouched.
- The Pages site does not link to the single file.

## Known bugs

None found in this run besides item 4 (fixed). Unchanged from earlier runs: the lists under
round 2 and the style card below.

Local only (this container): Playwright 1.56.1 expects Chromium build 1194, the container has
1243 (used through a path shim outside the repository; nothing was installed). On it the three
phone canvas baselines of `scene.spec.ts`, the pixel-ratio test of `flows-review.spec.ts` and the
drag-frame budget (app median 22 ms) fail, and fail identically on the unmodified base eaf9d28;
in CI (the reference) all pass.

## Uncertain

- The page's slice budget (8 ms) and the worker's start-up limit (5 s) are judgement calls. A
  slice can exceed the budget only by a single step longer than the recent ones (a figure whose
  one sample takes over 8 ms, i.e. far beyond SPEC §17's test budget of 7.5 ms per sample at 150
  objects).
- Whether every browser starts the inlined (blob:) worker from file:// depends on the browser's
  settings; Playwright's Chromium 141, Firefox 142 and WebKit 26 do. Where one refuses, the page
  runs the tests itself (tested in all three by removing `Worker`).
- The icons are rendered once from `public/icon.svg` with Chromium and committed as PNGs.

## Changed frozen tests

None. (`run-10b` = eaf9d28; `pnpm rules`: "add-only: frozen tests compared with run-10b, 0
violation(s)".) Not test files but configuration: `apps/web/playwright.config.ts` (new projects;
existing projects block service workers; `measure` matches only `long-task.spec`).

## Acceptance command output

### Local (`pnpm verify`, on b243645)

```
✔ no dependency violations found (630 modules, 3379 dependencies cruised)
ok   tolerance: 911 files scanned, 0 violation(s)
ok   file-length: 911 files scanned, 0 violation(s)
ok   test-count: 2978 tests, floor 2932, 0 violation(s)
ok   disabled-tests: 911 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-10b, 0 violation(s)
ok   forbidden-words: 911 files scanned, 0 violation(s)
 Test Files  337 passed (337)
      Tests  2978 passed (2978)
```

The test-count floor is now 2978. Playwright locally (Chromium only): file-chromium 4 passed,
pwa 3 passed (3 runs each; also under `GEOMIRA_BASE=/geomira/` with pages), measure-fallback 1
passed (longest task 10.1 ms alone).

### CI on GitHub (b243645)

- ci https://github.com/youseng/geomira/actions/runs/40167536605: `verify` success (typecheck,
  lint, depcruise, rules, 2978 tests), build of the site and the single file, artifact
  `geomira-single-file`, Playwright with Chromium, Firefox and WebKit: **111 passed** (file-chromium,
  file-firefox, file-webkit 4 each; pwa 3; measure: longest task 6.6 ms; measure-drag: app median
  6.35 ms; measure-fallback: longest task 8.3 ms without workers).
- deploy https://github.com/youseng/geomira/actions/runs/40167536602: build under `/geomira/`
  (manifest link and sw.js checked), the same 111 e2e tests passed under the base path; "tests ran
  in: worker" for file-chromium, file-firefox and file-webkit.
- tex https://github.com/youseng/geomira/actions/runs/40167536651 and nightly
  https://github.com/youseng/geomira/actions/runs/40167536671: success.

The commit that marks this run ACCEPTED changes only docs/STATUS.md and docs/test-count.txt
(the raised floor); its own CI run is checked after the push.

## Requests

- **vite-plugin-singlefile 2.3.3** (devDependency of apps/web, exact; released 2026-04-17; it
  depends on micromatch). Authorised by the maintainer for this run as a development dependency;
  it ships nothing at runtime.
- Tag this run's merge as `run-12` (Run 11 skipped), so the add-only guard freezes the new tests.
- Decide whether the Pages site should link to the single file, and whether
  `releases/geomira.html` should be refreshed at every run (it is a hand-made snapshot).

---

## Run 10, audit 2 of 2: ACCEPTED (2026-10-25)

The maintainer counts the pre-beta bug review (round 1, PR #17; round 2 and the style card,
PR #18) as Run 10's second audit. Report: [docs/audit/2026-10-23.md](audit/2026-10-23.md),
including the Run 10 prompt items it did not cover. The sections below give the details; CI was
green on both PRs (links there). Run 9b's examples part stays postponed: docs/examples-source.md
does not exist yet (the maintainer's choice, 2026-10-25).

Tags: `run-10b` points at 5c97751 (PR #16, before the review). For the add-only guard to freeze
the review's tests, the maintainer moves it to de3aaf2 (PR #18's merge):
`git tag -f run-10b de3aaf2 && git push -f origin run-10b`. Not done here: moving a pushed tag
needs a force-push.

## Done (each item → the test file that proves it)

- The audit report → [docs/audit/2026-10-23.md](audit/2026-10-23.md); every fix's test is listed
  in the round sections below.

## Not done

- The Run 10 prompt items listed in the report's §2 as not covered (the full STATUS-vs-CI check,
  the mutation survivors, three hunt items).

## Known bugs

As in the round sections below (round 2 "Not done" and "Known bugs").

## Uncertain

None new.

## Changed frozen tests

None (documentation only).

## Acceptance command output

No code changed; `pnpm verify` and CI on de3aaf2 are those of PR #18 (below).

## Requests

- Move the `run-10b` tag to de3aaf2 (above).
- Run 11 needs beta reports in `docs/beta-reports/*.txt`.

---

## Style card and repeated constructions (maintainer request, 2026-10-23): ACCEPTED (2026-10-23)

Two changes the maintainer asked for after round 2, on the same branch (PR #18). Decisions:
[ADR-0029](adr/0029-style-card-and-repeated-constructions.md).

## Done (each item → the test file that proves it)

1. **The Style tab is replaced by a Geomdraw-style card**: right-click (or long-press) an object
   on the canvas, or its row in the Objects panel; colour swatches and a custom colour, point
   size or line width, opacity, label (show + text), visible, and More (dash, z, label angle and
   distance, noimage); the canvas previews the draft; Write to script makes one edit, Reset
   returns to the default style. → `apps/web/test/style-draft.test.ts`, `card-place.test.ts`,
   `gestures-hold.test.ts`, `long-press.test.ts`, `apps/web/e2e/style-popover.spec.ts`
   (desktop and mobile), the frozen `flows-persist.spec.ts` (changed, below).
2. **Per-object opacity** (`[opacity=0.5]`), in the language, the scene, the canvas and every
   export; documents without it export byte-identically. → `packages/lang/test/opacity.test.ts`,
   `packages/editor/test/style-opacity.test.ts`, `packages/scene/test/opacity.test.ts`,
   `apps/web/test/render-opacity.test.ts`, `packages/export/test/opacity.test.ts`; fixture
   `tests/fixtures/export/opacity.geo` for tex.yml.
3. **No repeated constructions**: `line(B, A)` after `line(A, B)`, a circle through the same
   three points in another order, `midpoint(B, A)`, an intersection with its curves swapped, and
   the other symmetries of ADR-0029 item 10. GUI tools reuse the existing object and say so; the
   command bar refuses the repeat; the text panel warns. →
   `packages/kernel/test/construction-key.test.ts` (every symmetry: same key and same value or
   figure), `packages/editor/test/same-construction.test.ts`,
   `packages/lang/test/same-construction.test.ts`, `apps/web/test/same-construction-web.test.ts`.

## Not done

- A repeat written in the text is a warning, not an error (ADR-0029 item 13: frozen language
  laws and an export fixture with deliberate repeats; older files must stay editable).
- Symmetries not declared yet: `angle(A, B, C) = angle(C, B, A)`, `area` of points,
  `other(a, b, P)`, `mark_segment`. Repeats nested inside another call are found only for
  symmetries that keep the value (`midpoint`, centres, …), not for lines or circles in another
  order.
- ADR-0009's GRAMMAR comment on style keys does not list `opacity` (docs/language.md does).

## Known bugs

As in round 2 below (rotate by a literal angle under mirroring; selector filters on an exact
boundary), and the low items of the list given to the maintainer: `pnpm rules` without tags,
the unnamed "together repairs every failure" wording, free points 0.3 apart, the typed `+90`,
multi-object delete, one history entry per keystroke in number fields (the card's sliders write
once, at Write to script), no delete on phones, no layer opacity control, the `evaluateFrom`
comment.

## Uncertain

- The card's ranges (point size 1–7, line width 0.4–5) and the 500 ms long-press are
  judgement calls.
- Commit 19f0bbd deletes StylePanel.tsx before 078ef00 adds the card: apps/web does not build at
  that one commit.

## Changed frozen tests

Compared with `run-10b`, under [ADR-0029](adr/0029-style-card-and-repeated-constructions.md):
`apps/web/e2e/flows-persist.spec.ts`, the Style-tab steps of one test now use the card (3 lines
changed or removed, 2 added; commit a8f76ea). Added lines only: `packages/kernel/test/exports.test.ts`,
`packages/lang/test/exports.test.ts`, `packages/lang/test/helpers/gen-doc.ts`,
`packages/editor/test/helpers/fuzz-commands.ts`.

## Acceptance command output

### Local (`pnpm verify`)

```
✔ no dependency violations found (620 modules, 3354 dependencies cruised)
ok   tolerance: 883 files scanned, 0 violation(s)
ok   file-length: 883 files scanned, 0 violation(s)
ok   test-count: 2932 tests, floor 2771, 0 violation(s)
ok   disabled-tests: 883 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-10b, 0 violation(s)
ok   forbidden-words: 883 files scanned, 0 violation(s)
 Test Files  330 passed (330)
      Tests  2932 passed (2932)
```

The test-count floor is now 2932. Playwright (the card fixer's worktree): 92 passed, 3 failed,
the phone canvas baselines of `scene.spec.ts`, which fail the same way on the unmodified base
in this container.

### CI on GitHub (38d4bc8, PR #18)

- ci https://github.com/youseng/geomira/actions/runs/39978413556 and
  https://github.com/youseng/geomira/actions/runs/39978406176: `verify` (with `pnpm e2e`)
  success.
- tex https://github.com/youseng/geomira/actions/runs/39978413656: `compile` success (the new
  `big-arcs.geo`, `dashed-polygons.geo` and `opacity.geo` fixtures included).
- deploy https://github.com/youseng/geomira/actions/runs/39978406286: build success.

On 8adae1c the e2e test "a label typed in the style card is one edit" failed once in CI: it read
the text panel once, before the panel showed the edit (reproduced locally, 2 of 15). 38d4bc8
makes its three reads wait (`expectLines`); 30 of 30 pass. The commit that marks these sections
ACCEPTED changes only docs/STATUS.md.

## Requests

- Confirm the card's behaviour (draft + Write to script; closing discards) and whether a repeat
  in the text should become an error (it would need the frozen tests above changed).

---

## Pre-beta review, round 2: the medium bugs (maintainer request, 2026-10-23): ACCEPTED (2026-10-23)

After round 1 (below), the maintainer asked for every medium bug to be found, then for all of
them to be fixed. Six reviews (kernel, claims, lang, scene and export, editor, web) found about
thirty new defects, each reproduced by a script; with the ten medium bugs round 1 left open,
they were fixed by six parallel fixers, one area each, merged here. Every fix is its own
commit whose new test failed before it. Decisions: [ADR-0028](adr/0028-pre-beta-review-round-2.md).

Base check: main = 36851f9 (PR #17 merged; round 1's CI green, links below).

## Done (each item → the test file that proves it)

Test files are under the package's `test/` folder unless a path is given.

- **Lang** (ADR-0028 items 1–6): `a/2/3` is (a/2)/3 (high: silently wrong arithmetic) →
  `division-chain.test.ts`; `triangle ABC <type>` on existing points has the type →
  `triangle-existing.test.ts`; `length`/`distance` equalities are the length claim, other
  non-point `x = y` claims warn → `claim-equal-kinds.test.ts`,
  `packages/claims/test/check-arg-kinds.test.ts`; `dist(AB)`, `angle(ABC)` in claims and
  assumptions → `notation-spread.test.ts`; hints → `hints-operators.test.ts`; `circle(O, AB)`
  warns → `circle-run-warning.test.ts`; a line with an error applies nothing →
  `no-partial-lines.test.ts`; BOM → `bom.test.ts`; comment CRs, negation depth, non-BMP
  characters, the `@version` comment, a triangle line's comments → `comment-cr`,
  `negation-depth`, `non-bmp`, `migrate-version-comment`, `triangle-comments` (`.test.ts`).
- **Claims** (items 7–11): the random similarity only for figures it maps →
  `sampler-frame.test.ts` (∠BHC + ∠A = 180° with C = (2, 2√3) and `on(P, circle(O, 5))` now
  HOLD); invalid and rejected counts in verdicts → `verdict-invalid-counts.test.ts`,
  `verdict-rejected-counts.test.ts`; undefined figures in the flip test →
  `laws/l16-undefined.test.ts`; no probe names → `probe-name.test.ts`; mirroring named →
  `mirror-acceptance.test.ts`; badge and local test agree → `current-figure-seed.test.ts`;
  the (u : v) floor step → `noise-floor-stereo.test.ts`.
- **Kernel** (items 12–16): images of lines are lines → `image-kinds.test.ts`; computed gliders
  are not draggable → `drag-computed.test.ts` (kernel and editor); rule transformations →
  `rule-transform-kind.test.ts`; inverse range → `inverse-range.test.ts`; image order after a
  move → `image-placement-move.test.ts`.
- **Scene and export** (items 17–21): a tangency click builds the intersection →
  `packages/scene/test/hit-tangency.test.ts`, `packages/editor/test/point-tangency.test.ts`;
  points near a text → `hit-text-handle.test.ts`, `packages/editor/test/point-near-text.test.ts`;
  undrawable warnings and polygons → `undrawable-warnings.test.ts`,
  `packages/scene/test/placement-polygon.test.ts`; Asymptote curve accuracy →
  `asy-circle-accuracy.test.ts`, `arc-bezier.test.ts`; large TikZ arcs → `tikz-big-arc.test.ts`;
  segment-mark label → `segment-mark-label.test.ts`; text handle not exported →
  `text-handle.test.ts`; dashed polygons in Asymptote → `asy-dashed-polygon.test.ts`; PNG pHYs
  → `png-phys-order.test.ts`. New tex.yml fixtures: `big-arcs.geo`, `dashed-polygons.geo`.
- **Editor** (items 23–24): `claim-tool-repeats`, `claim-tool-order`, `glider-sides`,
  `glider-on-point`, `created-pick-refused`, `intersection-lines`, `tangent-coincidence`,
  `debug-log`, `keymap-backspace`, `share-percent`, `hidden-side-reuse`,
  `drag-text-scaled-image`, `drag-cancel-history`, `locked-layers-move-in`,
  `command-directives`, `tool-value-kept` (`.test.ts`).
- **Web and autosave** (items 22, 25–28): `packages/editor/test/autosave-example.test.ts`,
  `autosave-examples`, `autosave-flush`, `autosave-notify`, `examples-keys`,
  `test-runs-regime-docs`, `open-sample-fit`, `shortcut-targets`, `notice-refusal`,
  `gestures-escape`, `wheel-zoom`, `pixel-ratio`, `objects-pick` (`.test.ts`), and the new
  Playwright specs `flows-keyboard.spec.ts`, `flows-review.spec.ts`,
  `drawer-notice-mobile.spec.ts`.

## Not done

Kept because frozen tests pin the current behaviour (ADR-0028, Consequences):

- the intersection tool on `line(A, B)` and `line(A, C)` still builds a point on A
  (`packages/editor/test/machine.test.ts:238`, `geomdraw-tools.test.ts:215`);
- a cancelled drag restores the undo history exactly but still clears redo (the fuzz model);
- the debug log still keeps UI edits (they now leave first);
- the local verdict line omits rejected counts (`verdict-line-exact.test.ts`);
- a non-point `x = y` claim is a warning, not an error;
- label placement falls back to the first direction when every direction collides (Run 8b
  note C, `packages/scene/test/label-collision.test.ts:94`); a least-overlap version is ready if
  the maintainer wants it changed.

## Known bugs

- `rotate(X, O, θ)` with a literal θ is not equivariant under the global test's mirroring: with
  `assume` lines, a claim whose failures come from that orientation reads
  CONFIGURATION-DEPENDENT, not ORIENTATION-DEPENDENT (SPEC §10.5 lists only selectors as
  orientation-dependent).
- Selector filters (`same_side`, `between`, `on_arc`) give "ambiguous" when a candidate lies
  exactly on the dividing line, even when the other candidate decides (SPEC §7 as written).

## Uncertain

- TikZ arcs below 4000 bp may carry pgf's quarter-circle Bézier error (up to 2.7·10⁻⁴·r,
  about 0.05 px at 200 px); not checked (no TeX in this container).
- The new Asymptote syntax (explicit `..controls..` pieces, the per-edge `for` loop) was
  reviewed by hand only; tex.yml compiles it through the new fixtures.
- Decisions to confirm: ADR-0028 items 3 (warning, not error), 7 (the conservative similarity
  rule), 13 (computed gliders refused rather than moving their param), 15 (the inverse range),
  17 (0.5 px tangency) and 22 (the `example` origin).
- No mathematical fact or contest problem was used.

## Changed frozen tests

Compared with `run-10b`, under [ADR-0028](adr/0028-pre-beta-review-round-2.md):

- `packages/export/test/png-utf8.test.ts`, four lines (commit 2c0f4f1): the chunk order was
  the bug.
- `packages/export/test/__snapshots__/fixture-display/{snippet.tikz.tex,standalone.tex,standalone.asy,aops.asy}`,
  six deleted lines each (commit 8ad0bec): the text handle's speck.

## Acceptance command output

### Local, merged branch (`pnpm verify`)

```
✔ no dependency violations found (605 modules, 3270 dependencies cruised)
ok   tolerance: 859 files scanned, 0 violation(s)
ok   file-length: 859 files scanned, 0 violation(s)
ok   test-count: 2771 tests, floor 2471, 0 violation(s)
ok   disabled-tests: 859 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-10b, 0 violation(s)
ok   forbidden-words: 859 files scanned, 0 violation(s)
 Test Files  317 passed (317)
      Tests  2771 passed (2771)
```

The test-count floor is now 2771. Playwright (web fixer's worktree, desktop and mobile): 77
passed and 3 failed, the three phone canvas baselines of `scene.spec.ts`, which fail the same way
on the unmodified main build in this container (label fonts; CI is the reference). CI: green
on PR #18 (links in the section above).

## Requests

- Confirm the decisions under Uncertain, and say which items under Not done should change their
  frozen tests.
- No runtime dependency was added.

---

## Pre-beta bug review (maintainer request, 2026-10-22): ACCEPTED (2026-10-23)

The maintainer asked for a comprehensive bug review before the beta, then for the most
serious findings to be fixed. The review covered every package and apps/web (seven parallel
reviews, each finding reproduced by a script); the eight findings that break "nothing silently
wrong" or crash the page are fixed here, each with a test that failed before its fix, in the
same commit. Decisions: [ADR-0027](adr/0027-pre-beta-review-fixes.md).

Base check: main = 5c97751 (PR #16 merged). `pnpm install && pnpm verify` on it: green, 2443
tests (the add-only guard needs the `run-*` tags; this container's clone had none until
`git fetch --tags`, see Known bugs).

## Done (each item → the test file that proves it)

1. **False undirected angle claims at the ends of θ's range** (ADR-0027 item 1):
   `angle(A, B, M) − angle(A, M, B) = 180` held over Q when the difference is −180°; sums of 0°
   and 360° likewise. → `packages/claims/test/angle-wrap.test.ts`.
2. **Claims in small figures judged relative to the figure** (item 2): a circle 2·10⁻⁶ of its
   radius off tangency held in a figure of size 0.01 and was false at size 1.
   → `packages/claims/test/small-figure-claims.test.ts`.
3. **Circles that nearly coincide** (item 3): `intersect(circle(A, B, C), circle(A, B, D))`
   with D 10⁻⁷ above C returned the common centre, on neither circle.
   → `packages/kernel/test/circles-nearly-coincide.test.ts`, a new degenerate case of
   `intersect` (`packages/kernel/test/degenerate.test.ts`, docs/tools.md regenerated).
4. **Drag-end rounding flipping a dependent** (item 4): rounding Q across l flipped
   `same_side(Q, l)` and X jumped 300 px. → `packages/editor/test/drag-rounding-dependents.test.ts`.
5. **The tangent tool's other(Q)** (item 5): a point at a touch point by coincidence was
   written as other(Q); the tangent became Undefined after any drag.
   → `packages/editor/test/choice-tangent-other.test.ts`.
6. **Asymptote near tangencies** (item 6): gm_lc / gm_cc ignored the kernel's band; a near
   tangency was exported 1.1·10⁻⁴ of the scale off. → `packages/export/test/asy-near-tangent.test.ts`,
   fixture `tests/fixtures/export/near-tangent.geo` (tex.yml compiles and checks it).
7. **A verdict shown on another claim after undo**: undo rolls back the id counter, so a new
   claim reused the undone claim's id and showed its "Holds … 200 true".
   → `apps/web/test/test-runs-claim-identity.test.ts`; confirmed in the built page with
   Playwright (the new claim's card has no verdict).
8. **Blank page with blocked storage**: reading `localStorage` throws when site data is
   blocked, and readSlots did it outside its try/catch. → `apps/web/test/persist-blocked.test.ts`;
   confirmed in the built page (an init script making the getter throw: the page renders).

## Not done

The review's other findings, not fixed in this round (each reproduced, see Known bugs).

## Known bugs

Medium:

- **The HOLDS text hides invalid figures** (`packages/claims/src/verdict.ts:196-199`,
  `:238-239`): HOLDS needs t ≥ N/2 and f = 0, and the text prints `t/valid`, so 100 true and
  100 undefined reads "100/100"; in a global run, orientation choices that make mirrored figures
  undefined (not false) give HOLDS ACROSS instead of ORIENTATION-DEPENDENT (L16).
- **Lines with an error are partly applied** (`packages/lang/src/build-defs.ts:194-209`,
  `build-geomdraw.ts:31-33`, `:117-121`; ADR-0009 decision 14): `triangle AAB` reports "the
  name A is already used" and still adds A, B and `polygon(A, A, B)`; `points A B` with A
  existing still adds B; `X, X = intersect(l, w)` still adds X.
- **Curves not drawable at the zoom are missing from exports without a warning**
  (`packages/export/src/{tikz,asy,svg,formats}.ts`; ADR-0023): `@viewport 0 0 20`,
  `O = (0, 1e16)`, `c = circle(O, (0, 0))`: `c` is listed undrawable, absent from the file,
  no warning. Polygon edges skip the check (`packages/scene/src/display.ts:86-96`).
- **A derived layer's transform can stop being one** (`packages/kernel/src/doc-edit.ts:272-285`;
  ADR-0007 decision 11): `s = homothety(O, 2)`, `t = s`, a layer image(t, main), then
  redefine `s` as a point: accepted, every image Undefined.
- **Autosave loses the last edit when another figure opens within 200 ms**
  (`apps/web/src/hooks.ts:84-97`): the pending save is cancelled, and nothing saves on pagehide.
- **Escape during a drag** (`apps/web/src/page.ts:115`, `gestures.ts:294,328`): the gesture
  keeps sending moves; notices "dragMove without a drag in progress".
- **TikZ arcs of screen radius about 21,800–32,768 px** exceed TeX's \maxdimen
  (`packages/export/src/tikz.ts:327`; inferred, not compiled here).
- **PNG pHYs after IDAT** (`packages/export/src/png.ts:113-119`): libpng readers ignore the dpi.
- **Trackpad pinch zooms the page too** (`apps/web/src/Board.tsx:193-200`, a passive wheel
  listener; not reproduced on a Mac here).
- **A UTF-8 BOM drops the first statement** (`packages/lang/src/parse.ts:31-34`).

Low: a hidden side segment is duplicated by a side click (`packages/editor/src/machine.ts:210`);
a text dragged through a scaled image is stored unrounded (`drag-edit.ts:62`); dragCancel with
a full history (500) loses the oldest entry (`drag-edit.ts:80`); a segment mark's label sits on
its first tick (`packages/scene/src/labels.ts:128`); `inverse` of a map with |a| ≈ 10⁻¹⁶⁰ is
Inexact (`packages/kernel/src/similarity.ts:114-120`); 50 nested negations print text that
does not re-parse (`packages/lang/src/parse-expr.ts:98`); a comment ending in `\r` breaks P2
(`parse.ts:33`); a migration would drop the `@version` line's comment (`migrate.ts:38`, latent);
non-BMP characters give two broken diagnostics (`lexer.ts:160`); the badge and the local test
use different seeds for the current figure (`packages/claims/src/job.ts:198`); the floor step
of `on(c, u, v)` is not normalised (`rungs.ts`, the perturbation); the canvas is not
re-rendered on a pixel-density change (`Board.tsx:41`); a refused pick in the Objects panel
shows no reason (`ObjectsPanel.tsx:31`); without the `run-*` tags (a clone without
`--tags`), `pnpm rules` reports "no run-* tag yet: nothing frozen" and passes instead of failing.

Local environment (as before): `sampler-local-10sigma.test.ts` can time out under coverage load.

## Uncertain

- **ADR-0027 item 2 changes what ADR-0017 kept absolute**: the numeric rung now judges claims
  in figures smaller than 1 as the same figure at size 1. Confirm.
- **DEPENDENT_PX = 1** (ADR-0027 item 4) is a judgement: dependents may move up to 1 px when
  the dragged point is rounded (0.1 px); a larger move or any change of kind keeps the exact
  coordinates.
- The review's open questions: an existing object can be moved INTO a locked layer by
  `setLayers` (ADR-0020's text names only new objects); free points from separate `point()`
  statements can land 0.3 apart; a typed rotate/homothety number is reset by a tool switch
  (ADR-0024 says it is kept).
- No mathematical fact or contest problem was used.

## Changed frozen tests

Compared with `run-10b`.

- **Modified under [ADR-0027](adr/0027-pre-beta-review-fixes.md)** (commit d8a77fa): the golden
  Asymptote snapshots that contain gm_lc / gm_cc, `packages/export/test/__snapshots__/`
  `{incenter-excenter,miquel,fixture-constructions}/{standalone,aops}.asy`: the helper text
  only (the band line and the banded `h`), no coordinate.
- **Added lines only**: `packages/kernel/test/degenerate.test.ts` (one import, one spread of
  the new case).

## Acceptance command output

### Local, d924239 (`pnpm verify`)

```
✔ no dependency violations found (536 modules, 3006 dependencies cruised)
ok   tolerance: 771 files scanned, 0 violation(s)
ok   file-length: 771 files scanned, 0 violation(s)
ok   test-count: 2471 tests, floor 2443, 0 violation(s)
ok   disabled-tests: 771 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-10b, 0 violation(s)
ok   forbidden-words: 771 files scanned, 0 violation(s)
 Test Files  247 passed (247)
      Tests  2471 passed (2471)
```

The test-count floor is now 2471. Playwright was not run locally; the built page was driven
with Playwright for items 7 and 8 only.

### CI on GitHub (1ce2069, PR #17, merged as 36851f9)

- ci https://github.com/youseng/geomira/actions/runs/39872534574 and
  https://github.com/youseng/geomira/actions/runs/39872579401: `verify` success.
- tex https://github.com/youseng/geomira/actions/runs/39872534595 and
  https://github.com/youseng/geomira/actions/runs/39872579324: `compile` success (the new
  `near-tangent.geo` fixture included).
- deploy https://github.com/youseng/geomira/actions/runs/39872535045: build success.

This section's Known bugs were fixed by the round below, except those it lists.

## Requests

- Decisions above (Uncertain), and which Known bugs to fix before the beta.
- No runtime dependency was added.

---

## Geomdraw-style tools and script (maintainer request, 2026-10-22): ACCEPTED (2026-10-22)

A request from the maintainer between Run 10 and Run 11, not a numbered run: make Geomira's
tools, UI and constructions work like their earlier Geomdraw (order-free clicks, both tangents,
a script where `points A B C`, `ABC` and `X, Y = intersect(…)` just work), with Geomira's
engine underneath. Decisions: [ADR-0024](adr/0024-geomdraw-tool-interaction.md) (GUI tools)
and [ADR-0025](adr/0025-geomdraw-notation.md) (text). No kernel, claims, scene-builder or export
behaviour changed: every tool and every short form builds what the language already writes,
and the printed text is ADR-0009's canonical text.

Base check: Run 10 is ACCEPTED (main = 0bb2f26, tag `run-10a`). `pnpm install && pnpm verify`
on 0bb2f26: green except one test that timed out under the coverage run's load
(`sampler-local-10sigma.test.ts`, "four points on a circle", 6.6 s against vitest's 5 s); the
same file passes alone (10/10 in 15 s). CI was green on 0199115 (Run 10's last code commit).

## Done (each item → the test file that proves it)

1. **Order-free picks** (ADR-0024 item 1): parallel, perpendicular, foot, tangent, polar, power
   and second intersection take their picks in either order; the call is written in step order.
   → `packages/editor/test/geomdraw-tools.test.ts` ("order-free tools"),
   `apps/web/e2e/flows-geomdraw.spec.ts` (a perpendicular, side first).
2. **Both tangents from an outside point**, one history entry, each with the GUI selector
   choice (e.g. `on_arc(A, B, C)` / `on_arc(A, B, not C)`), keeping their sides when P is
   dragged; on the circle the one tangent; inside refused (item 2).
   → `geomdraw-tools.test.ts`, `flows-geomdraw.spec.ts`, `machine.test.ts` (changed, below).
3. **Every new intersection** of two curves in one entry; an existing common point makes the
   other `other(P)` (item 3). → `geomdraw-tools.test.ts`, `machine.test.ts` (changed, below).
4. **13 new GUI tools** over existing kernel tools, with Geomdraw's icons: second
   intersection, external bisector, polar, radical axis, circle (center, radius), circle on a
   diameter, rotate, translate, homothety, spiral similarity, ratio, area, power (item 4).
   → `packages/editor/test/geomdraw-tools-more.test.ts`; the model-based fuzz runs them all
   (`packages/editor/test/laws/fuzz.test.ts`, unchanged); `apps/web/test/design.test.tsx`
   (every tool has an icon, unchanged).
5. **Typed numbers** for rotate, homothety and the radius, in the tool's hint box (item 5).
   → `geomdraw-tools-more.test.ts`, `flows-geomdraw.spec.ts` (rotate by 90).
6. **Keys after Geomdraw** (H parallel, J perpendicular, K circle through 3 points, D diameter
   circle, X reflect, R rotate, Z homothety, E second intersection, A angle, Q distance; Shift
   letters for the rest; item 6). → `geomdraw-tools-more.test.ts` ("keys and groups").
7. **Polygon sides are lines to click**: a click on a triangle's side where a line is wanted
   makes `segment(A, B)` and picks it; a point clicked on a side is a glider on it (item 8).
   → `packages/editor/test/polygon-sides.test.ts`, `flows-geomdraw.spec.ts`.
8. **Live preview** (Geomdraw's rubber band) of what the tool would build at the mouse
   (item 9). → `packages/editor/test/preview.test.ts`; seen in the page (dashed blue).
9. **Status line from data** ("Perpendicular: point and line, in either order", item 7).
   → `flows-geomdraw.spec.ts`.
10. **The text language reads Geomdraw's notation** (ADR-0025): `point A`, `points A B C`,
    `A = point()`; `triangle ABC acute` and on existing points; glued names (`AB` line,
    `ABC` circle, `ABCD` polygon, spread into points where the call takes points:
    `midpoint(BC)`, `circumcenter(ABC)`, `ratio(AB, AC)`); `X, Y = intersect(…)` and
    `t1, t2 = tangents(P, ω)`; `@red @dashed @thick …`; `Midpoint(…)`, `Triangle ABC`;
    Geomdraw's tool names; claims `A, B, C collinear`, `ABCD cyclic`, `AB ⟂ CD`, `AB ∥ CD`,
    `P on ω`, `ω tangent γ`. Each is read as canonical statements; nothing is printed in these
    forms, so P1–P3 are untouched (each test re-parses the printed result).
    → `packages/lang/test/geomdraw-notation.test.ts` (47 tests), `flows-geomdraw.spec.ts`
    (command bar and claim box); the language laws `packages/lang/test/laws/*` (unchanged).
11. **Docs**: docs/language.md gains a generated section whose "read as" column is produced by
    the parser; ADR-0025 carries the additions' grammar verbatim (checked by a test).
    → `packages/lang/test/docs.test.ts` (unchanged, staleness), `geomdraw-notation.test.ts`.

12. **Review before merge (the maintainer's request).** Every new and changed tool was driven
    through realistic and degenerate clicks (wrong kinds, repeated points, non-numbers,
    zero and negative values, points off the curves). Two defects were fixed: the spiral
    similarity refused a repeated point, so the spiral about A taking B to C
    (`spiral(X, A, B, A, C)`) could not be clicked; and a refused pick named the internal pick
    kind ("click a figure"). → `packages/editor/test/new-tools-review.test.ts`.
13. **Undefined objects in exports** ([ADR-0026](adr/0026-undefined-objects-in-exports.md)):
    no coordinates are invented for them; every format lists each one with its reason (the
    Export dialog, and `% Warning:` / `// Warning:` lines in TikZ and Asymptote). Defined
    objects Asymptote cannot construct keep their coordinates (`// numeric`).
    → `packages/export/test/undefined-objects.test.ts`.

## Not done

- **The text cannot write semantic selectors** for `X, Y = intersect(…)`: it writes
  `along(±)` / `orient(±)` (SPEC §7's low-level selectors, never an index). The GUI writes
  semantic ones (it evaluates the figure); in the text, the claims tester reports when a
  claim depends on the choice (ORIENTATION-DEPENDENT).
- **The glider tool (G)** still takes only lines and circles; the point tool and every other
  tool accept a polygon's side.
- **No preview on touch screens** (there is no hover); none during a drag.
- Geomdraw's analysis features (What's special?, the bash assistant, inversion and projective
  views, the solution editor, the problem library) are Phase 2 in SPEC §1 and were not touched.

## Known bugs

None known. Two local-environment notes (not bugs of this work, both reproduced on the base):

- `sampler-local-10sigma.test.ts` times out (6–6.6 s > 5 s) in the full coverage run in this
  container, on 0bb2f26 and on this branch; it passes alone.
- The drag-frame measurement (`drag-frame.spec.ts`, budget 8 ms) gives 8.9–9.9 ms on 0bb2f26 and
  8.0–10.1 ms on this branch in this container (four runs each, alternated); Run 10 measured
  about 3.5 ms in CI. CI is the reference.

## Uncertain

- **Keys.** Geomdraw's letters replace Geomira's for the tools both have (parallel H instead
  of A, perpendicular J instead of K, …): my reading of "make it look like Geomdraw". Say if
  Geomira's old letters should stay.
- **Style words**: `@thick` is width 2.5 and `@thin` 1 (Geomira's default stroke is 1.5;
  Geomdraw used 1.7 and 0.7 against its own default); `@bold` and `@hide` were not added.
- **`triangle ABC` on existing points** adds the type's `assume` lines even when the current
  figure does not satisfy them (the tester then rejects samples, as for any hypothesis).
- No mathematical fact or contest problem was used.

## Changed frozen tests

Compared with `run-10a` (`pnpm rules`: `add-only: frozen tests compared with run-10a, 0
violation(s)`).

- **Modified under [ADR-0024](adr/0024-geomdraw-tool-interaction.md)** (commit 0afb9bd):
  `packages/editor/test/machine.test.ts`, two tests whose assertions were the removed
  click-to-choose interaction. 10 lines removed, 6 added (ADR-0024 item 11 lists them); the test
  that checked `E = intersect(l, c, opposite_side(B, m))` still checks it, and now also
  `F = intersect(l, c, same_side(B, m))`.
- **Modified under [ADR-0025](adr/0025-geomdraw-notation.md)** (commit e6b591b):
  `apps/web/e2e/flows-design.spec.ts`, one line: the claim box's refused example becomes
  `O, G, H are collinear` (ADR-0025 reads `O, G, H collinear` as a claim).
- **Added lines only**: `packages/editor/test/exports.test.ts` (the `./prompt` and `./preview`
  subpaths).
- **Baselines** (not test code): `main-desktop`, `claims-desktop` and `main-phone` regenerated
  for the larger palette, with Inter hidden by fontconfig as on CI (Run 9b's method).

## Acceptance command output

### Local, 8c5c8d0 (`pnpm verify`)

```
✔ no dependency violations found (525 modules, 2958 dependencies cruised)
ok   tolerance: 754 files scanned, 0 violation(s)
ok   file-length: 754 files scanned, 0 violation(s)
ok   test-count: 2433 tests, floor 2341, 0 violation(s)
ok   disabled-tests: 754 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-10a, 0 violation(s)
ok   forbidden-words: 754 files scanned, 0 violation(s)
 Test Files  1 failed | 236 passed (237)
      Tests  1 failed | 2432 passed (2433)
```

The one failure is the timeout above (`sampler-local-10sigma.test.ts`), the same as on the
base; alone: `Test Files 1 passed (1), Tests 10 passed (10)`. The test-count floor is now 2433.

### Playwright, local (`pnpm build`, then the desktop and mobile projects, Inter hidden)

62 passed and 4 failed on 8c5c8d0: the three phone canvas baselines of `scene.spec.ts` (CI's
renders; they differ in this container, as in Run 9b and Run 10) and the claim-box flow, whose
frozen example the commit e6b591b changes under ADR-0025. On e6b591b: `flows-design.spec.ts`
and `flows-geomdraw.spec.ts` 13 passed; the long-task measurement passed; the drag frame as
above.

### Local, 146c6e9 (the review before merge, `pnpm verify`)

```
ok   test-count: 2443 tests, floor 2433, 0 violation(s)
ok   add-only: frozen tests compared with run-10a, 0 violation(s)
 Test Files  1 failed | 238 passed (239)
      Tests  1 failed | 2442 passed (2443)
```

The one failure is again the local timeout of `sampler-local-10sigma.test.ts`. The test-count
floor is now 2443.

### CI on GitHub (a5529ae, PR #16)

- ci **https://github.com/youseng/geomira/actions/runs/39772882094 success**: `pnpm verify`,
  `pnpm build` and `pnpm e2e`, `72 passed (42.1s)`, the three phone canvas baselines and the
  four `flows-geomdraw.spec.ts` flows included. Measurements there: full UI drag frame
  `"app":{"frames":120,"median":3.55,"p95":5.72,"max":11.09}` (budget 8 ms); main thread during
  a test `"maxTask":2.6` (budget 16 ms); frame time at 300 objects, desktop drag median 2.70 ms,
  mobile 3.40 ms.
- tex **https://github.com/youseng/geomira/actions/runs/39772882066 success**.
- deploy https://github.com/youseng/geomira/actions/runs/39772835007: build success; deploy and
  smoke skipped (they run on main only).

The commit that marks this section ACCEPTED changes only docs/STATUS.md.

## Requests

- **Keys and style-word widths**: confirm or change (Uncertain).
- No runtime dependency was added.

---

## Run 10: ACCEPTED (2026-10-22)

Audit 1 of 2. The full report is [docs/audit/2026-10-22.md](audit/2026-10-22.md).

Base check: Run 9b was ACCEPTED (tag `run-9b` = a0e99f2). `pnpm install && pnpm verify` was
green locally on it, and CI was green on it (ci 39615104610, deploy 39615104712, tex
39615115526; re-checked against GitHub).

What the run did:

- **Bugs.** 19 real bugs found and fixed, each with a failing test first, in the same commit.
- **Tests for clean hunt items.** Four test files cover the hunt items where no bug was found.
- **Claims mutation (note A).** The score rose from 74.24% (the latest nightly) to **82.40% on
  cc94fad**, measured by a local incremental run.
- **Samplers (note B).** The samplers were audited line by line against SPEC §10.4, and the
  statistical test of note B was added.
- **ADRs.** Two new: [ADR-0017](adr/0017-sampler-figure-size.md) and
  [ADR-0018](adr/0018-share-link-checksum-and-limits.md).
- **The maintainer's decisions, implemented in the same PR.** Each has its tests first and its
  own ADR:
  - P1: [ADR-0019](adr/0019-compose-never-collapses.md);
  - P3: [ADR-0020](adr/0020-locked-layers.md);
  - P4: [ADR-0021](adr/0021-add-only-covers-helpers.md);
  - P5: [ADR-0022](adr/0022-nightly-on-main.md);
  - W10: [ADR-0023](adr/0023-not-drawable-at-this-zoom.md).

  P2 (the chirality of rotated lines) is left to audit 2, as decided.

## Done (each item → the test file that proves it)

1. **STATUS.md checked against the code, the tests and CI (item 1).**
   - All 259 test paths it names exist; one is pasted output from before a rename.
   - All 145 run ids it cites exist, with the conclusions it states.
   - Discrepancies are listed in the report's §1. The main one: note A's "73.21%" was Run 7's
     score; the latest nightly said 74.24%.
2. **Mechanical checks (item 2).** `pnpm rules`, depcruise and the greps are clean. Every one of the
   64 tools has degenerate tests, an L3 comparison, docs and an export mapping. The add-only history
   is judged in report §6. → `pnpm verify` output below.
3. **Samplers and Randomize use the figure's size, not SPEC §3.1's clamped scale** (ADR-0017). A
   true theorem was "MIXED 101/99" on a small triangle.
   → `packages/claims/test/sampler-figure-size.test.ts`, `packages/kernel/test/figure-size.test.ts`,
   `packages/editor/test/choice-scale.test.ts`.
4. **`in_order` on angle gliders is sampled ordered.** → `packages/claims/test/sampler-ordered-angle.test.ts`.
5. **The LOCAL noise of `(u : v)` gliders is an arc of σ.** It caused 6,699 crossings in 20,000 samples
   before. Note B's test requires 0 crossings in 20,000 LOCAL samples for figures ≥ 10σ inside.
   → `packages/claims/test/sampler-local-10sigma.test.ts`.
6. **Test runs.** Only the current job writes its run, and a later share link forgets old runs.
   → `apps/web/test/test-runs-races.test.ts`.
7. **Deep nesting.** Parse, applyEdit, decodeShare, addObject and evaluate are total on it (limit 100,
   ADR-0018), and selector checks are no longer cubic. → `packages/lang/test/nesting.test.ts`,
   `packages/kernel/test/nesting.test.ts`.
8. **Share links have a checksum, size limits and a bounded decoder** (ADR-0018).
   → `packages/editor/test/share-hardening.test.ts`, `packages/editor/test/lz-bounded.test.ts`.
9. **TikZ and Asymptote stay within TeX's numbers** for figures of any size.
   → `packages/export/test/tikz-range.test.ts`; `tests/fixtures/export/extreme-{tiny,huge}.geo`,
   which CI's tex job compiles.
10. **Exports with hostile text.** SVG is well-formed XML, `invisible` is reserved in Asymptote, and
    UTF-8 lead bytes are decoded correctly. → `packages/export/test/hostile-text.test.ts`.
11. **Tool picks reset when an object they name is gone.** → `packages/editor/test/picks-undo.test.ts`.
12. **Comments of removed objects join the end comment (L5).** → `packages/editor/test/comments-l5.test.ts`.
13. **A canceled drag does not mark a share-link session edited.** → `apps/web/test/store-edited.test.ts`.
14. **A press on the canvas applies the text field's edit before the drag starts.**
    → `apps/web/e2e/flows-audit.spec.ts` (first test).
15. **A circle's radius is decided as a length by every tool.** → `packages/kernel/test/small-circles.test.ts`.
16. **A text anchored at an image is dragged through the map.** → `packages/editor/test/drag-text-image.test.ts`.
17. **GUI choice tier 1 no longer accepts a coincidental incidence.** → `packages/editor/test/choice-tier1.test.ts`.
18. **A text draft with errors survives a visit to another tab.** → `apps/web/e2e/flows-audit.spec.ts`
    (second test).
19. **Claims mutation survivors (note A)**, killed with real tests and not snapshots:
    `decide-branches`, `flip-test`, `hypotheses-edges`, `kinds-residuals`, `modp-draws`,
    `verdict-exact` and `verdict-line-exact` (`packages/claims/test/*.test.ts`). The score is 82.40% on
    cc94fad (1583 detected, 338 undetected). Output below.
20. **Hunt items found clean, each with a test.**
    - Extreme values through every tool: `packages/kernel/test/hunt-extreme.test.ts`.
    - Chirality against mirrored figures: `packages/kernel/test/hunt-chirality.test.ts`.
    - Huge circles and label offsets under zoom: `packages/scene/test/hunt-extreme.test.ts`.
    - Derived layers through every edit: `packages/editor/test/hunt-derived.test.ts`.
    - The other items map to their tests in the report's §7.
21. **The audit report** → `docs/audit/2026-10-22.md` (its §12 covers the decisions below).
22. **P1: a composition of valid maps never collapses** (ADR-0019). A map is degenerate only where
    it is built. Only an exactly zero scale factor collapses, and in floats a product beyond
    the double range is Inexact. compose is now associative as a tool in every field.
    → `packages/kernel/test/laws/l13-compose-collapse.test.ts` (new law, and the audit's case
    h₁ = h₂ = homothety(O, 10⁻⁵), h₃ = homothety(O, 10⁵)), plus `helpers/degenerate-transforms.ts`
    (compose's declared cases).
23. **P3: locked layers** (ADR-0020). Objects in a locked layer cannot be dragged, edited or
    removed through the GUI: tools, the palette, drag (drag-through included), Delete, the
    objects panel. Nothing can be added to a locked layer, and a locked derived layer's rule
    cannot change. The text panel, the command bar, undo and redo still apply. The Layers
    panel has a "locked" checkbox.
    → `packages/editor/test/locked-layers.test.ts`, `apps/web/e2e/flows-audit.spec.ts` (third test).
24. **P4: the add-only guard freezes every file under test/ and e2e/ from run-10**, except
    snapshots and generated output (ADR-0021). Existing helpers are frozen from the next tag.
    → `scripts/check-rules/add-only-helpers.test.ts`.
25. **P5: the nightly runs tests and incremental mutation on every push to main** (ADR-0022).
    The schedule and the concurrency rule are kept. Other branches run the test job only, and
    only when the nightly's configuration changes. → `scripts/nightly-scope.test.ts`. On this
    branch's push of 015613a, the nightly's `scope` job ran the test job and skipped plan and
    mutation (run 39736888673).
26. **W10: curves that cannot be placed at the zoom are listed as "not drawable at this zoom"**
    in the Objects panel and counted in the developer readout, never silently missing
    (ADR-0023). → `packages/scene/test/placement.test.ts`, `apps/web/e2e/flows-audit.spec.ts`
    (fourth test).

## Not done

- **Num and kernel survivors.** The 77 num and 16 kernel mutation survivors were not worked on.
  Both packages are above their gates (89.06% and 99.02%); note A gave priority to claims.
- **Claims survivors.** The remaining 338 claims survivors (mostly message texts and sampler
  constants inside the Gaussian draws) are listed by file in report §3.
- **P2, the chirality of rotated lines.** Left to audit 2, as the maintainer decided.

## Known bugs

- **P2: `rotate(line, O, θ)` with a literal θ keeps its input's chirality flag** (SPEC §4). No flag
  is right for it unless θ is 0° or 180°, so a claim that depends on it cannot get
  ORIENTATION-DEPENDENT. This is a specification gap: proposal P2, which audit 2 will implement.

## Uncertain

- No mathematical fact or contest problem was used. The 10σ configurations of note B are
  constructions whose deciding quantity is computed and differentiated numerically in the test
  itself; none is a theorem taken on trust.
- **ADR-0023's threshold.** A curve is listed when its computed points may be off by more than
  half a pixel (PLACEMENT_PX). The constant is a choice; a value between ¼ and 1 px gives the same
  result for every case in the tests.

## Changed frozen tests

`pnpm rules`: `add-only: frozen tests compared with run-9b, 0 violation(s)`.

- **Modified under [ADR-0019](adr/0019-compose-never-collapses.md) (commit 134335d):**
  `packages/kernel/test/laws/l1-transforms.test.ts`, 6 lines removed or reworded:
  - "the map collapses the plane" is removed from the reasons the fuzz must reach, together with
    the float-only special case (three lines). No document built by tools can reach it any more:
    its tiny compositions are valid maps by decision.
  - Two comments and the header line are reworded.

  The new law l13-compose-collapse.test.ts requires the opposite, and more strongly: both
  groupings defined and equal in every field.

- **Helper (not frozen at run-9b, listed for completeness, same commit):**
  `packages/kernel/test/helpers/degenerate-transforms.ts`. compose's first declared case is
  renamed, and it now requires a valid map in all three fields, where it required Undefined in
  floats. An Inexact case is added.
- **Additions only:** `packages/kernel/test/exports.test.ts` (the `./figure-size` and `./limits`
  subpaths), `apps/web/e2e/flows-audit.spec.ts` (new in this run) and
  `scripts/check-rules/add-only.ts`'s scope (code, not a test).

The history of every frozen line changed so far under an ADR is judged in the report's §6:

- run-3b: `l3-plans.ts`, 2 lines. This strengthened the test: two more tools get exact samples.
- run-9a: `registry.test.ts`, 1 line. Constructive export mappings were added (ADR-0014).
- run-9b: 24 lines. ADR-0016 changed the palette, the font, polygons drawn as outlines, and
  American spelling.

Each change was necessary, and none weakened a test.

## Acceptance command output

### Local, 6622559 (`pnpm install && pnpm verify`, with the maintainer's decisions)

```
✔ no dependency violations found (509 modules, 2849 dependencies cruised)
ok   tolerance: 736 files scanned, 0 violation(s)
ok   file-length: 736 files scanned, 0 violation(s)
ok   test-count: 2341 tests, floor 2306, 0 violation(s)
ok   disabled-tests: 736 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-9b, 0 violation(s)
ok   forbidden-words: 736 files scanned, 0 violation(s)
 Test Files  232 passed (232)
      Tests  2341 passed (2341)
Statements   : 97.05% ( 9725/10020 )
Branches     : 91.9% ( 7897/8593 )
Functions    : 99.46% ( 2215/2227 )
Lines        : 98.31% ( 8094/8233 )
```

The test-count floor is now 2341 (`docs/test-count.txt`). Before the decisions, the same command
on 4ea4e6d gave 2306 tests in 227 files.

### NIGHTLY=1, local, 0199115 (`NIGHTLY=1 pnpm test`: the nightly's test job, law counts at their nightly size)

```
 Test Files  232 passed (232)
      Tests  2341 passed (2341)
```

### Claims mutation, local incremental (`pnpm exec stryker run stryker.claims.json`, tree clean at cc94fad's claims)

```
All files             |  82.40 |   84.47 |     1522 |        61 |        291 |       47 |     2678 |
claims mutation score: 82.40% (1583 detected, 338 undetected; target 75%, gated from v1.1)
```

### Playwright, local (`pnpm build`, then desktop and mobile projects)

62 passed (with the decisions: the four flows of `flows-audit.spec.ts` included). Three
`scene.spec.ts` phone screenshots fail by about 1% of their pixels, with and without this run's
changes: this container's fonts differ from CI's (Run 9b, "Notes for later
runs"). CI is the reference.

### CI on GitHub

| commit  | what                                                          | ci                      | deploy                  | tex                     |
| ------- | ------------------------------------------------------------- | ----------------------- | ----------------------- | ----------------------- |
| e54616a | fixes through E4 (GUI choice tier 1)                          | success 39730252050     | success 39730252042     | success 39730252197     |
| 2344498 | W4, the hunt tests, the report, STATUS (all code)             | **success 39732465095** | **success 39732465114** | **success 39732465158** |
| 0199115 | the maintainer's decisions (ADR-0019 to ADR-0023), floor 2341 | **success 39738239134** | **success 39738239004** | **success 39738238972** |

On 0199115, the last code commit, which includes the maintainer's decisions: ci
**https://github.com/youseng/geomira/actions/runs/39738239134 success**, deploy
**https://github.com/youseng/geomira/actions/runs/39738239004 success**, tex
**https://github.com/youseng/geomira/actions/runs/39738238972 success**. The nightly on this
branch:

- run 39736888673 (015613a, the commit that changes nightly.yml): `scope` ran `test` and
  skipped `plan` and the mutation shards. The next push cancelled the test job, as the
  concurrency rule says.
- run 39738239142 (0199115, no configuration change): only `scope` ran, with success.

The NIGHTLY=1 suite was run locally instead (below).

On 2344498 (the audit before the decisions): ci **https://github.com/youseng/geomira/actions/runs/39732465095 success**, deploy
**https://github.com/youseng/geomira/actions/runs/39732465114 success**, tex
**https://github.com/youseng/geomira/actions/runs/39732465158 success**. Other run URLs are
`https://github.com/youseng/geomira/actions/runs/<id>`. On 2344498 the ci run is
`pnpm verify`, `pnpm build` and `pnpm e2e` (desktop and phone projects, `flows-audit.spec.ts`
included). The tex run compiles the fixtures (`extreme-tiny.geo`, `extreme-huge.geo` included) and
the exports. The earlier ci runs that were cancelled (ci run numbers 139, 140, 141, 144 and 145) were superseded by
the next push. The commit that marks this run ACCEPTED changes only docs/STATUS.md and the
report; its runs are on the PR. The nightly is not waited for.

## Requests

- **R1: the AoPS manual check.** olympiad.asy is not vendored. Paste
  `packages/export/test/__snapshots__/euler-line/aops.asy` into AoPS's TeXeR (or a post) between
  `[asy]` and `[/asy]` and check three things:
  1. it renders, including `import olympiad;`, the `gm` helpers with `struct`,
     `labelmargin = 0`, `unitsize`, `foot`, `circumcenter` and `incenter`;
  2. it matches `asy -f pdf …/euler-line/standalone.asy`;
  3. `\measuredangle` and `\mathrm` labels render.
     Details are in report §9.
- **Decided and implemented here:** P1, P3, P4, P5 and W10 (ADR-0019 to ADR-0023). P2 is left
  for audit 2.
- **After the merge:**
  - the first push to main runs the nightly with mutation (ADR-0022), so its scores are those of
    this run's code;
  - from the `run-10` tag on, helper edits need an ADR (ADR-0021).
- The `run-10` tag is for the maintainer to place on the merge.
- Formatting: Prettier `--write` was run only on files written in this run, and its changes were
  reviewed (whitespace and line breaks). No `eslint --fix` or other automatic fix was run.
- No runtime dependency was added.

## Notes for later runs

- A fresh clone needs `git fetch --tags` before `pnpm rules` (the add-only guard compares with the
  latest `run-*` tag).
- Agent worktrees under `.claude/worktrees` make ESLint run out of memory. Remove them before
  `pnpm verify`.
- `pnpm e2e` serves the built app (`vite preview`): run `pnpm build` first, or the specs test the
  previous build.

---

## Run 9b: ACCEPTED (2026-10-21)

The UI design pass in the look of the maintainer's Geomdraw, Randomize, the README with a
landing page and a smoke test of the deployed site
([ADR-0016](adr/0016-ui-design-pass.md)). Base check first: Run 9a was ACCEPTED (merged as PR
#13; `main` = 16dfa8d, the maintainer's upload of docs/design/geomdraw-reference.zip; the
`run-9a` tag is placed, so the add-only guard compares with `run-9a`). `pnpm install && pnpm
verify` was green locally on 16dfa8d (2086 tests), and ci and deploy were green in CI on it
(https://github.com/youseng/geomira/actions/runs/39592389005,
https://github.com/youseng/geomira/actions/runs/39592388922).

Every criterion holds on 7d95eba: verify green locally (2120 tests, on 999d446) and in CI; all earlier
end-to-end flows pass, with the eleven added lines of ADR-0016 decision 14; new screenshot
baselines for the desktop and the phone are committed; the side-by-side images are below; the
long task stays at most 16 ms (CI: 3.3 ms) and the full UI drag frame's app work at most
8 ms (CI median 5.52 ms). CI on GitHub: ci **https://github.com/youseng/geomira/actions/runs/39605322287 success**, deploy **https://github.com/youseng/geomira/actions/runs/39605322376 success**, tex
**https://github.com/youseng/geomira/actions/runs/39604348357 success (999d446, the last export change)**.

### The maintainer's three additions before merge (ADR-0016 decisions 20–22)

Asked after the run was accepted, in the same PR: (1) a Centers group of GUI tools and the
triangle circles, (2) named colours in Geomdraw's palette, (3) polygons as outlines. All three
are done (items 10–12 below), with six frozen lines changed under ADR-0016 decision 22. On
c10cb19: verify green locally (2143 tests), the full Playwright suite green locally (64 tests,
below), every baseline regenerated (the three phone canvas baselines are CI's renders again,
from ci 39613683770's report: only those three differed there, as in decision 19), long task max 6.8 ms (budget 16) and drag-frame app work
median 5.81 ms locally (budget 8). CI on 33b290a: ci
**https://github.com/youseng/geomira/actions/runs/39615104610 success** (push; the
pull-request run 39615115561 too), deploy
**https://github.com/youseng/geomira/actions/runs/39615104712 success**, tex
**https://github.com/youseng/geomira/actions/runs/39615115526 success**; in CI the long task
max is 3.8 ms and the drag-frame app work median 3.56 ms.

### Two follow-ups before merge (ADR-0016 decisions 23–24)

(1) The center tools name what they build by olympiad convention when the name is free: O, G,
I, H, N, I_a / I_b / I_c (by the vertex picked first), ω for the circumcircle and the
incircle; a taken name falls back to the usual rule. (2) All interface text is in American
spelling, matching the language's tool names (Circumcenter, Incenter, Centers, "Circle
(center, point)", Color, canceled, the kernel's Undefined reasons, the export warnings);
accessible names change with it. The maintainer kept the blue (#1f6fd1) and the faint tint
of coloured polygons. Eleven frozen test lines changed under decision 24 (below). On
dac75db: verify green locally (2146 tests); the full Playwright suite locally: 59 passed and
the 3 phone canvas baselines (CI's renders) differ here as before, the measurements passed on
their own (long task max 6.3 ms, drag-frame app work median 6.18 ms). CI on dac75db: ci
**https://github.com/youseng/geomira/actions/runs/39620072941 success**, tex
**https://github.com/youseng/geomira/actions/runs/39620072975 success**.

### Side by side: Geomdraw (left) and Geomira (right)

The main screen (the nine-point circle; Geomdraw's screenshot 02 at 1280 × 720):

![Geomdraw's main screen next to Geomira's](status/run-9b/main-screen.png)

The Claims panel (Geomdraw's screenshot 03; Geomira's Euler line after a local test):

![Geomdraw's claim cards next to Geomira's](status/run-9b/claims-panel.png)

The phone layout (390 × 664 at 2×; Geomdraw's screenshot 06):

![Geomdraw's phone layout next to Geomira's](status/run-9b/phone.png)

## Done (each item → the test file that proves it)

1. **Layout (item 1).** Brand top left; the icon top bar (undo/redo, Randomize with its
   triangle type, a claim box with Test, the View, Examples and Export menus, Settings, Help);
   the tool palette in labelled groups with icons, tooltips (label, help, key) and the shortcut
   letter of the editor's keymap; the Text, Objects, Layers, Claims, Style and Help tabs; zoom
   and fit floating on the canvas; the status line with the tool's prompt; the command line.
   The groups are editor data (`@geomira/editor/tool-groups`), the icons static SVG data
   (`apps/web/src/icons.tsx`, one per tool, compiler-checked).
   → `apps/web/e2e/flows-design.spec.ts` (main screen baseline, names), `apps/web/test/design.test.tsx`
   (every tool once in the toolbar "Tools", named by its label, with its tooltip, its group and
   an icon), `packages/editor/test/tool-groups.test.ts`.
2. **Canvas style (item 2).** Italic serif labels with real sub- and superscripts (M_a, A_1, A*,
   H′; the scene's label runs were already real), the face "Geomira Math" (local italic faces,
   ADR-0016 decision 10); Geomdraw's highlight and selection blues for hover and selection; the
   export theme follows (EXPORT_THEME.fontFamily, SVG `font-style="italic"`); the scene and
   renderer contracts are unchanged (L8, L9, label collision and coincident-image tests pass
   unchanged). → `apps/web/test/export-theme.test.ts` (unchanged, passes),
   `packages/export/test/frame-paint.test.ts` (one line, below), the regenerated canvas and PNG
   baselines (`scene.spec.ts`, `flows-export.spec.ts`), the SVG goldens (font line only).
3. **Claims as cards (item 3).** Statement in italic math, the pill (unchanged badge texts),
   Test and Test globally, the verdict line (SPEC §10.5 wording, unchanged) and its monospace
   detail, stale results greyed with Re-test, live claim chips bottom left of the canvas; global
   findings in the info colour. → `flows-claims.spec.ts` (Run 8b, unchanged, passes),
   `flows-design.spec.ts` (claim box, card, chip; Claims baseline), `design.test.tsx`.
4. **Developer items (item 4).** Measure frame time and object counts behind Settings or
   `?dev=1`; Debug report in the Help menu and on every internal-error message.
   → `flows-design.spec.ts` "developer items", `flows-persist.spec.ts` (debug report, two
   paths), `scene.spec.ts` (frame time through Settings), `design.test.tsx` (not in the bar).
5. **Phone (item 5).** Icon-only top bar, the tab row, the horizontal tool strip with vertical
   group labels, the command line; panels as a drawer that keeps the canvas's size; nothing
   clipped. → `apps/web/e2e/design-mobile.spec.ts` (baseline, clipping, drawer, Randomize and
   menus), `mobile.spec.ts` (Run 8b flows, pass).
6. **Randomize (item 6).** `@geomira/claims/randomize` samples the free inputs with the GLOBAL
   sampler and the type as a hypothesis on the first three free points (acute; obtuse at the
   first vertex; right as an exact special position, since right angles are constructed, never
   assumed; any), keeps every defined object defined, writes short exact decimals;
   `@geomira/editor/randomize` makes it one batch edit; apps/web only draws the seed.
   → `packages/claims/test/randomize.test.ts` (14 tests: each type over many seeds, exact right
   angle over Q, determinism, ids/claims kept, hypotheses respected, every free-input kind,
   refusals), `packages/editor/test/randomize.test.ts` (one history entry, undo exact),
   `packages/num/test/decimal.test.ts`, `flows-design.spec.ts` (each type in the browser, undo).
7. **Accessibility (item 7).** Accessible names equal to the old labels (visually hidden text,
   decision 5: aria-label would collide with the frozen `getByLabel('Text', { exact: true })`
   for the Text tool), visible focus (2 px outline), WCAG AA contrast in both colour schemes.
   → `flows-design.spec.ts` (names, focus, contrast light and dark), every frozen flow.
8. **README, landing page, smoke test (item 8).** README.md (screenshot, features, an
   Asymptote export quoted from the euler-line golden); `apps/web/public/about.html` (linked
   from the Help menu); `e2e/pages-smoke.spec.ts` in the new `pages` project: against the built
   site in every e2e run, and against the Pages URL in deploy.yml's new `smoke` job after a
   deploy. → `pages-smoke.spec.ts`.
9. **No later-run features (item 9).** None of What's special?, Steps, Findings, Solution,
   Bash, Inversion, Coords, symbolic checks, problem library: no stub, no dead button. The
   Centers group, first left out, is added at the maintainer's request (item 10).
10. **Centers group (addition 1, decisions 21, 23).** Centroid (key 1), Circumcenter (2),
    Incenter (3), Orthocenter (4), Nine-point center (5) — Geomdraw's numbers — and Excenter
    (6) in a new group "Centers" after Circles; Circumcircle (7), Incircle (8), Excircle (9)
    and Nine-point circle (Shift+N, shown "⇧N") in Circles. Each picks A, B, C by clicking
    (an existing point, or a new one where you click) and writes the kernel call under its
    olympiad name when free (`O = circumcenter(A, B, C)`, `I_b = excenter(B, A, C)`,
    `ω = incircle(A, B, C)`), else the usual name. Geomdraw's icons and corner letters (G, O,
    I, H, N, Iₐ). → `packages/editor/test/centers.test.ts` (one scenario per tool: the name,
    the call, the value against the triangle's coordinates, one history entry; names taken by
    an object, a claim or a layer fall back; I_b and I_c by the first vertex, none for a
    vertex named A_1; keys; from an empty canvas; a collinear pick gives an undefined circle),
    `apps/web/e2e/flows-centers.spec.ts` (O from an empty canvas and ω on the same points by
    clicks, the same text as by command; the keys 2, Shift+N, n),
    `apps/web/test/design.test.tsx` (corner letters, ⇧N),
    `packages/editor/test/tool-groups.test.ts` (the group order).
11. **Named colours (addition 2, decision 20).** `@geomira/scene/palette`: black #111111, red
    #b3261e, blue #1f6fd1, green #2e7d32, orange #d9730d, purple #7b3fa0, brown #8d5a3b, teal
    #00897b, gray/grey #777777, resolved by the layout for items and labels; hex and every
    other colour exactly as written; the text keeps the name. The Style panel also offers teal.
    → `packages/scene/test/palette.test.ts`, `packages/export/test/palette.test.ts` (SVG, TikZ
    and Asymptote write the palette hex), `apps/web/test/palette.test.ts` (the canvas sets the
    same colours as the SVG), the regenerated export goldens.
12. **Polygons as outlines (addition 3, decision 20).** An uncoloured polygon is drawn and hit
    on its edges only; a coloured one keeps its tint (colour is the one style field that set a
    fill). Its label stays at the centroid of its region in both cases. The constructive
    Asymptote export follows. → `packages/scene/test/palette.test.ts` (outline, coloured fill,
    hits, label), `display.test.ts` and `hit.test.ts` (changed lines below), the regenerated
    canvas, PNG and page baselines.
13. **American spelling (follow-up, decision 24).** Every user-visible string: tool labels,
    prompts and help, the Style panel's Color, "canceled after", the kernel's Undefined
    reasons and tool docs (docs/tools.md regenerated), the viewport messages, the export
    warnings and the comments an export writes, the landing page's "license". Not the code's
    identifiers, the maintainer's documents, or the EBNF comment that ADR-0009 carries
    verbatim. → the changed frozen lines below, `flows-centers.spec.ts`, `flows-build.spec.ts`
    (the help lists "Circle (center, point)"), the export goldens.

## Not done

Nothing in Run 9b's scope. Not started (later runs): the examples run (postponed by the
maintainer), everything after it.

## Known bugs

None known. Found and fixed during the run:

- The claim box's button first read exactly "Test"; Run 8b's long-task spec clicks the first
  button with that text, which must be a claim card's. It reads "▸Test" (`design.test.tsx`).
- Run 7's fit test compares two pictures of the canvas byte for byte; the floating Fit button's
  hover restyle changed the anti-aliasing of its corners after a click. No hover restyle now.
- Dark scheme: the status line on the (always light) canvas was 2.6:1; the stage keeps the
  light tokens (`flows-design.spec.ts` contrast, dark).
- CI-only (ci 39602546629, 39604348208): CI resolves `system-ui` to another font than this
  container (which has Inter) and the label face to another installed italic; text on the canvas
  made Run 7's canvas baselines differ.
  Fixed by decision 19 of ADR-0016, and the three phone canvas baselines are CI's renders.

## Uncertain

- **Right triangles in Randomize.** A right angle cannot be a hypothesis (SPEC §6.2, §10.3:
  constructed, never assumed; equality assumptions are refused). "right" therefore places C
  exactly on the perpendicular to AB at A in the new figure: a special position, which tests
  and drags do not keep. Please confirm this reading of "with the chosen type as a hypothesis".
- **Which triangle.** Randomize's triangle is the first three free points in construction
  order; "obtuse" puts the obtuse angle at the first one. Geomdraw's
  own choice was not read (its JavaScript is not to be reused).
- **Colours, dot radius, stroke width.** Hover and selection take Geomdraw's blues; ink
  #1b1f24, paper #fbfbf8, fill alpha 0.08, dots 3.5 px and strokes 1.5 px are unchanged because
  frozen tests pin them (decision 11). Say if Geomdraw's #111111 / white / thinner strokes are
  wanted; that changes frozen export and scene tests under an ADR.
- **The side-by-side images contain Geomdraw's screenshots** (from the reference zip, which
  itself is not unzipped into the repository). If they should not be committed, they can be
  replaced by links.
- **Settled by the maintainer:** the blue stays #1f6fd1 and coloured polygons keep their
  faint tint; the center tools take olympiad names and the interface is in American
  spelling (decisions 23–24).
- **Excenter names.** I_a, I_b, I_c come from the lowercase name of the vertex picked first,
  so the excenter opposite a vertex P is I_p; a vertex whose name is not one Latin letter
  (A_1) asks for no conventional name. The excircle and the nine-point circle keep the usual
  names (c, c_1, …), as the request listed only the circumcircle and the incircle for ω.
- **The circumcircle tool** writes `circumcircle(A, B, C)`, beside Circle (3 points), which
  writes `circle(A, B, C)`.
- **Keys.** Geomdraw types its centres as G then a digit; G is the glider here, so the digit
  alone selects the centre. Shift+N for the nine-point circle because every lowercase letter
  is taken.
- No contest problems or mathematical facts were used.

## Changed frozen tests

Compared with `run-9a`: `add-only: frozen tests compared with run-9a, 0 violation(s)` (on the
committed tree; the one modified line is in commit 2723282, which cites ADR-0016).

- **Modified (1 line)**: `packages/export/test/frame-paint.test.ts`, EXPORT_THEME's
  `fontFamily` (the italic label family; Prettier writes it on two lines), under
  [ADR-0016](adr/0016-ui-design-pass.md) decision 14.
- **Added lines only (no line removed)**: `scene.spec.ts` (2: Settings before Measure frame time,
  the Layers tab before the coincident count), `mobile.spec.ts` (1: the Layers tab),
  `flows-build.spec.ts` (1: the Layers tab), `flows-export.spec.ts` (3: SVG in the Export menu),
  `flows-persist.spec.ts` (4: the Export menu before Share link and each Restore previous
  figure, the Help menu before Debug report); the surface tests of num, claims and editor gain
  their new subpaths (`./decimal`, `./randomize`, `./tool-groups`).
- **Modified for the additions (6 lines, commit 18f8a76, citing ADR-0016; decision 22)**:
  `packages/scene/test/display.test.ts` (the polygon's `fill` length is now its `region`
  length; one added line: its `fill` is null), `packages/scene/test/hit.test.ts` (a click
  inside the uncoloured polygon hits nothing), `packages/export/test/svg-tikz.test.ts` (2:
  teal is #00897B), `apps/web/test/render.test.ts` (red is #b3261e on the canvas),
  `apps/web/e2e/flows-export.spec.ts` (red is B3261E in TikZ). The scene and editor surface
  tests gain `./palette` and `keyCap`.
- **Modified for the follow-ups (11 lines, commit dac75db, citing ADR-0016; decision 24)**:
  the American spelling of the strings they pin: `packages/kernel/test/glider.test.ts` (2:
  "the center"), `packages/kernel/test/docs.test.ts` (1: "circle center"),
  `packages/export/test/formats.test.ts` (1) and `svg-tikz.test.ts` (2: "the color …", "the
  center of the view"), `packages/export/test/frame-paint.test.ts` (1: "finite center"),
  `apps/web/e2e/flows-build.spec.ts` (2: "Circle (center, point)"),
  `apps/web/e2e/flows-persist.spec.ts` (1: the Color label), `apps/web/e2e/flows-claims.spec.ts`
  (1: "canceled after"). Also the degenerate-case keys in four kernel test helpers (5 lines),
  which must equal the registry's declared cases. No assertion was weakened.
- **Baselines** (not test code): Run 7's canvas baselines and Run 9a's PNG goldens regenerated
  for the new look; the SVG goldens change in their `<g font-family …>` line only.
- `apps/web/playwright.config.ts` (config): the `pages` project, `pages-smoke` ignored by the
  desktop and mobile projects, no local server when `GEOMIRA_PAGES_URL` is set.

## Acceptance command output

### The follow-ups: local, dac75db (`pnpm verify`; then `pnpm build` and `pnpm e2e`)

```
All matched files use Prettier code style!
✔ no dependency violations found (474 modules, 2661 dependencies cruised)
ok   tolerance: 685 files scanned, 0 violation(s)
ok   file-length: 685 files scanned, 0 violation(s)
ok   test-count: 2146 tests, floor 2143, 0 violation(s)
ok   disabled-tests: 685 files scanned, 0 violation(s)
ok   forbidden-words: 685 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-9a, 0 violation(s)   (pnpm rules after the commit citing ADR-0016)
 Test Files  198 passed (198)
      Tests  2146 passed (2146)
Statements   : 96.98% ( 9432/9725 )
Branches     : 91.62% ( 7659/8359 )
Functions    : 99.58% ( 2160/2169 )
Lines        : 98.3% ( 7868/8004 )
verify exit=0 after the commit (typecheck, lint, depcruise, rules, test:coverage)
```

```
✘   7 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✘   9 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✘  11 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓  19 [desktop] › e2e/flows-build.spec.ts:135:1 › command bar: completions from the registry; shortcuts and help from the keymap
✓  21 [desktop] › e2e/flows-centers.spec.ts:17:1 › the circumcenter O and the incircle ω by clicks; the same text as by command
✓  24 [desktop] › e2e/flows-centers.spec.ts:59:1 › the center tools have their keys: 2 is the circumcenter, Shift+N the nine-point circle
✓  27 [desktop] › e2e/flows-claims.spec.ts:89:1 › cancel stops a running test; badges are three-valued
✓  44 [desktop] › e2e/flows-persist.spec.ts:28:1 › objects panel lists Undefined reasons; style panel edits the text
3 failed (the phone canvas baselines, CI's renders: they differ in this container only)
59 passed
main thread during a test (measure): {"tasks":25788,"maxTask":6.3,"longTasks":[],"pingGaps":25713,"maxPingGap":6.7}  (measure projects run alone: 2 passed)
full UI drag frame (measure-drag): {"objects":300,"app":{"frames":120,"median":6.18,"p95":10.35,"max":19.68},"raster":{"frames":120,"median":14.2,"p95":21.03,"max":24.15},"total":{"frames":120,"median":20.98,"p95":30.8,"max":41.27}}
```

`docs/test-count.txt` is raised to 2146.

### The additions: local, c10cb19 (`pnpm verify`; then `pnpm build` and `pnpm e2e`)

```
✔ no dependency violations found (473 modules, 2654 dependencies cruised)
ok   tolerance: 684 files scanned, 0 violation(s)
ok   file-length: 684 files scanned, 0 violation(s)
ok   test-count: 2143 tests, floor 2143, 0 violation(s)
ok   disabled-tests: 684 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-9a, 0 violation(s)
ok   forbidden-words: 684 files scanned, 0 violation(s)
 Test Files  198 passed (198)
      Tests  2143 passed (2143)
 claims/src        |   95.28 |    86.57 |    99.5 |   97.87 |
 editor/src        |   93.67 |    87.26 |   98.67 |   97.16 |
 export/src        |   95.63 |    87.52 |   99.03 |   96.55 |
 kernel/src        |   98.48 |     95.8 |   99.73 |   98.96 |
 kernel/src/tools  |   99.33 |    98.32 |     100 |   99.73 |
 lang/src          |   97.65 |    92.99 |   99.72 |   98.53 |
 scene/src         |   97.65 |    90.45 |     100 |   98.35 |
Statements   : 96.98% ( 9415/9708 )
Branches     : 91.6% ( 7640/8340 )
Functions    : 99.53% ( 2151/2161 )
Lines        : 98.29% ( 7854/7990 )
verify exit=0
```

```
(selected lines of the 64; the full list is the same as CI's below plus the two new flows)
✓   2 [mobile] › e2e/design-mobile.spec.ts:31:1 › screenshot baseline: the phone layout
✓   3 [mobile] › e2e/design-mobile.spec.ts:38:1 › nothing is clipped: top bar, tabs, tool strip, command line, drawer
✓   5 [mobile] › e2e/design-mobile.spec.ts:66:1 › Randomize and the menus work on a phone
frame time (mobile): {"objects":300,"drag":{"frames":120,"median":5.6000000005587935,"p95":12.599999999627471,"max":393.19999999925494},"pan":{"frames":120,"median":3.2000000001862645,"p95":5.7999999998137355,"max":400}}
✓  11 [mobile] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓  18 [desktop] › e2e/flows-centres.spec.ts:16:1 › the circumcentre and the incircle by clicks; the same text as by command
✓  20 [desktop] › e2e/flows-centres.spec.ts:58:1 › the centre tools have their keys: 2 is the circumcentre, Shift+N the nine-point circle
✓  23 [desktop] › e2e/flows-design.spec.ts:20:1 › screenshot baseline: the main screen (nine-point circle)
✓  25 [desktop] › e2e/flows-design.spec.ts:28:1 › screenshot baseline: the Claims panel after a local test (seed masked)
✓  27 [desktop] › e2e/flows-design.spec.ts:45:1 › Randomize draws a new figure of each triangle type as one undoable edit
✓  29 [desktop] › e2e/flows-design.spec.ts:63:1 › Randomize says why it cannot draw a typed triangle
✓  30 [desktop] › e2e/flows-design.spec.ts:72:1 › the claim box adds the claim, opens Claims and tests it; the chip follows
✓  32 [desktop] › e2e/flows-design.spec.ts:104:1 › developer items: behind Settings, or on from the start with ?dev=1
✓  34 [desktop] › e2e/flows-design.spec.ts:117:1 › icon buttons are named by their old labels; keyboard focus is visible
✓  36 [desktop] › e2e/flows-design.spec.ts:160:3 › text meets WCAG AA contrast (light scheme)
✓  38 [desktop] › e2e/flows-design.spec.ts:160:3 › text meets WCAG AA contrast (dark scheme)
frame time (desktop): {"objects":300,"drag":{"frames":120,"median":4.2000000001862645,"p95":8.299999999813735,"max":694.4000000003725},"pan":{"frames":120,"median":2.199999999254942,"p95":4.8999999994412065,"max":509.20000000018626}}
✓  57 [desktop] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
main thread during a test (measure): {"tasks":12146,"maxTask":6.8,"longTasks":[],"pingGaps":12097,"maxPingGap":6.9}
✓  63 [measure] › e2e/long-task.spec.ts:53:1 › the main thread never blocks for more than 16 ms during a local and a global test
full UI drag frame (measure-drag): {"objects":300,"app":{"frames":120,"median":5.81,"p95":9.69,"max":12.25},"raster":{"frames":120,"median":14.54,"p95":21.07,"max":31.18},"total":{"frames":120,"median":20.84,"p95":28.15,"max":40.24}}
✓  64 [measure-drag] › e2e/drag-frame.spec.ts:86:1 › a full UI drag frame at 300 objects (SPEC §17: ≤ 8 ms)
64 passed
```

`docs/test-count.txt` is raised to 2143.

### The additions: Playwright in CI (ci job 39615104610, 33b290a; selected lines of the 64)

```
✓   1 [mobile] › e2e/design-mobile.spec.ts:31:1 › screenshot baseline: the phone layout
✓   6 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓   8 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓   9 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓  18 [desktop] › e2e/flows-centres.spec.ts:16:1 › the circumcentre and the incircle by clicks; the same text as by command
✓  19 [desktop] › e2e/flows-centres.spec.ts:58:1 › the centre tools have their keys: 2 is the circumcentre, Shift+N the nine-point circle
✓  25 [desktop] › e2e/flows-design.spec.ts:20:1 › screenshot baseline: the main screen (nine-point circle)
✓  26 [desktop] › e2e/flows-design.spec.ts:28:1 › screenshot baseline: the Claims panel after a local test (seed masked)
✓  34 [desktop] › e2e/flows-export.spec.ts:103:1 › TikZ: snippet and standalone document, copy and download
✓  40 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: euler-line
✓  54 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓  57 [pages] › e2e/pages-smoke.spec.ts:9:1 › the site opens, draws an example, and its landing page leads to the app
main thread during a test (measure): {"tasks":15368,"maxTask":3.8,"longTasks":[],"pingGaps":15305,"maxPingGap":3.7}
✓  63 [measure] › e2e/long-task.spec.ts:53:1 › the main thread never blocks for more than 16 ms during a local and a global test
full UI drag frame (measure-drag): {"objects":300,"app":{"frames":120,"median":3.56,"p95":6.01,"max":10.62},"raster":{"frames":120,"median":9.81,"p95":10.93,"max":14.96},"total":{"frames":120,"median":13.48,"p95":17.03,"max":20.46}}
✓  64 [measure-drag] › e2e/drag-frame.spec.ts:86:1 › a full UI drag frame at 300 objects (SPEC §17: ≤ 8 ms)
64 passed (42.4s)
```

Locally, the three phone canvas baselines (now CI's renders) differ from this container's
renders, as after decision 19; every other test passes here too.

### Local, 999d446 (`pnpm install && pnpm verify`; 7d95eba changes only e2e baselines and the ADR)

```
All matched files use Prettier code style!
✔ no dependency violations found (467 modules, 2631 dependencies cruised)
ok   tolerance: 676 files scanned, 0 violation(s)
ok   file-length: 676 files scanned, 0 violation(s)
ok   test-count: 2120 tests, floor 2086, 0 violation(s)
ok   disabled-tests: 676 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-9a, 0 violation(s)
ok   forbidden-words: 676 files scanned, 0 violation(s)
 Test Files  194 passed (194)
      Tests  2120 passed (2120)
 claims/src        |   95.28 |    86.57 |    99.5 |   97.87 |
 editor/src        |   93.64 |    87.23 |   98.67 |   97.14 |
 export/src        |   95.62 |     87.5 |   99.03 |   96.55 |
 kernel/src        |   98.48 |     95.8 |   99.73 |   98.96 |
 kernel/src/tools  |   99.33 |    98.32 |     100 |   99.73 |
 lang/src          |   97.65 |    92.99 |   99.72 |   98.53 |
 scene/src         |   97.63 |    90.48 |     100 |   98.33 |
Statements   : 96.97% ( 9401/9694 )
Branches     : 91.6% ( 7629/8328 )
Functions    : 99.53% ( 2148/2158 )
Lines        : 98.29% ( 7841/7977 )
verify exit=0
```

`docs/test-count.txt` is raised to 2120.

### Contrast (WCAG AA, light scheme; text on its own background)

| text                        | ratio |
| --------------------------- | ----- |
| muted #62625d on panel #fff | 6.13  |
| muted on bg #f4f4f2         | 5.57  |
| ok #2b7530 on ok-soft       | 4.98  |
| amber #8a5800 on amber-soft | 5.38  |
| bad #b3261e on bad-soft     | 5.58  |
| info/accent #2f5fb3 on soft | 5.24  |
| white on accent #2f5fb3     | 6.16  |

Geomdraw's own ok #2e7d32 (4.49) and amber #a76a00 (3.98) on their tints are below 4.5, so
those two (and muted) are darkened. The dark-scheme pairs are 6.0–13.5. The e2e test measures
the rendered texts in both schemes.

### Playwright in CI (ci job, 7d95eba, `pnpm e2e`)

```
✓   1 [mobile] › e2e/design-mobile.spec.ts:31:1 › screenshot baseline: the phone layout
✓   2 [mobile] › e2e/mobile.spec.ts:50:1 › pan with one finger, pinch with two
✓   3 [mobile] › e2e/design-mobile.spec.ts:38:1 › nothing is clipped: top bar, tabs, tool strip, command line, drawer
✓   5 [mobile] › e2e/design-mobile.spec.ts:66:1 › Randomize and the menus work on a phone
✓   4 [mobile] › e2e/mobile.spec.ts:80:1 › drag a point with a finger; the text follows
✓   6 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓   8 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓   7 [mobile] › e2e/mobile.spec.ts:90:1 › the panels work on a phone: tabs, objects, claims, command bar
✓   9 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓  10 [mobile] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas
✓  12 [desktop] › e2e/flows-build.spec.ts:8:1 › triangle and circumcircle by mouse and by command bar give the identical text
✓  13 [desktop] › e2e/flows-build.spec.ts:44:1 › dragging a free point moves it, rounds it at the end, and undo returns
frame time (mobile): {"objects":300,"drag":{"frames":120,"median":5.400000000023283,"p95":13.200000000011642,"max":401},"pan":{"frames":120,"median":3.1000000000349246,"p95":4.5,"max":403.29999999998836}}
✓  11 [mobile] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓  15 [mobile] › e2e/scene.spec.ts:51:3 › HiDPI › the canvas has devicePixelRatio device pixels per CSS pixel
✓  16 [mobile] › e2e/scene.spec.ts:62:1 › hiding the source layer draws the coincident images (image only view)
✓  17 [mobile] › e2e/scene.spec.ts:73:1 › pan, zoom and fit change the picture; fit restores it
✓  18 [desktop] › e2e/flows-claims.spec.ts:15:1 › local test, then global test, then open the counterexample
✓  14 [desktop] › e2e/flows-build.spec.ts:69:1 › 50 random undo/redo steps: every step shows its text; redoing all returns the original
✓  19 [desktop] › e2e/flows-claims.spec.ts:53:1 › with assume lines the global test follows the local test by itself
✓  20 [desktop] › e2e/flows-build.spec.ts:116:1 › a derived layer from a transform, its images, and dragging an image moves its source
✓  22 [desktop] › e2e/flows-build.spec.ts:135:1 › command bar: completions from the registry; shortcuts and help from the keymap
✓  21 [desktop] › e2e/flows-claims.spec.ts:68:1 › a figure that violates an assume line says so at that line, and the tests still run
✓  23 [desktop] › e2e/flows-design.spec.ts:20:1 › screenshot baseline: the main screen (nine-point circle)
✓  25 [desktop] › e2e/flows-design.spec.ts:28:1 › screenshot baseline: the Claims panel after a local test (seed masked)
✓  24 [desktop] › e2e/flows-claims.spec.ts:89:1 › cancel stops a running test; badges are three-valued
✓  27 [desktop] › e2e/flows-export.spec.ts:35:1 › SVG: the canvas picture as SVG, shown and downloaded
✓  28 [desktop] › e2e/flows-export.spec.ts:46:1 › PNG: the canvas size times the pixel ratio, with the figure text inside
✓  26 [desktop] › e2e/flows-design.spec.ts:45:1 › Randomize draws a new figure of each triangle type as one undoable edit
✓  30 [desktop] › e2e/flows-design.spec.ts:63:1 › Randomize says why it cannot draw a typed triangle
✓  29 [desktop] › e2e/flows-export.spec.ts:68:1 › PNG at 1×: pixel for pixel the canvas on the screen
✓  31 [desktop] › e2e/flows-design.spec.ts:72:1 › the claim box adds the claim, opens Claims and tests it; the chip follows
✓  32 [desktop] › e2e/flows-export.spec.ts:103:1 › TikZ: snippet and standalone document, copy and download
✓  33 [desktop] › e2e/flows-design.spec.ts:104:1 › developer items: behind Settings, or on from the start with ?dev=1
✓  34 [desktop] › e2e/flows-export.spec.ts:124:1 › Asymptote: standalone with helpers, and the AoPS form with olympiad.asy
✓  35 [desktop] › e2e/flows-design.spec.ts:117:1 › icon buttons are named by their old labels; keyboard focus is visible
✓  36 [desktop] › e2e/flows-export.spec.ts:147:1 › a character TeX cannot write is reported in the TeX formats, not in SVG
✓  37 [desktop] › e2e/flows-design.spec.ts:160:3 › text meets WCAG AA contrast (light scheme)
✓  39 [desktop] › e2e/flows-design.spec.ts:160:3 › text meets WCAG AA contrast (dark scheme)
✓  38 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: euler-line
✓  40 [desktop] › e2e/flows-persist.spec.ts:8:1 › text panel: two-way, with per-line diagnostics
✓  41 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: feuerbach
✓  42 [desktop] › e2e/flows-persist.spec.ts:28:1 › objects panel lists Undefined reasons; style panel edits the text
✓  43 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: incenter-excenter
✓  45 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: miquel
✓  46 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: nine-point-circle
✓  44 [desktop] › e2e/flows-persist.spec.ts:43:1 › opening a share link keeps the autosave; Restore previous figure brings it back
✓  47 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: radical-axes
✓  49 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: reflection-layer
✓  48 [desktop] › e2e/flows-persist.spec.ts:80:1 › a damaged share link is refused with its reason; the autosave opens instead
✓  51 [desktop] › e2e/flows-persist.spec.ts:97:1 › the debug report is reachable from the page and from an internal error
✓  50 [desktop] › e2e/flows-export.spec.ts:190:3 › PNG golden: simson
✓  53 [desktop] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas
✓  52 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓  54 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓  55 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓  56 [pages] › e2e/pages-smoke.spec.ts:9:1 › the site opens, draws an example, and its landing page leads to the app
frame time (desktop): {"objects":300,"drag":{"frames":120,"median":3.2000000000116415,"p95":5.599999999976717,"max":442.6000000000349},"pan":{"frames":120,"median":1.8000000000465661,"p95":3.2000000000116415,"max":427.0999999999767}}
✓  57 [desktop] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓  58 [desktop] › e2e/scene.spec.ts:51:3 › HiDPI › the canvas has devicePixelRatio device pixels per CSS pixel
✓  59 [desktop] › e2e/scene.spec.ts:62:1 › hiding the source layer draws the coincident images (image only view)
✓  60 [desktop] › e2e/scene.spec.ts:73:1 › pan, zoom and fit change the picture; fit restores it
main thread during a test (measure): {"tasks":8861,"maxTask":3.3,"longTasks":[],"pingGaps":8807,"maxPingGap":3.3}
✓  61 [measure] › e2e/long-task.spec.ts:53:1 › the main thread never blocks for more than 16 ms during a local and a global test
full UI drag frame (measure-drag): {"objects":300,"app":{"frames":120,"median":5.52,"p95":8.05,"max":9.72},"raster":{"frames":120,"median":12.44,"p95":14.36,"max":15.13},"total":{"frames":120,"median":18.16,"p95":21.54,"max":22.33}}
✓  62 [measure-drag] › e2e/drag-frame.spec.ts:86:1 › a full UI drag frame at 300 objects (SPEC §17: ≤ 8 ms)
62 passed
```

### CI on GitHub

| commit  | what                                                   | ci                          | deploy                      | tex                                              |
| ------- | ------------------------------------------------------ | --------------------------- | --------------------------- | ------------------------------------------------ |
| eab2c6b | steps 1–5 (Randomize, the UI, specs, README, contrast) | failure 39602546629 (fonts) | failure 39602546767 (fonts) | success 39602546646                              |
| 999d446 | step 6: overlays that render alike; Randomize coverage | failure 39604348208 (phone) | failure 39604348258 (phone) | success 39604348357                              |
| 7d95eba | the phone canvas baselines are CI's renders; ADR-0016  | **success 39605322287**     | **success 39605322376**     | (not triggered: nothing under its paths changed) |
| c10cb19 | the three additions: Centers, palette, outlines        | failure 39613683770 (phone) | failure 39613325998 (phone) | success 39613683880                              |
| 33b290a | the phone canvas baselines are CI's renders; STATUS    | **success 39615104610**     | **success 39615104712**     | **success 39615115526**                          |

Run URLs are `https://github.com/youseng/geomira/actions/runs/<id>`. The nightly is not waited
for. The smoke job runs only after a deploy from `main`, i.e. on the merge.

## Requests

- Please confirm the readings under "Uncertain" (right triangles in Randomize, the triangle,
  the pinned colours and sizes, the committed side-by-side images; and for the additions: the
  center tools' keys and the excenter's names).
- The `run-9b` tag is for the maintainer to place on the merge.
- Local screenshots: this container has the Inter font, which `system-ui` picks; the baselines
  were rendered with a fontconfig that hides it (as on CI). The phone canvas baselines are CI's.
- Formatting: new and changed files were formatted with Prettier and every change it made was
  reviewed (whitespace and line breaks only). No `eslint --fix` or other automatic fix was run;
  lint findings were fixed by hand.
- No runtime dependency was added.

## Notes for later runs

- A tool key that is an uppercase letter is Shift+letter; `keyCap` shows it as "⇧N".
- A new GUI tool needs an icon (`icons.tsx`, the compiler asks) and a group (the Record in
  `tool-groups.ts`).
- Screenshot baselines with interface text depend on the machine's fonts: render them as CI
  does, or take CI's renders from the Playwright report artifact.

---

## Run 9a: ACCEPTED (2026-10-21)

packages/export (SPEC §14) with the Export dialog, the TeX/Asymptote CI job and the full UI drag
frame. Base check first: Run 8b was ACCEPTED (merged as PR #12, `main` = 9ae22fe; the `run-8a`
and `run-8b` tags are now placed, so the add-only guard compares with `run-8b`).
`pnpm install && pnpm verify` was green locally on 9ae22fe (1741 tests), and ci, deploy and
nightly were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39569865242,
https://github.com/youseng/geomira/actions/runs/39569865316,
https://github.com/youseng/geomira/actions/runs/39570555586).

Every criterion holds on 5004ef7, the last code commit. The tex job is green on all examples:
every example and the three export fixtures compile as TikZ standalone, TikZ snippet and
standalone Asymptote, and every Asymptote variable matches the kernel to ≤ 1e-6·scale (largest
error 2.48e-9 of the scale). It also runs 60 random documents: 54 compiled and checked, and 6
whose random `@viewport` the scene refuses are reported as refused.
tex: **https://github.com/youseng/geomira/actions/runs/39586451254 success**. Golden
snapshots of every example and fixture are committed: the text formats in packages/export, and
the PNG of every example as a Playwright baseline. In CI on 5004ef7, verify and the Playwright
suite (49 tests) are green: ci **https://github.com/youseng/geomira/actions/runs/39586450521
success**, deploy **https://github.com/youseng/geomira/actions/runs/39586450482 success**.
Locally, verify is green on fc6601f, the full suite (41 tests) passed on 0d4d3ff, and the 8 new
PNG goldens passed twice after their baselines were created. The full UI drag frame at 300
objects: app work median 4.3–5.8 ms in CI against 8 ms, from 27 ms locally before this run
(numbers below).

## Done (each item → the test file that proves it)

0. **Constructive mappings in the registry (step 1, 9b34bc7, ADR-0014 decision 9).**
   `ExportMapping = 'numeric' | { constructive: ExportOp }` in packages/kernel `tool.ts`. Every
   tool with a constructive Asymptote form names its op (midpoint, foot, circumcenter, centroid,
   orthocenter, incenter, intersect, line, segment, ray, circle, circumcircle, incircle,
   polygon, reflect, rotate, homothety, translate, spiral, compose, inverse, apply, add, sub,
   mul, div, neg). docs/tools.md is regenerated from the registry.
   → `packages/kernel/test/export-mapping.test.ts` (the exact constructive list),
   `packages/kernel/test/registry.test.ts`, line 98 (changed under ADR-0014; see below).
1. **texText escaping table (item 1).** `packages/export/src/tex-text.ts`:
   - `TEX_TABLE` covers the ASCII specials, Greek, primes, ∠ ∡ ⟂ ∥ ≤ ≥ ≠ ° — – → · × − ±, ℓ,
     sub/superscript digits, √(…), and whitespace.
   - Neighbouring math characters are merged into one formula.
   - Anything else becomes `?` with a warning naming the character, code point and index.
     → `packages/export/test/tex-text.test.ts`:
   - one test per mapped character, generated from the table;
   - the table is exactly the listed set;
   - the unknown-character warning path: an unknown character becomes `?` with a warning
     naming it; control characters are unknown; a character outside the BMP is one unknown
     character.
     The warning is shown in the dialog and in TikZ/Asymptote comments
     (`packages/export/test/formats.test.ts`, the e2e warning flow).
2. **Names map to math (note D).** `tex-label.ts`:
   - Names become math: `M_a`→`$M_{a}$`, `A_{12}`→`$A_{12}$`, `H'`→`$H^{\prime}$`, Greek.
   - `A*`→`$A^{*}$`; the star is configurable (option `star`, e.g. `\ast`).
   - Other labels and text objects are written as prose.
     → `packages/export/test/tex-label.test.ts`: 2000 random names of the ADR-0009 grammar read
     back to the scene's label runs. That they compile is shown by
     `tests/fixtures/export/display.geo`, which has every name form (M_a, M_{ab}, H', A_1'', P1,
     ω, x_a, ν, images with `*`); tex.yml compiles it with pdflatex (TikZ) and asy.
3. **SVG, PNG, TikZ snippet and standalone, Asymptote standalone and aops (item 2).**
   - Formats: `svg.ts`, `png.ts`, `tikz.ts` and `asy*.ts`, all over the same export frame
     (`frame.ts`: the canvas's scene and display list for a view).
   - Note A, one test per format that the exported objects equal the drawn objects (hidden
     objects, coincident images, off-view objects, image-only view)
     → `packages/export/test/drawn-set.test.ts`.
   - Note B, mark_angle, mark_right, mark_segment and text in every format, images too
     → `packages/export/test/display-values.test.ts`.
   - Format details → `svg-tikz.test.ts`, `asy.test.ts`, `png-utf8.test.ts` (pHYs, the
     `GEOMIRA` iTXt chunk with the figure text, read back), `color.test.ts`,
     `frame-paint.test.ts`; `apps/web/test/export-theme.test.ts` (export theme = canvas theme).
4. **Constructive Asymptote (note C).**
   - Every op in the brief maps constructively, including line∩line, line∩circle and
     circle∩circle. For those, helpers pick the selector's candidate: other(P), along/orient,
     and near/far_from/sides on unbounded lines.
   - Anything else is written numerically, marked `// numeric`.
     → `asy-map.test.ts` (mapping and refusals), `asy-fallback.test.ts` (numeric forms of every
     kind), `asy-coverage.test.ts` (every variant, helper and op is used by an input that tex.yml
     compiles and checks, so the coordinate check covers every constructive mapping),
     `check.test.ts` (the check itself).
5. **olympiad.asy and the aops dialect (item 2), ADR-0014 decisions 14–15.**
   - Source found: "Olympiad Asymptote Package / By Maria Monks and AoPS community / Last
     Updated: 08/26/2007". No licence is stated anywhere I could find, so it is **not
     vendored**.
   - The aops dialect imports olympiad and calls only `foot(P, A, B)`, `circumcenter(A, B, C)`
     and `incenter(A, B, C)`, which are documented publicly. Everything else uses the `gm`
     helpers.
   - aops is **snapshot-tested only** (`packages/export/test/__snapshots__/*/aops.asy`).
     `docs/audit-checklist.md` has the manual AoPS check item. (As an extra local check, I
     compiled the euler-line aops file once against a third-party copy of olympiad.asy; that
     copy is not in the repository and is not part of any test.)
6. **tex.yml (item 3).**
   - The image (`.github/tex/Dockerfile`) is TeX Live + Asymptote + Node 22, with base images
     from mirror.gcr.io and corepack pnpm.
   - The job runs `pnpm export:tex tests/fixtures/out-export --fuzz 60`
     (`scripts/export-tex.ts`): for every example and fixture, pdflatex on the standalone TikZ
     and the snippet, then `asy -f pdf` on the standalone Asymptote plus a `write()` per
     variable, then the coordinate check (≤ `EXPORT_TOL`·scale = 1e-6·scale, in num's
     `tolerance.ts`).
   - The same Asymptote check runs on 60 random documents.
   - The compiled files are uploaded as an artifact.
   - Golden snapshots: `packages/export/test/snapshots.test.ts` covers 11 inputs × 5 text
     outputs (figure.svg, snippet.tikz.tex, standalone.tex, standalone.asy, aops.asy).
     `apps/web/e2e/flows-export.spec.ts` "PNG golden: <example>" covers the 8 examples' 1× PNG
     against `flows-export.spec.ts-snapshots/`.
7. **Export dialog (note E).** `apps/web/src/ExportDialog.tsx`:
   - Format, TikZ form, Asymptote dialect and pixel ratio.
   - Copy and Download, the warnings, and the AoPS note.
   - No export logic: it calls `exportAs`, and for PNG it draws the planned display list with
     the canvas renderer.
     → `apps/web/e2e/flows-export.spec.ts`: SVG; PNG size and text; PNG 1× pixel for pixel the
     screen's canvas; TikZ; Asymptote standalone and AoPS; the warning; the PNG goldens.
8. **Full UI drag frame (note F), ADR-0014 decisions 19–20.**
   - `apps/web/e2e/drag-frame.spec.ts` uses a Chromium trace with a `performance.mark` per
     dispatched pointermove, after a real mouse press on a free point of the 300-object figure.
   - It reports app, raster and total, and asserts that the app median is ≤ 8 ms.
   - Fixes, each keeping results identical:
     - `apps/web/src/settled.ts`: the panels show the pre-drag state until the drag ends;
     - label placement pre-tests in `packages/scene/src/labels.ts`;
     - the `syncDerived` early exit (`packages/kernel/test/derived-imageless.test.ts`);
     - the canvas font is set only on change.
   - Numbers are below.

## Not done

Nothing in Run 9a's scope. Not started (later runs): anything outside SPEC §14 and notes A–J.

## Known bugs

None known. Found and fixed during the run:

- **Sampler noise (c741314, ADR-0015).** CI found it: the deploy e2e on 53e6b05 failed with
  "Mixed (local test, n = 200, exact over Q: 199 true, 1 false)"
  (https://github.com/youseng/geomira/actions/runs/39578959350).
  - Cause: the local sampler added noise AFTER the random similarity. When the similarity
    shrank the figure, the noise relative to the sampled figure doubled and crossed the
    configuration's boundary.
  - Reproduction: the acute triangle A(1, 3), B(0, 0), C(4, 0) with
    ∠BHC + ∠BAC = 180. The claim tested Mixed for 14 of seeds 0–299; this also happened on
    base 9ae22fe, so it predates this run.
  - Fix: the noise is now drawn in the user's figure and mapped with it. Now 0 of 300.
  - `packages/claims/test/sampler-relative-noise.test.ts` failed before the fix (20,000
    samples all acute; seeds 91, 98, 115, 123 hold).
- **Before the commits:**
  - Asymptote has no `xxpart` or `alpha(pen)`, and `gm_circle(pair, int)` was ambiguous
    (renamed `gm_circler`).
  - The picture shrank to its content (fixed with an invisible view box before the clip).
  - The script's asy output overwrote the TikZ PDF.
  - All of these were caught by compiling locally.
- **CI-only failures, all fixed:**
  - The tex image failed with public.ecr.aws 429 (159d311), then with a corepack/yarn symlink
    error (7cfa073, 53e6b05, 0d4d3ff).
  - ci failed on export branch coverage, 84.34% < 85% (53e6b05, 0d4d3ff); fixed with more
    tests in fc6601f.
  - `export:tex` counted refused random documents as passed (fixed in 5004ef7: they are
    reported separately, and a refused example fails).

## Uncertain

- **olympiad.asy signatures (ADR-0014 decision 15).** The AoPS pages answered this environment
  with HTTP 403. `foot(P, A, B)`, `circumcenter(A, B, C)` and `incenter(A, B, C)` were read
  from search excerpts of the AoPS wiki page "Asymptote: Useful commands and their Output" and
  the forum's olympiad.asy tutorial. Please confirm with the audit item.
- **AoPS preamble.** The aops dialect writes no `texpreamble`. Whether AoPS's LaTeX has amssymb
  (for `\measuredangle`) is on the audit checklist.
- **Drag-frame reading (ADR-0014 decision 19).**
  - In headless Chromium without a GPU, the canvas's software raster runs on the main thread
    (~11–16 ms here).
  - The budget is asserted on the app's work, and the total is reported.
  - Please confirm this reading of SPEC §17, or say if the budget should include the raster.
- **Label fonts (decision 2).** TeX labels use Computer Modern at 11 pt (the canvas uses 15 px,
  about 11.25 bp). Positions and sides are the canvas's, glyph widths are TeX's, so long
  labels may sit slightly differently.
- No contest problems or new mathematical facts were used. ADR-0015's test uses the orthocentre
  identity ∠BHC + ∠A = 180° for acute triangles, already in Run 5's tests.

## Changed frozen tests

Compared with `run-8b`: `add-only: frozen tests compared with run-8b, 0 violation(s)`.

- `packages/kernel/test/registry.test.ts` line 98, under
  [ADR-0014](adr/0014-export.md) decision 18 (commit 9b34bc7 cites it). It asserted
  `expect(t.export).toBe('numeric')` for every tool; it now asserts
  `t.export === 'numeric' || typeof t.export.constructive === 'string'`. The new
  `export-mapping.test.ts` pins exactly which tools are constructive.
- Lines only added:
  - `packages/num/test/exports.test.ts` (`'EXPORT_TOL'`);
  - `packages/scene/test/exports.test.ts` (`'dashPattern'`).
- `apps/web/playwright.config.ts` (config, not a test): the desktop and mobile projects ignore
  the new `drag-frame.spec.ts`, which runs alone in the new `measure-drag` project after
  `measure`. Run 7's and Run 8b's specs run where they did.

## Acceptance command output

### Local, fc6601f (`pnpm install && pnpm verify`; 5004ef7 adds e2e baselines, the script and docs)

```
All matched files use Prettier code style!
✔ no dependency violations found (450 modules, 2547 dependencies cruised)
ok   tolerance: 638 files scanned, 0 violation(s)
ok   file-length: 638 files scanned, 0 violation(s)
ok   test-count: 2086 tests, floor 1741, 0 violation(s)
ok   disabled-tests: 638 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-8b, 0 violation(s)
ok   forbidden-words: 638 files scanned, 0 violation(s)
 Test Files  189 passed (189)
      Tests  2086 passed (2086)
 claims/src        |   95.57 |    87.43 |   99.45 |   97.81 |
 editor/src        |   93.51 |    87.11 |   98.66 |   97.16 |
 export/src        |   95.62 |     87.5 |   99.03 |   96.55 |
 kernel/src        |   98.48 |     95.8 |   99.73 |   98.96 |
 kernel/src/tools  |   99.33 |    98.32 |     100 |   99.73 |
 lang/src          |   97.65 |    92.99 |   99.72 |   98.53 |
 scene/src         |   97.63 |    90.48 |     100 |   98.33 |
Statements   : 97.02% ( 9233/9516 )
Branches     : 91.76% ( 7535/8211 )
Lines        : 98.28% ( 7701/7835 )
verify exit=0
```

On 5004ef7: `pnpm rules` → `test-count: 2086 tests, floor 2086`, all other checks as above
(646 files scanned); `pnpm lint` clean.

### tex job in CI, 5004ef7 (`pnpm export:tex tests/fixtures/out-export --fuzz 60`)

```
ok   euler-line: TikZ (standalone, snippet), Asymptote; 8 variables (5 constructive), largest error 2.16e-17 of the scale
ok   feuerbach: TikZ (standalone, snippet), Asymptote; 8 variables (2 constructive), largest error 0.00e+0 of the scale
ok   incenter-excenter: TikZ (standalone, snippet), Asymptote; 8 variables (4 constructive), largest error 0.00e+0 of the scale
ok   miquel: TikZ (standalone, snippet), Asymptote; 11 variables (5 constructive), largest error 1.10e-16 of the scale
ok   nine-point-circle: TikZ (standalone, snippet), Asymptote; 15 variables (11 constructive), largest error 0.00e+0 of the scale
ok   radical-axes: TikZ (standalone, snippet), Asymptote; 9 variables (3 constructive), largest error 2.46e-17 of the scale
ok   reflection-layer: TikZ (standalone, snippet), Asymptote; 10 variables (7 constructive), largest error 2.20e-16 of the scale
ok   simson: TikZ (standalone, snippet), Asymptote; 10 variables (6 constructive), largest error 0.00e+0 of the scale
ok   fixture-constructions: TikZ (standalone, snippet), Asymptote; 73 variables (68 constructive), largest error 2.48e-9 of the scale
ok   fixture-display: TikZ (standalone, snippet), Asymptote; 24 variables (21 constructive), largest error 0.00e+0 of the scale
ok   fixture-numeric: TikZ (standalone, snippet), Asymptote; 14 variables (5 constructive), largest error 3.47e-18 of the scale
ok   fuzz-0: Asymptote; 9 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-1: Asymptote; 2 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-2: Asymptote; 4 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-3: Asymptote; 7 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-4: Asymptote; 11 variables (2 constructive), largest error 6.75e-17 of the scale
refused fuzz-5: zoomed in beyond the precision of the coordinates
ok   fuzz-6: Asymptote; 8 variables (1 constructive), largest error 6.99e-18 of the scale
ok   fuzz-7: Asymptote; 4 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-8: Asymptote; 4 variables (1 constructive), largest error 0.00e+0 of the scale
refused fuzz-9: zoomed in beyond the precision of the coordinates
ok   fuzz-10: Asymptote; 5 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-11: Asymptote; 7 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-12: Asymptote; 10 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-13: Asymptote; 5 variables (0 constructive), largest error 6.73e-17 of the scale
ok   fuzz-14: Asymptote; 14 variables (0 constructive), largest error 1.28e-16 of the scale
ok   fuzz-15: Asymptote; 13 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-16: Asymptote; 8 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-17: Asymptote; 7 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-18: Asymptote; 12 variables (3 constructive), largest error 9.35e-17 of the scale
ok   fuzz-19: Asymptote; 7 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-20: Asymptote; 5 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-21: Asymptote; 8 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-22: Asymptote; 7 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-23: Asymptote; 8 variables (2 constructive), largest error 3.27e-17 of the scale
ok   fuzz-24: Asymptote; 3 variables (1 constructive), largest error 0.00e+0 of the scale
refused fuzz-25: zoomed in beyond the precision of the coordinates
ok   fuzz-26: Asymptote; 5 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-27: Asymptote; 13 variables (1 constructive), largest error 1.50e-16 of the scale
ok   fuzz-28: Asymptote; 8 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-29: Asymptote; 3 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-30: Asymptote; 2 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-31: Asymptote; 13 variables (2 constructive), largest error 1.25e-16 of the scale
ok   fuzz-32: Asymptote; 7 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-33: Asymptote; 4 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-34: Asymptote; 8 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-35: Asymptote; 14 variables (1 constructive), largest error 1.20e-17 of the scale
ok   fuzz-36: Asymptote; 4 variables (0 constructive), largest error 9.10e-17 of the scale
ok   fuzz-37: Asymptote; 17 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-38: Asymptote; 5 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-39: Asymptote; 9 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-40: Asymptote; 12 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-41: Asymptote; 4 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-42: Asymptote; 17 variables (12 constructive), largest error 0.00e+0 of the scale
ok   fuzz-43: Asymptote; 8 variables (0 constructive), largest error 0.00e+0 of the scale
refused fuzz-44: zoomed in beyond the precision of the coordinates
ok   fuzz-45: Asymptote; 15 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-46: Asymptote; 8 variables (0 constructive), largest error 0.00e+0 of the scale
refused fuzz-47: zoomed in beyond the precision of the coordinates
ok   fuzz-48: Asymptote; 11 variables (1 constructive), largest error 0.00e+0 of the scale
ok   fuzz-49: Asymptote; 7 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-50: Asymptote; 19 variables (3 constructive), largest error 1.76e-16 of the scale
ok   fuzz-51: Asymptote; 8 variables (0 constructive), largest error 0.00e+0 of the scale
refused fuzz-52: zoomed in beyond the precision of the coordinates
ok   fuzz-53: Asymptote; 4 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-54: Asymptote; 12 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-55: Asymptote; 3 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-56: Asymptote; 2 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-57: Asymptote; 5 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-58: Asymptote; 10 variables (0 constructive), largest error 0.00e+0 of the scale
ok   fuzz-59: Asymptote; 23 variables (0 constructive), largest error 0.00e+0 of the scale
71 inputs: 65 compiled and checked, 6 random documents refused by exportFrame, 0 failed
```

### Drag frame (note F): before and after

Medians over 120 frames at 300 objects (ms; app = main-thread work except the software canvas
raster):

| where          | commit           | app                 | raster    | total       |
| -------------- | ---------------- | ------------------- | --------- | ----------- |
| local, 3 runs  | 53e6b05 (before) | 26.95, 27.27, 27.28 | 16.6–16.8 | 44.25–45.53 |
| local, 3 runs  | 0d4d3ff (after)  | 6.28–7.21           | 15–18     | 22–26       |
| CI, ci job     | fc6601f          | 4.27 (p95 6.55)     | 10.86     | 15.39       |
| CI, deploy job | fc6601f          | 5.6 (p95 8.2)       | 13.42     | 19.2        |
| CI, ci job     | 5004ef7          | 5.81 (p95 8.02)     | 14.63     | 20.55       |

Before, the Text panel printed and parsed the whole document on every frame and React rewrote
its textarea.

### Playwright in CI (ci job, 5004ef7, `pnpm e2e`, durations removed)

```
✓   1 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓   3 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓   4 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓   2 [mobile] › e2e/mobile.spec.ts:50:1 › pan with one finger, pinch with two
✓   6 [mobile] › e2e/mobile.spec.ts:80:1 › drag a point with a finger; the text follows
✓   7 [mobile] › e2e/mobile.spec.ts:90:1 › the panels work on a phone: tabs, objects, claims, command bar
✓   8 [mobile] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas
frame time (mobile): {"objects":300,"drag":{"frames":120,"median":4.7000000000116415,"p95":7.5,"max":362.29999999998836},"pan":{"frames":120,"median":3,"p95":3.7000000000116415,"max":380.0999999999767}}
✓   5 [mobile] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓   9 [desktop] › e2e/flows-build.spec.ts:8:1 › triangle and circumcircle by mouse and by command bar give the identical text
✓  10 [mobile] › e2e/scene.spec.ts:50:3 › HiDPI › the canvas has devicePixelRatio device pixels per CSS pixel
✓  12 [mobile] › e2e/scene.spec.ts:61:1 › hiding the source layer draws the coincident images (image only view)
✓  11 [desktop] › e2e/flows-build.spec.ts:44:1 › dragging a free point moves it, rounds it at the end, and undo returns
✓  13 [mobile] › e2e/scene.spec.ts:71:1 › pan, zoom and fit change the picture; fit restores it
✓  15 [desktop] › e2e/flows-claims.spec.ts:15:1 › local test, then global test, then open the counterexample
✓  16 [desktop] › e2e/flows-claims.spec.ts:53:1 › with assume lines the global test follows the local test by itself
✓  17 [desktop] › e2e/flows-claims.spec.ts:68:1 › a figure that violates an assume line says so at that line, and the tests still run
✓  14 [desktop] › e2e/flows-build.spec.ts:69:1 › 50 random undo/redo steps: every step shows its text; redoing all returns the original
✓  18 [desktop] › e2e/flows-claims.spec.ts:89:1 › cancel stops a running test; badges are three-valued
✓  20 [desktop] › e2e/flows-export.spec.ts:34:1 › SVG: the canvas picture as SVG, shown and downloaded
✓  19 [desktop] › e2e/flows-build.spec.ts:116:1 › a derived layer from a transform, its images, and dragging an image moves its source
✓  21 [desktop] › e2e/flows-export.spec.ts:45:1 › PNG: the canvas size times the pixel ratio, with the figure text inside
✓  22 [desktop] › e2e/flows-build.spec.ts:134:1 › command bar: completions from the registry; shortcuts and help from the keymap
✓  23 [desktop] › e2e/flows-export.spec.ts:67:1 › PNG at 1×: pixel for pixel the canvas on the screen
✓  24 [desktop] › e2e/flows-persist.spec.ts:8:1 › text panel: two-way, with per-line diagnostics
✓  25 [desktop] › e2e/flows-export.spec.ts:102:1 › TikZ: snippet and standalone document, copy and download
✓  26 [desktop] › e2e/flows-persist.spec.ts:28:1 › objects panel lists Undefined reasons; style panel edits the text
✓  27 [desktop] › e2e/flows-export.spec.ts:123:1 › Asymptote: standalone with helpers, and the AoPS form with olympiad.asy
✓  29 [desktop] › e2e/flows-export.spec.ts:146:1 › a character TeX cannot write is reported in the TeX formats, not in SVG
✓  30 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: euler-line
✓  28 [desktop] › e2e/flows-persist.spec.ts:43:1 › opening a share link keeps the autosave; Restore previous figure brings it back
✓  31 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: feuerbach
✓  33 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: incenter-excenter
✓  32 [desktop] › e2e/flows-persist.spec.ts:77:1 › a damaged share link is refused with its reason; the autosave opens instead
✓  34 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: miquel
✓  35 [desktop] › e2e/flows-persist.spec.ts:94:1 › the debug report is reachable from the page and from an internal error
✓  37 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓  36 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: nine-point-circle
✓  38 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓  39 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: radical-axes
✓  40 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓  41 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: reflection-layer
✓  43 [desktop] › e2e/flows-export.spec.ts:188:3 › PNG golden: simson
✓  44 [desktop] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas
frame time (desktop): {"objects":300,"drag":{"frames":120,"median":3.5,"p95":6,"max":584.2000000000116},"pan":{"frames":120,"median":1.900000000023283,"p95":2.400000000023283,"max":465.69999999995343}}
✓  42 [desktop] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓  45 [desktop] › e2e/scene.spec.ts:50:3 › HiDPI › the canvas has devicePixelRatio device pixels per CSS pixel
✓  46 [desktop] › e2e/scene.spec.ts:61:1 › hiding the source layer draws the coincident images (image only view)
✓  47 [desktop] › e2e/scene.spec.ts:71:1 › pan, zoom and fit change the picture; fit restores it
main thread during a test (measure): {"tasks":15347,"maxTask":6.1,"longTasks":[],"pingGaps":15290,"maxPingGap":6.2}
✓  48 [measure] › e2e/long-task.spec.ts:53:1 › the main thread never blocks for more than 16 ms during a local and a global test
full UI drag frame (measure-drag): {"objects":300,"app":{"frames":120,"median":5.81,"p95":8.02,"max":11.37},"raster":{"frames":120,"median":14.63,"p95":19.31,"max":19.5},"total":{"frames":120,"median":20.55,"p95":25.81,"max":27.84}}
✓  49 [measure-drag] › e2e/drag-frame.spec.ts:86:1 › a full UI drag frame at 300 objects (SPEC §17: ≤ 8 ms)
49 passed
```

### CI on GitHub

| commit           | what                                               | ci                             | deploy                            | tex                            |
| ---------------- | -------------------------------------------------- | ------------------------------ | --------------------------------- | ------------------------------ |
| 159d311          | steps 1–2, tex.yml (9b34bc7, 72ec0bc with it)      | cancelled (next push)          | success 39578379420               | failure 39578379298 (ECR 429)  |
| 7cfa073          | tex image from mirror.gcr.io                       | cancelled (next push)          | success 39578689225               | failure 39578689252 (corepack) |
| 53e6b05          | step 3: Export dialog                              | failure 39578959338 (coverage) | failure 39578959350 (sampler bug) | failure 39578959291 (corepack) |
| 0d4d3ff          | step 4: drag frame                                 | failure 39581898070 (coverage) | success 39581898095               | failure 39581898175 (corepack) |
| c741314, fc6601f | sampler fix (ADR-0015); export tests, corepack fix | success 39583876332            | success 39583876372               | success 39583876263            |
| 5004ef7          | PNG goldens, refused fuzz reported                 | **success 39586450521**        | success 39586450482               | **success 39586451254**        |

Run URLs are `https://github.com/youseng/geomira/actions/runs/<id>`. The nightly is not waited
for (note I). The STATUS commit after 5004ef7 changes only docs/STATUS.md; its CI run is on the
pull request.

## Requests

- Please confirm the readings under "Uncertain", in particular the drag-frame reading and the
  olympiad.asy signatures (audit checklist item).
- The `run-9a` tag is for the maintainer to place on the merge.
- Formatting: new files were formatted with Prettier, and every non-whitespace change it made
  was reviewed. No `eslint --fix` or other automatic fix was run on source files (note G); lint
  findings were fixed by hand.
- No runtime dependency was added. The tex image installs Node 22 from the official image
  (CI only).

## Notes for later runs

- A new constructive tool needs an ExportOp, its case in `asy-map.ts`, a helper if needed and a
  line in `tests/fixtures/export/constructions.geo`; `asy-coverage.test.ts` fails until the
  fixture uses it.
- Golden snapshots: `vitest run packages/export -u` for the text formats, and
  `playwright test flows-export --update-snapshots` for the PNGs. Review the diff.

---

## Run 8b: ACCEPTED (2026-10-21)

apps/web UI (SPEC §15, §16) over packages/editor, scene and claims. Base check first: Run 8a was
ACCEPTED (merged as PR #11, `main` = f48f0eb; the `run-8a` tag is not placed, so the add-only
guard still compares with `run-7`, and Run 8a's test files were treated as frozen too: this run
only adds lines to them). `pnpm install && pnpm verify` was green locally on f48f0eb (1684
tests), and ci, deploy and nightly were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39556284269,
https://github.com/youseng/geomira/actions/runs/39556284361,
https://github.com/youseng/geomira/actions/runs/39556284327).

Every criterion holds: the Playwright flows are green locally and in CI (34 tests: 18 new, and
Run 7's 8 on both the desktop and the phone), the long-task measurement is pasted below
(largest main-thread task during a local and a global test: 2.7 and 5.9 ms in CI, 3.5–11.2 ms
locally; budget 16 ms; no Long Task), verify is green locally and in CI (table under "CI on GitHub").

## Done (each item → the test file that proves it)

0. **Note C, its own commit 52e1942**: automatic labels of nearby points avoid each other
   (packages/scene `labels.ts`, new `label-box.ts`): labels with a fixed direction (explicit
   `label_angle`/`label_dist`, non-point labels) are placed first and never moved; automatic point
   labels, in draw order, take Run 7's best direction unless its estimated box overlaps an
   earlier label, then the next ranked direction that keeps ≥ 20° from the curves through the
   point, else the best one (fallback). Deterministic. → `packages/scene/test/label-collision.test.ts`
   (boxes, explicit offsets untouched, never onto a curve, fallback, determinism, a property over
   random point sets), `apps/web/test/label-collision.test.ts` (nine-point circle: M_a and D; every
   example, desktop and mobile canvases; the mobile-size checks FAIL on the old placement, the
   desktop-size ones already passed). Updated
   baseline: nine-point-circle-mobile (the only image whose pixels changed: "M_a" and "D" no
   longer overlap); all baselines were regenerated again in step 2 for the new layout.
1. **The panels' logic in the packages (note A), commit cc9ac06**, tests first:
   - claims `verdict-line.ts`: the SPEC §10.5 wording, exactly "Holds in this configuration
     (local test, n = 200, exact over Q)"; tones (global verdicts are `info`, never red); the
     detail line with the seed; never the reserved words. → `packages/claims/test/verdict-line.test.ts`
     (incl. a real job, and a real orientation-dependent global run).
   - claims `figure-hypotheses.ts` (note B): every `assume` line on the current figure with the
     tester's checkAssumption, and "This figure is not acute: ∠B ≈ 104°" etc. →
     `packages/claims/test/figure-hypotheses.test.ts` (acute, band edge, comparisons of lengths and
     angles, scalene, convex, inside, in order, undefined arguments, refused kinds, agreement with
     the tester).
   - editor `command.ts` (command bar: a line is one replaceText edit, errors on line 1; GUI
     tools by id or label; completions from the registry, objects, keywords, claim and assumption
     kinds, tools), `keymap.ts` (shortcuts and help from the tool table), `panels.ts` (objects by
     layer with Undefined/Inexact reasons, badges by evalClaim, statement lines), `restore.ts`
     (startup and "Restore previous figure" while a link is open). →
     `packages/editor/test/command.test.ts`, `keymap.test.ts`, `panels.test.ts`, `restore.test.ts`.
2. **The web app, commit 057b2f0 (+ 939cf8a stylesheet split, 7804e0d review fixes, 8d637d2
   a deterministic cancel flow)**: Text (two-way, per-line
   diagnostics), Objects (by layer, reasons), Layers, Claims (live three-valued badges, local and
   global verdict lines, the global line by itself after the local one when there are `assume`
   lines or on demand, Open counterexample, hypotheses at their lines), Style (colour, width,
   dash, hidden, noimage, label text and offset, z), Help (from the keymap); the GUI tool bar with
   prompts; the command bar with completions; the canvas (tools by click, drag incl.
   drag-through, pan, pinch, wheel); the Web Worker host (runJob in 12 ms slices, progress every
   100 ms, cancel, started ahead of the first test); autosave, share links, Restore previous
   figure; the debug report from the header and from every internal-error message (note D).
   → `apps/web/test/test-runs.test.ts` (the run store and the worker messages), the frozen
   `App.test.tsx`, and the Playwright flows:
   - `e2e/flows-build.spec.ts`: triangle + circumcircle by mouse and by command bar give the
     IDENTICAL text; drag (rounded at the end, undo returns; a point that is not free pans
     instead); 50 random undo/redo steps, every step showing its text, redoing all returns the
     original; derived layer from a transform (picked in the Objects panel) and drag-through
     (dragging C* moves C); completions, a shortcut, the help.
   - `e2e/flows-claims.spec.ts`: local test → "Holds in this configuration (local test, n = 200,
     exact over Q)"; global test → "Configuration-dependent (global test, n = 200, exact over Q:
     … fail; no orientation-dependent selector)", tone info and not red; Open counterexample
     (the text changes, the badge becomes "false in this figure", the verdict is marked as about
     an earlier figure); with `assume acute` the global test follows by itself ("Holds across the
     declared configuration (…; n samples rejected by hypotheses; 100 mirrored)"); **note B**:
     an obtuse figure with `assume acute(A, B, C)` shows "This figure is not acute: ∠B ≈ 108.4°"
     at the assume line, the tests still run, and the line has no "hard to satisfy"; cancel;
     three-valued badges.
   - `e2e/flows-persist.spec.ts`: text panel two-way with diagnostics; objects with Undefined
     reasons; style incl. noimage written to the text; a share link opened over an autosave
     leaves the autosave untouched, Restore previous figure brings it back (and again back to the
     link); a damaged link is refused with its reason and the autosave opens instead; the debug
     report from the header and from an internal error ("Copy debug report").
   - `e2e/mobile.spec.ts` (390×664, touch through CDP): one-finger pan, two-finger pinch (zoom ×2
     exactly), a finger drag of a point, the panels (tabs, objects, claims, help, layers).
   - `e2e/long-task.spec.ts`: the 16 ms measurement (below).
3. **ADR-0013** (docs/adr/0013-web-app.md): the decisions above, and one deviation (decision 9).
4. The test-count floor is raised from 1684 to 1741 (docs/test-count.txt), the Vitest count of
   this run; the 34 Playwright tests are not part of it.

### Long-task measurement (SPEC §16: the main thread never blocks > 16 ms during a test)

A local test (n = 200) of `claim collinear(O, N, H)` with `assume acute(A, B, C)`, and the global
test that follows it by itself; measured inside the page with no Playwright action in the window,
in a Playwright project that runs alone after all others. `maxTask` = the longest task of the
page's main thread in a Chromium trace (wall clock, ms); `longTasks` = Long Tasks API entries
(≥ 50 ms); `maxPingGap` = the longest gap of a MessageChannel ping loop (ms).

```
CI, 660672d (https://github.com/youseng/geomira/actions/runs/39566456359):
main thread during a test (measure): {"tasks":11759,"maxTask":5.9,"longTasks":[],"pingGaps":11679,"maxPingGap":6}
CI, 8d637d2 (https://github.com/youseng/geomira/actions/runs/39568173075, the last code commit):
main thread during a test (measure): {"tasks":9950,"maxTask":2.7,"longTasks":[],"pingGaps":9859,"maxPingGap":2.8}
local (4 cores), 8d637d2, final run (34 passed):
main thread during a test (measure): {"tasks":25237,"maxTask":3.8,"longTasks":[],"pingGaps":25168,"maxPingGap":3.7}
local, 8d637d2, twice under the Pages base path (GEOMIRA_BASE=/geomira/, as deploy.yml):
{"tasks":16547,"maxTask":4.6,"longTasks":[],"pingGaps":16492,"maxPingGap":4.7}
{"tasks":16911,"maxTask":3.5,"longTasks":[],"pingGaps":16854,"maxPingGap":3.3}
local, 7804e0d: {"tasks":14749,"maxTask":5.2,"longTasks":[],"pingGaps":14692,"maxPingGap":5.1}
local, earlier full runs of the same spec (660672d and before):
{"tasks":25498,"maxTask":3.5,"longTasks":[],"pingGaps":25437,"maxPingGap":3.6}
{"tasks":14170,"maxTask":5.1,"longTasks":[],"pingGaps":14114,"maxPingGap":5.3}
{"tasks":16586,"maxTask":4.4,"longTasks":[],"pingGaps":16531,"maxPingGap":4.5}
{"tasks":21515,"maxTask":11.2,"longTasks":[],"pingGaps":21457,"maxPingGap":11.4}
```

Before the measurement got its own project, it ran beside another browser (two Playwright
workers) and measured 20.3 ms once in 12 repeats (OS contention: the same figure measured ≤ 6 ms
in six fresh browsers run alone); and before it excluded Playwright's own actions from the
window and the page started the worker ahead of the first test, its ping loop measured gaps of
up to 15.9 ms around the click (Playwright's actionability checks run on the page's main thread;
a trace showed the page's own tasks at ≤ 6 ms). Both are addressed as described (ADR-0013
decisions 7 and 12).

Information (not a criterion of this run): the editor's drag step at 300 objects (stress-300,
Node, medians of 120 moves) costs applyEdit dragMove 1.6 ms, buildScene 0.7 ms, layout 3.1 ms,
print 0.4 ms; Run 7's frame benchmark (SPEC §17 budget 8 ms) still measures the Run 7 path:
desktop drag median 5.5 ms, mobile 6.1 ms in the final local run; 5.7 ms on the desktop in CI
(8d637d2).

## Not done

Nothing in Run 8b's scope. Not started (later runs): the views UI and the no-worker 16 ms slicing
from file:// (v1.1), exports of the display values (export run), the frame benchmark through the
editor's drag path and React (see the information above).

## Known bugs

None known. Found and fixed during the run:

- (7804e0d, found on review, e2e check first) At startup an invalid share link's notice was
  cleared by the next successful edit (the fit of the figure that opened instead): error and
  information notices now stay until dismissed; refusals still clear on the next success. The
  "Revert text" button took the focus from the text field, whose blur applied the very text it
  was meant to revert.

- (8d637d2, found by CI) The deploy workflow's e2e run on 660672d failed
  (https://github.com/youseng/geomira/actions/runs/39566456364): the cancel flow clicked Cancel
  through Playwright after the global test had already finished, and waited until it timed out
  (the test's own race; the app was right). The flow now starts the test and cancels it one
  macrotask later inside the page, and requires "Global test: cancelled after n of 200
  figures": 20 repeats green locally, the whole suite twice under the Pages base path.

Before the commits:

- The first version of the long-task test measured Playwright's own locator polling (it forces
  style and layout on the page's main thread) and the worker's creation on the first click; the
  test now measures with no Playwright action in the window, and the page starts the worker early.
- The e2e helpers first aimed with the canvas's fractional bounding box while the page maps with
  its whole-pixel client size (0.2 px off, visible as B = (5, 0.9959)); they now use the page's
  own mapping. The 0.4 px at most between the canvas bitmap (whole CSS px) and its box is below
  the drag-end rounding (0.1 px is kept only when nothing moves visibly).
- A text read right after a command could precede the panel's update (a flaky undo/redo
  expectation); text assertions now wait for the expected lines.

## Uncertain

- **Entropy (ADR-0013 decision 9, a deviation from note A)**: the worker draws the mod-p rung's
  randomness from `crypto.getRandomValues` through num's `cryptoSource` itself, instead of the
  main thread supplying it (a function cannot be posted; a pool would need a bound on the rung's
  consumption). Please confirm, or say how the main thread should supply it.
- **Verdict wording (ADR-0013 decision 2)**: the line is the brief's example; counts appear only
  where they add something (mixed rungs, fewer valid than tested, rejected, mirrored, a
  shortfall); the seed and tally are in the detail line under it. Please confirm.
- **"Restore previous figure" while a link is open (decision 8)**: offers the autosave
  (`current`), and the link's text becomes `previous`.
- **The 16 ms measurement (decision 12)** is per main-thread task in a trace, with the
  measurement running alone; the ping loop's gap is reported, not asserted.
- No mathematical facts were used beyond earlier runs' (no contest problems); the flows use the
  orthocentre identity ∠BHC + ∠A = 180° for acute triangles, already in Run 5's tests.

## Changed frozen tests

No line of a file frozen at `run-7` was modified or removed (`add-only: frozen tests compared
with run-7, 0 violation(s)`), and none of Run 8a's test files either. Lines were ADDED to:
packages/scene/test/exports.test.ts (5: `./label-box`), packages/claims/test/exports.test.ts (7:
`./verdict-line`, `./figure-hypotheses`), packages/editor/test/exports.test.ts (14: `./command`,
`./keymap`, `./panels`, `./restore`). The six screenshot baselines of `e2e/scene.spec.ts` were
regenerated (images, not test code: note C, then the new layout's smaller canvas);
`apps/web/playwright.config.ts` assigns the new specs to projects (Run 7's specs still run on
both desktop and mobile).

## Acceptance command output

### Local, 8d637d2 (`pnpm install && pnpm verify`; the STATUS commit after it changes only docs)

```
All matched files use Prettier code style!
✔ no dependency violations found (408 modules, 2340 dependencies cruised)
ok   tolerance: 531 files scanned, 0 violation(s)
ok   file-length: 531 files scanned, 0 violation(s)
ok   test-count: 1741 tests, floor 1684, 0 violation(s)
ok   disabled-tests: 531 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-7, 0 violation(s)
ok   forbidden-words: 531 files scanned, 0 violation(s)
 Test Files  168 passed (168)
      Tests  1741 passed (1741)
 claims/src        |   95.57 |    87.43 |   99.45 |   97.81 |
 editor/src        |   93.51 |    87.11 |   98.66 |   97.16 |
 kernel/src        |   98.48 |    95.78 |   99.73 |   98.96 |
 lang/src          |   97.65 |    92.99 |   99.72 |   98.53 |
 scene/src         |   97.67 |    90.34 |     100 |   98.41 |
Statements   : 97.18% ( 8285/8525 )
Branches     : 92.24% ( 6756/7324 )
Lines        : 98.49% ( 6891/6996 )
verify exit=0
```

The scene and web laws also pass at NIGHTLY=1 scale locally (`NIGHTLY=1 npx vitest run
packages/scene apps/web`: 23 files, 115 tests).

### Playwright, local, 8d637d2 (`pnpm build && pnpm e2e`, list reporter, durations removed)

```
✓   1 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓   3 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓   4 [mobile] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓   2 [mobile] › e2e/mobile.spec.ts:50:1 › pan with one finger, pinch with two
✓   6 [mobile] › e2e/mobile.spec.ts:80:1 › drag a point with a finger; the text follows
✓   7 [mobile] › e2e/mobile.spec.ts:90:1 › the panels work on a phone: tabs, objects, claims, command bar
✓   8 [mobile] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas
frame time (mobile): {"objects":300,"drag":{"frames":120,"median":6.099999999627471,"p95":16.90000000037253,"max":298.09999999962747},"pan":{"frames":120,"median":3.5,"p95":6.400000000372529,"max":330.30000000074506}}
✓   5 [mobile] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓  10 [mobile] › e2e/scene.spec.ts:50:3 › HiDPI › the canvas has devicePixelRatio device pixels per CSS pixel
✓  11 [mobile] › e2e/scene.spec.ts:61:1 › hiding the source layer draws the coincident images (image only view)
✓   9 [desktop] › e2e/flows-build.spec.ts:8:1 › triangle and circumcircle by mouse and by command bar give the identical text
✓  12 [mobile] › e2e/scene.spec.ts:71:1 › pan, zoom and fit change the picture; fit restores it
✓  13 [desktop] › e2e/flows-build.spec.ts:44:1 › dragging a free point moves it, rounds it at the end, and undo returns
✓  15 [desktop] › e2e/flows-claims.spec.ts:15:1 › local test, then global test, then open the counterexample
✓  16 [desktop] › e2e/flows-claims.spec.ts:53:1 › with assume lines the global test follows the local test by itself
✓  14 [desktop] › e2e/flows-build.spec.ts:69:1 › 50 random undo/redo steps: every step shows its text; redoing all returns the original
✓  17 [desktop] › e2e/flows-claims.spec.ts:68:1 › a figure that violates an assume line says so at that line, and the tests still run
✓  19 [desktop] › e2e/flows-claims.spec.ts:89:1 › cancel stops a running test; badges are three-valued
✓  18 [desktop] › e2e/flows-build.spec.ts:116:1 › a derived layer from a transform, its images, and dragging an image moves its source
✓  21 [desktop] › e2e/flows-build.spec.ts:134:1 › command bar: completions from the registry; shortcuts and help from the keymap
✓  20 [desktop] › e2e/flows-persist.spec.ts:8:1 › text panel: two-way, with per-line diagnostics
✓  22 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: euler-line
✓  23 [desktop] › e2e/flows-persist.spec.ts:28:1 › objects panel lists Undefined reasons; style panel edits the text
✓  24 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: nine-point-circle
✓  26 [desktop] › e2e/scene.spec.ts:19:3 › screenshot baseline: reflection-layer
✓  25 [desktop] › e2e/flows-persist.spec.ts:43:1 › opening a share link keeps the autosave; Restore previous figure brings it back
✓  28 [desktop] › e2e/flows-persist.spec.ts:77:1 › a damaged share link is refused with its reason; the autosave opens instead
✓  29 [desktop] › e2e/flows-persist.spec.ts:94:1 › the debug report is reachable from the page and from an internal error
✓  30 [desktop] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas
frame time (desktop): {"objects":300,"drag":{"frames":120,"median":5.5,"p95":8.799999999813735,"max":581.7999999998137},"pan":{"frames":120,"median":2.599999999627471,"p95":6.2999999998137355,"max":519.5}}
✓  27 [desktop] › e2e/scene.spec.ts:28:1 › frame time at 300 objects (SPEC §17: drag frame ≤ 8 ms)
✓  31 [desktop] › e2e/scene.spec.ts:50:3 › HiDPI › the canvas has devicePixelRatio device pixels per CSS pixel
✓  32 [desktop] › e2e/scene.spec.ts:61:1 › hiding the source layer draws the coincident images (image only view)
✓  33 [desktop] › e2e/scene.spec.ts:71:1 › pan, zoom and fit change the picture; fit restores it
main thread during a test (measure): {"tasks":25237,"maxTask":3.8,"longTasks":[],"pingGaps":25168,"maxPingGap":3.7}
✓  34 [measure] › e2e/long-task.spec.ts:53:1 › the main thread never blocks for more than 16 ms during a local and a global test
34 passed
```

### CI on GitHub

| commit  | what                                         | ci (typecheck, lint, test, rules, e2e)                                  | deploy (build and e2e under the Pages base path)                                                 |
| ------- | -------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 52e1942 | step 0: note C (labels)                      | https://github.com/youseng/geomira/actions/runs/39559846004 success     | https://github.com/youseng/geomira/actions/runs/39559845971 success                              |
| 660672d | steps 1–2 and ADR-0013 (pushed together)     | https://github.com/youseng/geomira/actions/runs/39566456359 success     | https://github.com/youseng/geomira/actions/runs/39566456364 **failure** (the cancel flow's race) |
| 7804e0d | review fixes (notices, Revert text)          | https://github.com/youseng/geomira/actions/runs/39567656690 cancelled   | https://github.com/youseng/geomira/actions/runs/39567656658 success                              |
| 8d637d2 | deterministic cancel flow (last code commit) | **https://github.com/youseng/geomira/actions/runs/39568173075 success** | https://github.com/youseng/geomira/actions/runs/39568173065 success                              |

The ci run of 7804e0d was cancelled by the workflow's concurrency rule when 8d637d2 was pushed.
The deploy failure on 660672d is the race fixed in 8d637d2 (see "Known bugs"). The nightly
workflow's push trigger did not run (no change to scripts/mutation-shards.ts); note G: the
nightly is not waited for. The STATUS commit after 8d637d2 changes only docs/STATUS.md and
docs/test-count.txt; its CI run is on the pull request.

## Requests

- Please confirm the readings under "Uncertain" (ADR-0013).
- The `run-8a` and `run-8b` tags are for the maintainer to place on the merges.
- Formatting: new files were formatted with Prettier (whitespace only); no `eslint --fix` or other
  automatic fix was run (note E); lint findings were fixed by hand.
- No runtime dependency was added (apps/web depends on the workspace packages @geomira/editor
  and @geomira/claims; zustand was not needed).

## Notes for later runs

- The page's store (`apps/web/src/store.ts`) is the place every new UI feature goes through;
  logic belongs in the packages (ADR-0013 decision 1).
- `e2e/helpers.ts` aims at world coordinates through the canvas's data attributes; new flows
  should assert on the text panel with `expectLines` (it waits for the panel).

---

## Run 8a: ACCEPTED (2026-10-21)

packages/editor (SPEC §12, §7 GUI choice), preceded by the display values (SPEC §6.2). Base
check first: Run 7 was ACCEPTED (tag `run-7` = `main` = 70a473b); `pnpm install && pnpm verify`
was green locally on it (1557 tests, add-only compared with `run-6`), and ci, deploy and nightly
were green in CI on that commit (https://github.com/youseng/geomira/actions/runs/39511564901,
https://github.com/youseng/geomira/actions/runs/39511564850,
https://github.com/youseng/geomira/actions/runs/39511565396).

**A red tier found during the run and fixed first**: the push of step 0 (10ae9a1) ran the
nightly test job (it changed scripts/mutation-shards.ts), which failed
(https://github.com/youseng/geomira/actions/runs/39516403350): (1) note A's round-trip law
(Run 7, apps/web image-order.test.ts, NIGHTLY seed 11, case 1986) found a **Run 6 builder bug**
that the step-0 generator change exposed; (2) the step-0 display fuzz had no explicit time
limit. Both were reproduced locally and fixed in their own commit (0fa234d), with regression
tests; see "Known bugs". A full local NIGHTLY=1 run on 0fa234d then found two more, both in this
run's own tests (note C's continuity tracker, and a time limit), fixed in de266d3; the whole
suite then passed locally with NIGHTLY=1 (output below).

Every criterion holds: the fuzz counts are pasted below (500 runs per CI, 20,000 with
NIGHTLY=1, both green); verify is green locally and in CI (table under "CI on GitHub"). Editor
coverage 96.95% lines, 87.1% branches (gated like the other packages: 90 / 85).

## Done (each item → the test file that proves it)

0. **Display values, their own commit 10ae9a1 (ADR-0011)**: value kinds `angle_mark`,
   `segment_mark`, `text` and `string` (`DISPLAY_KINDS`, beside SPEC §4's `VALUE_KINDS`),
   capabilities `annotation` and `string`; tools `mark_angle(A, B, C[, arcs])` (the convex angle,
   stored counter-clockwise; an exact count 1–3), `mark_right(A, B, C)` (the right-angle style:
   decided with the band, Undefined unless the angle is right), `mark_segment(P, Q[, ticks])`,
   `text(P, "…")` (non-empty string),
   ONE compute<T> each in `packages/kernel/src/tools/marks.ts`, every degenerate case a test;
   `apply` maps marks and texts (an anti-similarity swaps an angle mark's arms, so the
   orientation reverses) and derived layers image them; string literals in the language as whole
   call arguments; P1–P3 generator coverage; scene shapes (pixel-sized mark paths, a text drawn
   as its label with a handle for hit-testing), kind order, bounds, labels, coincident images;
   docs/tools.md and docs/language.md regenerated. →
   `packages/kernel/test/degenerate.test.ts` and `helpers/degenerate-display.ts` (degenerate
   cases), `packages/kernel/test/tools.property.test.ts` with `helpers/display-properties.ts`
   (properties, images, reflection reverses orientation), `packages/lang/test/display-notation.test.ts`
   (notation; P1–P3 via the generator), `packages/scene/test/display-values.test.ts` (shapes,
   coincident-image rule), `packages/scene/test/laws/display-fuzz.test.ts` (L8, L9),
   `apps/web/test/laws/display-laws.test.ts` (L8/L9 through the renderer).
1. **State and applyEdit** (`src/state.ts`, `src/edit.ts`, `src/ui-edit.ts`, `src/claim-edit.ts`):
   every edit type (the kernel's DocEdits, claims and assumptions through packages/claims,
   `replaceText` through lang's `parseInto`, the document's `@viewport`, batches, drags, UI
   edits); total: a refusal returns the very same state with the reason; the text format's
   checks (`src/checks.ts`) and text order (`src/order.ts`) keep every state expressible (L5);
   selection, hover, active layer, tool and viewport outside history. → `test/edit.test.ts`.
   **History** with exact undo/redo, a drag gesture as one entry (moves coalesced, rounding
   inside it), bounded at 500. → `test/history.test.ts`, `test/drag.test.ts` (drag targets:
   free points, gliders of every form, images through `dragThrough`, texts; protocol).
2. **Drag-end rounding** (`src/rounding.ts`, `src/drag.ts`): the finer of 10^(⌊log10 scale⌋ − 4)
   and the largest power of ten g with g·zoom ≤ 0.1, decided exactly; gliders on parameter grids;
   images with the chain's scale factor; kept only if nothing moves more than 0.1 px. →
   `test/rounding.test.ts` (property: no rounded point — free, glider t / (u : v) / angle, image
   through ×3 and ×1/3 maps — moves by more than 0.1 px on screen; 200 runs per CI, 2,000 with
   NIGHTLY=1; the rounding is applied, and the definition prints as decimals without fractions,
   in more than 95% of drags).
3. **Tool state machine** (`src/tools.ts` data, `src/machine.ts` one machine, `src/create.ts`,
   `src/names.ts`) for point, glider, intersection, midpoint, line/segment/ray, parallel,
   perpendicular, perp bisector, bisector, circle (centre-point / 3 points), tangent, foot,
   reflect, polygon, the four marks, measure (distance, angle), claim, and "new derived layer
   from transform". → `test/machine.test.ts` (every tool builds; no tool is a stub).
   **GUI selector choice** (`src/choice.ts`, `src/options.ts`, `src/robust.ts`; ADR-0012
   decisions 12–14), on the kernel's candidates and selectors. → `test/choice.test.ts`
   (constructed situations for each step: other(P); same_side / opposite_side; on_arc; the
   largest margin within the kind; along / orient incl. tangents; near(P) for an incident point;
   refusals; L16), `test/robust.test.ts`, and **note C** `test/choice-robust.test.ts` (random
   figures, every intersection of six curve pairs, 200 local-regime copies each: the written
   selector is never a bare index, passes the language's checks, picks the clicked point in
   every judged copy, and is other / same_side / opposite_side / on_arc whenever one decides —
   brute force over every such selector of the construction).
4. **Autosave policy** (`src/autosave.ts`, pure), **share links** (`src/share.ts`, `#s=` +
   lz-string, verified by re-encoding) and the **debug report** (`src/report.ts`). →
   `test/persist.test.ts` (policy cases; L5 round trip on generated documents; damaged, cut and
   garbage links refused; report contents).
5. **Editor-level model-based fuzzing** (fc.commands, `test/laws/fuzz.test.ts`,
   `test/helpers/fuzz-commands.ts`): every edit type, undo/redo walks, replaceText, layer
   switches, drags (through images), tool inputs, garbage and out-of-order edits; after EVERY
   step L1 (finite values, incremental = full evaluation), L5 (print → parse equal up to ids
   and image-run order with lang's `sameUpToIds`; the share link decodes to the same text), L6
   (the model's own document stacks agree with every undo/redo by identity; undo∘redo returns
   the document), L7 (invariants), L13 (sync); a refusal returns the same state. 500 runs per
   CI, 20,000 with NIGHTLY=1 (counts below).
6. **ADR-0012** (docs/adr/0012-editor-core.md) records the editor's decisions; the editor joins
   the coverage gates; `test/exports.test.ts` pins its subpath surface.

### Fuzz counts

L14, the editor fuzz (`npx vitest run packages/editor/test/laws/fuzz.test.ts --reporter=verbose`,
on de266d3; maxCommands 25, seed 20261021). Every command is followed by L1, L5, L6, L7 and L13:

```
L14 editor fuzz: 500 runs; {"steps":8113,"applied":{"tool:click":180,"add":411,"docViewport":73,"updateRule":144,"move":82,"activeLayer":65,"remove":97,"addClaim":18,"undo":298,"redo":204,"addView":152,"dragStart":166,"dragMove":269,"dragCancel":31,"rename":62,"removeRule":67,"tool":59,"batch":87,"addAssumption":26,"tool:cancel":62,"hover":51,"updateLayer":167,"select":52,"dragEnd":89,"redefine":48,"style":59,"removeView":17,"setLayers":43,"removeAssumption":4,"replaceText":122,"addDerivedLayer":87,"addLayer":36,"applyView":21,"removeLayer":59,"viewport":19,"removeClaim":2,"tool:object":6},"refused":{"addAssumption":174,"tool:object":185,"addLayer":146,"setLayers":151,"rename":140,"addDerivedLayer":120,"docViewport":135,"dragEnd":278,"undo":206,"dragStart":201,"dragMove":470,"dragCancel":75,"batch":86,"removeAssumption":177,"removeView":78,"style":145,"redo":306,"renameClaim":87,"removeLayer":118,"redefine":123,"viewport":58,"addView":59,"add":141,"applyView":77,"tool:click":9,"tool:finish":69,"updateRule":37,"tool:text":73,"addClaim":193,"removeRule":126,"move":106,"replaceText":65,"hover":10,"remove":104,"removeClaim":105,"activeLayer":7,"updateLayer":26,"select":12},"maxObjects":41,"undo":298,"redo":204,"dragsThrough":111}
 ✓ L14: editor-level model-based fuzzing (500 runs, fc.commands) > every edit type, undo/redo, replaceText, layer switches, drags, tools, garbage: L1, L5, L6, L7, L13 after each step 22140ms
```

With NIGHTLY=1 (local, de266d3, part of the full NIGHTLY=1 suite below):

```
L14 editor fuzz: 20000 runs; {"steps":322087,"applied":{"tool:click":7197,"add":16757,"docViewport":2529,"updateRule":5555,"move":3297,"activeLayer":2235,"remove":3839,"addClaim":786,"undo":13282,"redo":9183,"addView":5595,"dragStart":6720,"dragMove":12001,"dragCancel":1090,"rename":2021,"removeRule":2212,"tool":2509,"batch":3429,"addAssumption":977,"tool:cancel":2465,"hover":2321,"updateLayer":6207,"select":2147,"dragEnd":3651,"redefine":1472,"style":2151,"removeView":572,"setLayers":1400,"removeAssumption":158,"replaceText":4708,"addDerivedLayer":2665,"addLayer":1759,"applyView":544,"removeLayer":2656,"viewport":631,"removeClaim":75,"tool:object":243,"renameClaim":48,"tool:text":2},"refused":{"addAssumption":6579,"tool:object":7279,"addLayer":5776,"setLayers":6054,"rename":5215,"addDerivedLayer":4689,"docViewport":4836,"dragEnd":11255,"undo":9072,"dragStart":8280,"dragMove":18004,"dragCancel":2576,"batch":4069,"removeAssumption":7255,"removeView":3274,"style":5369,"redo":13063,"renameClaim":3686,"removeLayer":4825,"redefine":5925,"viewport":1866,"addView":2023,"add":5795,"applyView":3212,"tool:click":108,"tool:finish":2449,"updateRule":1957,"tool:text":2481,"addClaim":6785,"removeRule":5191,"move":4051,"replaceText":2579,"hover":257,"remove":3607,"removeClaim":3713,"activeLayer":230,"updateLayer":1221,"select":392},"maxObjects":51,"undo":13282,"redo":9183,"dragsThrough":4533}
 ✓ L14: editor-level model-based fuzzing (20000 runs, fc.commands) > … L1, L5, L6, L7, L13 after each step 766354ms
```

(The 20,000-run fuzz takes about 13 minutes; the nightly test job's limit is 120 minutes.)

Note C (`test/choice-robust.test.ts`): judged = copies whose candidates neither met nor crossed
on the way and where the selector's value exists; every judged copy picks the followed point.

```
CI scale:      note C: tiers {"1":40,"2":29,"3":49}; {"cases":118,"copies":23600,"judged":21568,"met":1753,"crossed":242,"undefined":37}
NIGHTLY=1:     note C: tiers {"1":400,"2":303,"3":451}; {"cases":1154,"copies":230800,"judged":214993,"met":14661,"crossed":1087,"undefined":59}
```

Display values (step 0), NIGHTLY=1:

```
display fuzz: 2000 figures; items {"point":7509,"segment_mark":1194,"angle_mark":917,"text":1171}; L8 {"samples":56922,"cursors":11249,"hits":36586}
L8/L9 (generated): {"docs":1200,"views":3874,"numbers":453280,"refused":0,"drawCalls":633008,"samples":104706,"cursors":79002,"hits":153255}
note A (round trips that reordered objects): 42
```

## Not done

Nothing in Run 8a's scope. Not started (later runs): the web app's panels and the GUI wiring of
the editor, exports of the display values (the export run). No mutation config for
packages/editor was added (note G: informational; it would be sharded like the kernel).

## Known bugs

None known. Found and fixed during the run, each with a failing test first:

- **Run 6 builder (nightly, note A round trip, seed 11)**: `@layer b = image(T, one)
[exclude=X*,Y*]` beside `@layer two = image(T, one)` — the image Y* of an object defined later
  in the text was imaged into b in the same sync that created it, before the name Y* resolved,
  so the printed text of a valid document failed to parse ("the image name Y** of Y* in layer b
  is already used"). → syncDerived takes optional held sources (kernel `Held`), and the language
  holds back objects named in an active rule's exclude list. `packages/lang/test/exclude-forward.test.ts`
  (failed before the fix), `packages/kernel/test/derived-held.test.ts`.
- **Step-0 display fuzz** timed out at 2000 runs in CI (no explicit time limit) → 120 s, as the
  scene's other law fuzz.
- **Note C's tracker (this run's test, NIGHTLY=1, figure 75, l2 ∩ c2, copy 126)**: the first
  tracking step started with zero velocities, so two candidates that crossed inside it (through
  a tangency, each ending near where the other began) looked like two that barely moved; the
  tracker followed the wrong branch and judged a copy that is a configuration change, failing
  the exact selector other(E). → velocities from a first step of 2⁻²⁰ of the path, and a step
  over which the vector between the candidates turns by ≥ 90° is bisected (a meet inside a
  step). Many copies earlier counted as "crossed" are now counted as meets (CI scale: crossed
  859 → 242, met 1072 → 1753; judged 21632 → 21568 of 23600; 0 failures either way). The
  share-link round trip needed an explicit time limit at 1,000 runs.
- Found by the editor fuzz (fixed before the editor commits): a `move` could put a user object
  inside an image run, which the text cannot express (→ text order, `test/edit.test.ts` "keeps
  the document in text order"); a redefinition could change a kind under its dependents, which
  the text then refuses (→ `dependentsProblem`, "what the text format cannot hold"); a rename
  left stale Undefined reasons naming the old name in incremental values (→ renamed objects are
  re-evaluated, "a rename re-evaluates …").

## Uncertain

- **Display readings** (ADR-0011): `mark_angle` marks the CONVEX angle ∠ABC (undirected); the
  "right-angle style" is `mark_right`'s value and is never chosen automatically at 90°;
  `mark_right` is Undefined unless the angle is right (decided with the band); a string is a
  value (`string` kind) only as a whole call argument; counts are exact 1–3.
- **GUI choice tier 2 (ADR-0012 decision 13)**: SPEC §7 says "within a kind, the largest
  decision margin". The margin is read as a margin in standard deviations of the local noise,
  and an option below ROBUST_SIGMAS = 5 does not decide (the choice falls to along / orient).
  Please confirm this reading.
- **Tier 4** (`near(P)`) is reachable only for branchable tools without low-level selectors: every
  registry tool that can meet twice takes along / orient, so the test uses a test-only tool.
- **Text order** (ADR-0012 decision 7): moves into an image run are normalised, not refused.
- No mathematical facts were used beyond earlier runs' (no contest problems).

## Changed frozen tests

No line of a file frozen at `run-7` was modified or removed (`add-only: frozen tests compared
with run-7, 0 violation(s)`). Lines were ADDED (step 0, commit 10ae9a1) to:
packages/kernel/test/degenerate.test.ts (3), exports.test.ts (1), helpers/degenerate.ts (4),
helpers/fuzz-branch.ts (3: a guard against a free point beyond MAX_SCALE that the larger
registry exposed in the branch fuzz's misuse cases), helpers/l3-plans.ts (2),
helpers/similarity-gen.ts (20), radical.test.ts (4), registry.test.ts (4),
tools.property.test.ts (2), value.test.ts (2); packages/lang/test/helpers/gen-doc.ts (1) and
helpers/gen-expr.ts (2).

## Acceptance command output

### Local, de266d3 (`pnpm install && pnpm verify`; the STATUS commit after it changes only docs/STATUS.md)

```
All matched files use Prettier code style!
✔ no dependency violations found (373 modules, 2168 dependencies cruised)
ok   tolerance: 487 files scanned, 0 violation(s)
ok   file-length: 487 files scanned, 0 violation(s)
ok   test-count: 1684 tests, floor 1684, 0 violation(s)
ok   disabled-tests: 487 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-7, 0 violation(s)
ok   forbidden-words: 487 files scanned, 0 violation(s)
 Test Files  159 passed (159)
      Tests  1684 passed (1684)
 editor/src        |   92.94 |     87.1 |    98.4 |   96.95 |
Statements   : 97.14% ( 7957/8191 )
Branches     : 92.5% ( 6493/7019 )
Lines        : 98.49% ( 6623/6724 )
verify exit=0
```

### Local, de266d3, the whole suite with NIGHTLY=1 (`NIGHTLY=1 npx vitest run --reporter=verbose`)

```
 ✓ note C … > 100 random figures, every intersection of six curve pairs, 200 copies each 192802ms
 ✓ share links (law L5) > round trip … for generated documents 7857ms
 ✓ no rounded point moves by more than 0.1 px on screen > … 2098ms
 ✓ L14: editor-level model-based fuzzing (20000 runs, fc.commands) > … 766354ms
 Test Files  159 passed (159)
      Tests  1684 passed (1684)
   Duration  767.79s
```

### CI on GitHub

| commit  | what                                     | ci (typecheck, lint, test, rules, e2e)                                  | deploy                                                              |
| ------- | ---------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 10ae9a1 | step 0: display values                   | https://github.com/youseng/geomira/actions/runs/39516403374 success     | https://github.com/youseng/geomira/actions/runs/39516403362 success |
| 876ff36 | steps 1–5: editor, fuzz, ADR-0012        | https://github.com/youseng/geomira/actions/runs/39524413824 success     | https://github.com/youseng/geomira/actions/runs/39524413801 success |
| 0fa234d | nightly-tier fixes (exclude, time limit) | https://github.com/youseng/geomira/actions/runs/39525562569 success     | https://github.com/youseng/geomira/actions/runs/39525562583 success |
| de266d3 | note C tracker (last code commit)        | **https://github.com/youseng/geomira/actions/runs/39528640623 success** | https://github.com/youseng/geomira/actions/runs/39528640621 success |

The nightly workflow's push trigger ran only for 10ae9a1 (it changed scripts/mutation-shards.ts):
its test job failed (https://github.com/youseng/geomira/actions/runs/39516403350), for the two
reasons fixed in 0fa234d; the NIGHTLY=1 suite was then run locally on de266d3 (above). Note G:
the nightly is not waited for. The STATUS commit after de266d3 changes only docs/STATUS.md; its
CI run is on the pull request.

## Requests

- Please confirm the readings under "Uncertain" (ADR-0011, ADR-0012).
- lz-string 1.5.0 was added as a runtime dependency of packages/editor (CLAUDE.md lists it as
  allowed).
- The `run-8a` tag is for the maintainer to place on the merge of this run's PR.
- Formatting: new files were formatted with Prettier (whitespace only); no `eslint --fix` or
  other automatic fix was run (note E); lint findings were fixed by hand.

## Notes for later runs

- The web app: `applyEdit(state, edit, env)` for everything; `toolInput` for clicks
  (`hitTest(...)` result + world position); `toolUI(id)` for help and shortcuts.
- `encodeShare` / `decodeShare` and the autosave functions are pure; storage and timers belong
  to apps/web.

---

## Run 7: ACCEPTED (2026-10-20)

packages/scene and the apps/web canvas renderer (SPEC §13). Base check first: Run 6 was ACCEPTED
(tag `run-6` = `main` = 91b0b0f) and `pnpm install && pnpm verify` was green locally on it (1454
tests, add-only compared with `run-6`), with ci, deploy and tex green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39417439660,
https://github.com/youseng/geomira/actions/runs/39417439636,
https://github.com/youseng/geomira/actions/runs/39417439598). **But the base was red in CI's
nightly tier**: main's nightly `test` job (NIGHTLY=1) failed on 91b0b0f
(https://github.com/youseng/geomira/actions/runs/39417439506): law P1's fixed-point test fails at
seed 7, case 224 (a Run 6 printer bug, below). It was reproduced locally and fixed first, with a
regression test, in its own commit (8e150fb), before the renderer commit; see "Known bugs".

Every criterion holds: the laws are green (L8, L9 and note A's image-order law, counts below, also
at NIGHTLY=1 scale); the screenshot baselines are stable (generated locally with Playwright's
Chromium 1194, passed three repeats locally and in CI on another machine); frame time at 300
objects is pasted below (CI: drag frame median 3.5 ms, p95 6.3 ms; SPEC budget 8 ms); verify is
green locally and in CI (table under "CI on GitHub"). Scene coverage 98.89% lines, 91.23%
branches (gated like kernel, claims, lang: 90 / 85).

## Done (each item → the test file that proves it)

0. **Housekeeping (note H), its own commits 77b3a69, 97dc7b1, b1a3e1b, 4c71eb1, 93148e6**:
   nightly.yml shards mutation testing: `scripts/mutation-shards.ts` defines the matrix (num;
   the kernel in eleven shards; claims, whose full run took 47 min, stays whole), read by a
   `plan` job; every shard has its own incremental file under its own cache key
   (`stryker-<shard>-…`, falling back to the cache of the earlier, coarser shard that held its
   files), saves it and its report with actions/cache/save and upload-artifact under
   `if: always()`, and runs Stryker under `timeout 100m` inside a 120-minute job;
   `concurrency: nightly-${{ github.ref }}` cancels older runs; `plan` and the mutation jobs run
   only on schedule and workflow_dispatch (the push-triggered runs ran `test` and skipped both);
   a dispatch input `full` skips the cache restore, to measure full runs. The last kernel shard
   is "every other file under tools/" (negated globs), so no new tool file is ever left out;
   transforms.ts is cut into three line ranges (Stryker's `file:a-b`), only between top-level
   statements, because a mutant that spans a cut belongs to no range (96 + 107 + 230 = 433
   mutants, the same as the whole file). Each shard's score counts only its own mutants
   (`scripts/mutation-summary.ts`; see "Known bugs"). → `scripts/mutation-shards.test.ts` (the
   kernel shards partition stryker.kernel.json's files; the ranges tile the file; no top-level
   statement crosses a cut, checked to fail with a cut at line 128; named files exist),
   `scripts/mutation-summary.test.ts` (scope rule, every line in exactly one kernel shard, a
   new tools file goes to kernel-h, malformed reports are errors, no NaN).
   **Deviation from note H's "4 jobs"**, measured: with four shards the full runs took 51 and
   58 minutes (kernel-2, kernel-1) and more than 75 (kernel-3, kernel-4), not "well under an
   hour"; with eight, 9–53 minutes (kernel-h 53); with nine (lines.ts on its own), 2–57
   (transforms.ts alone 56.5), so transforms.ts was cut into three ranges (eleven).
   Timings and dispatch URLs: "Nightly (note H)" below.
1. **Red base fixed (Run 6 bug)**: the printer printed images' `style X*` lines in the document's
   order of a run of adjacent images; print() now prints runs in canonical order
   (`sortImageRuns`). → `packages/lang/test/print-image-order.test.ts` (failed before the fix),
   and P1's fixed-point test at NIGHTLY=1 (1000 documents) passes locally.
2. **ADR-0010** (docs/adr/0010-scene.md, note E): the pipeline (Scene of world shapes → layout →
   display list shared by renderer and hit-testing), viewport rules, layer set semantics, the
   stable draw-order keys, style inheritance of images, three new Style fields, the
   coincident-image decision, label grammar and placement, clipping, hit-testing and virtual
   hits, the renderer, and where each law lives.
3. **viewport.ts** (world y up ↔ screen y down only here; viewProblem; pan, zoom about an anchor,
   fit) → `packages/scene/test/viewport.test.ts`. **clip.ts** (lines by slabs incl. through a
   corner, rays, segments, empty ranges, carriers 1e308 away; circles by edge crossings incl.
   radius 1e12; arcs; polygons) → `packages/scene/test/clip.test.ts`.
4. **SceneBuilder** (build.ts): layer set semantics (visible iff any layer visible, drawn once in
   the highest visible layer, whose opacity it takes), hidden styles, Undefined/Inexact listed
   with reasons and never drawn, z-order (layer order, style z, kind, origin, rule positions),
   sanitised styles, managed images styled like their sources unless overridden (labels: source
   label + suffix) → `packages/scene/test/build.test.ts`, `coincide.test.ts`,
   `shapes.test.ts`.
5. **Coincident images** (note B): uses BAND from tolerance.ts and the kernel's measures
   (signNormalized, rootGap); points on the mirror line, the mirror line itself, an "image only"
   view (source layer hidden), the BAND boundary (0.9·BAND hidden, 1.1·BAND drawn, beyond EPS
   inside BAND hidden), chains X**, point-set coincidence (swapped segment ends, permuted
   polygon vertices; an opposite ray is not coincident) → `packages/scene/test/coincide.test.ts`;
   in the browser → `apps/web/e2e/scene.spec.ts` ("image only view").
6. **labels.ts / label-text.ts**: grammar with `_`, `_{…}`, `^`, primes, `*` raised, Greek escapes,
   total on any string; anchors per kind; offsets (angle, pixels) from `label_angle` /
   `label_dist`; automatic direction avoiding curves through the point →
   `packages/scene/test/label-text.test.ts`, `labels.test.ts`.
7. **hit.ts**: hits on the display list (dots, strokes with half their width, fills by nonzero
   winding), top first; virtual hits (intersection of two curves, point on a curve, free);
   nothing undrawn is hittable → `packages/scene/test/hit.test.ts`.
8. **Style fields `z`, `labelAngle`, `labelDist`** and the language keys `z`, `label_angle`,
   `label_dist` (ADR-0010 decision 6; ADR-0009's EBNF and docs/language.md updated; the P1–P3
   generator draws them) → `packages/lang/test/scene-style.test.ts`, P1–P3.
9. **Canvas renderer** (apps/web/src/render.ts): a pure function of display list and {hover,
   selection}; HiDPI by setTransform(dpr) on a canvas of css × dpr pixels; draws exactly the
   display list's paths → `apps/web/test/render.test.ts` (recording context: same geometry
   calls as the display list for every example; deterministic; dpr; colour defaults; halos;
   refused view; sub/superscripts), `apps/web/e2e/scene.spec.ts` (HiDPI: canvas.width = 2 ×
   clientWidth at deviceScaleFactor 2).
10. **Development page** (App.tsx, Board.tsx, SidePanel.tsx, figure.ts): pick an example (the
    eight examples/*.geo and a generated 300-object figure), pan (drag), zoom (wheel, buttons),
    fit, toggle layers (document edits), click to select, hover, Undefined objects listed with
    reasons, "Measure frame time" → `apps/web/test/figure.test.ts`, `apps/web/e2e/scene.spec.ts`
    (pan/zoom/fit restores the fitted picture), the frozen `App.test.tsx` and `shell.spec.ts`.
11. **Laws L8, L9** on documents of the language's generator (printed and parsed) and on the
    examples, in fitted desktop and mobile views, zoomed views and a view whose corner lies on a
    line, through the renderer → `apps/web/test/laws/scene-laws.test.ts`; on extreme figures
    (coordinates to 1e150 and 1e-150, any zoom, refused views) →
    `packages/scene/test/laws/fuzz.test.ts`. **Note A's law** (permuting images inside runs of
    adjacent images changes neither scene nor hits; and the same through a text round trip) →
    `apps/web/test/laws/image-order.test.ts`; checked to fail when the draw key uses the object
    index (temporary local mutation, reverted).
12. **Playwright**: screenshot baselines of euler-line, nine-point-circle and reflection-layer
    (desktop 1280×720 and mobile 390×664; `maxDiffPixelRatio` 0.002 for text anti-aliasing),
    frame time at 300 objects (asserts median ≤ 8 ms) → `apps/web/e2e/scene.spec.ts`,
    baselines in `apps/web/e2e/scene.spec.ts-snapshots/`.
13. scene joins the coverage gate (90 / 85); the test-count floor is raised from 1454 to 1557
    (docs/test-count.txt; 1550 in 7434d62, 1557 with the STATUS commit).

### Law counts (one CI run; NIGHTLY=1 runs ten times as many, also green locally)

| law                                       | inputs                                                                                                       | result |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------ |
| L8/L9, generated documents (parsed)       | 120 documents, 387 views; 42,171 numbers finite; 59,126 canvas calls; 9,732 drawn samples hit; 7,625 cursors | holds  |
| L8/L9, examples and the 300-object figure | 9 documents, 32 views; 15,473 numbers; 18,981 canvas calls; 7,176 drawn samples hit; 776 cursors             | holds  |
| L8/L9, extreme figures (scene level)      | 200 figures (45 views refused, with reason); 15,905 numbers; 2,508 samples; 1,207 cursors, 1,909 hits        | holds  |
| note A: permuted image runs               | 300 documents, 207 runs of ≥ 2 adjacent images, 395 images moved: scene and hits equal                       | holds  |
| note A: text round trip                   | 200 documents (3 reordered by the round trip): scenes equal up to ids                                        | holds  |
| NIGHTLY=1 (local)                         | 1,200 generated documents / 3,860 views; 2,000 extreme figures; 3,000 permuted documents; 2,000 round trips  | holds  |

### Frame time (SPEC §17: drag frame ≤ 8 ms at 300 objects)

A drag frame = move the first free point (document edit, incremental evaluation, scene, layout,
canvas drawing); a pan frame = layout and drawing. 120 frames each after 20 warm-up frames,
main-thread time (performance.now), Playwright's Chromium 1194.

| where           | project | drag median | drag p95 | pan median | pan p95 |
| --------------- | ------- | ----------- | -------- | ---------- | ------- |
| CI (788863a)    | desktop | 3.5 ms      | 6.3 ms   | 2.4 ms     | 3.2 ms  |
| CI (788863a)    | mobile  | 3.9 ms      | 6.3 ms   | 2.4 ms     | 3.3 ms  |
| local (4 cores) | desktop | 5.2 ms      | 11.2 ms  | 3.0 ms     | 5.0 ms  |
| local (4 cores) | mobile  | 5.7 ms      | 11.9 ms  | 3.3 ms     | 6.6 ms  |

### Nightly (note H)

Every dispatch ran on this branch (`workflow_dispatch`); minutes are the Stryker step of each
shard job (from the jobs' step timestamps); every listed shard finished unless stated.

| dispatch                                                        | commit      | split           | mode                                       | Stryker minutes per shard                                                                                                               | result                                                                                                       |
| --------------------------------------------------------------- | ----------- | --------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| https://github.com/youseng/geomira/actions/runs/39420099935     | 77b3a69     | 4 kernel shards | full (no caches yet)                       | kernel-2 51, kernel-1 58.5, kernel-3 and kernel-4 > 75 (cancelled by the next push)                                                     | not "well under an hour": split again                                                                        |
| https://github.com/youseng/geomira/actions/runs/39430453338     | 97dc7b1     | 8               | full, except a–d seeded from their parents | h 52.6, f 37, g 37, e 9, a–d ≈ 1                                                                                                        | success                                                                                                      |
| https://github.com/youseng/geomira/actions/runs/39439262911     | b1a3e1b     | 9               | `full=true`                                | num 3.1, a 1.7, b (all of transforms.ts) 56.5, c 10.2, d 22.4, e 31.5, f 38.8, g 12.8, h 34.1, i 17.7, claims 46.8                      | success; transforms.ts split next                                                                            |
| https://github.com/youseng/geomira/actions/runs/39452929337     | 4c71eb1     | 11              | incremental                                | every shard 0.3–1.7                                                                                                                     | success (its scores were miscounted: "Known bugs")                                                           |
| **https://github.com/youseng/geomira/actions/runs/39457336299** | **93148e6** | **11**          | **`full=true`**                            | **num 3.1, a 1.6, b 1.9, c 29.3, d 27.2, e 36.2, f 37.3, g 34.3, h 35.1, i 15.8, j 3.6, k 10.0, claims 47.2**                           | **success: every shard finished, longest 47.2 (claims), kernel ≤ 37.3**                                      |
| **https://github.com/youseng/geomira/actions/runs/39465526916** | **93148e6** | **11**          | **incremental (second dispatch)**          | **every shard restored its cache; Stryker 0.15–1.6 (num 0.15, claims 0.5, a 0.55, j 0.57, e/d/h/i/b/c 0.9–1.0, g 1.1, f 1.55, k 1.55)** | **success: incremental, minutes not hours; whole run 4.8 min (the NIGHTLY=1 test job, 4.5, is the longest)** |

The NIGHTLY=1 `test` job passed in each of the last five dispatches. The same shard took
different times in different full runs (c: 10.2 and 29.3 minutes on unchanged code); the
runners' speed varies, so the margin under the 100-minute Stryker limit (about 53 minutes for
the slowest shard) is the figure to watch, not "under an hour". Splitting transforms.ts took it
from 56.5 minutes whole to 1.9 + 3.6 + 10.0 in parallel; the reason for so large a drop is not
established (the ranges hold the same 433 mutants, checked locally).

## Not done

Nothing in Run 7's scope. Not started (later runs): the editor (tools, selection state, label
drags writing `label_angle` / `label_dist`), export, the text panel. `mark_angle`,
`mark_right`, `mark_segment` and `text` (SPEC §6.2 display tools): see "Requests".

## Known bugs

None known. Found and fixed during the run, each with a test in the same commit:

- **Run 6 printer (red base)**: images' style lines followed the document's image-run order, so
  print∘parse∘print ≠ print after edits (nightly P1, seed 7) → canonical run order in print();
  `packages/lang/test/print-image-order.test.ts`.
- Hover stayed on an object after the pointer left the canvas (found by the pan/zoom/fit e2e
  test) → cleared on pointerleave; `apps/web/e2e/scene.spec.ts`.
- Polygon fills were hit-tested even-odd while the canvas fills nonzero (found while writing the
  L8 check) → nonzero winding; L8 laws.
- Nightly scores of seeded shards were not the shard's own (found in the incremental dispatch
  39452929337, where the three transforms.ts range shards each printed 225 detected, 0
  undetected): Stryker 10's incremental mode keeps old results of mutants outside the current
  `--mutate` scope in the report (IncrementalDiffer, "old mutants that didn't run this time
  around aren't forgotten"), so the old summary counted them. → `scripts/mutation-summary.ts`
  counts only the shard's own mutants and prints how many others were carried;
  `scripts/mutation-summary.test.ts`. The scores of that dispatch are not used below.

Known limitation (not a bug of the stated rules): labels avoid curves through their point but
not other labels, so two close points can have overlapping labels (nine-point-circle: M_a and
D); the editor run can set `label_angle`.

## Uncertain

- **Readings to confirm** (ADR-0010): an object in several layers is drawn once, in its highest
  visible layer, with that layer's opacity; layer order outranks style z; points are labelled by
  name by default and other kinds only with a label text; an image's label is its source's label
  plus the suffix; hidden is inherited by images; "the source is drawn" includes a source that
  is itself a hidden coincident image (chains); labels are not hit-tested; virtual hits as
  defined in decision 13.
- **"Virtual hits"** in the brief is read as the intersection / point-on-curve / free position
  under the cursor (what a click would create); if something else was meant, hit.ts is the
  place.
- **Screenshot tolerance**: `maxDiffPixelRatio: 0.002` (≈ 1,500 px of 720k) absorbs text
  anti-aliasing differences between machines; geometry differences are far larger. CI passed
  with the locally generated baselines.
- No mathematical facts were used beyond Run 6's examples (unchanged).

## Changed frozen tests

No line of a file frozen at `run-6` was modified or removed (`add-only: frozen tests compared
with run-6, 0 violation(s)`). Lines were ADDED to one test helper: `packages/lang/test/helpers/
gen-doc.ts` (three lines drawing the new style fields, plus a comment).

## Acceptance command output

### Local, 93148e6 (`pnpm install && pnpm verify`; the STATUS commit after it changes only docs/STATUS.md and docs/test-count.txt)

```
All matched files use Prettier code style!
✔ no dependency violations found (328 modules, 1825 dependencies cruised)
ok   tolerance: 439 files scanned, 0 violation(s)
ok   file-length: 439 files scanned, 0 violation(s)
ok   test-count: 1557 tests, floor 1550, 0 violation(s)
ok   disabled-tests: 439 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-6, 0 violation(s)
ok   forbidden-words: 439 files scanned, 0 violation(s)
 Test Files  142 passed (142)
      Tests  1557 passed (1557)
 scene/src         |   98.15 |    91.23 |     100 |   98.89 |
Statements   : 97.77% ( 6811/6966 )
Branches     : 93.32% ( 5441/5830 )
Lines        : 98.79% ( 5679/5748 )
verify exit=0
```

### Laws (`npx vitest run packages/scene apps/web --reporter=verbose`, excerpts; NIGHTLY=1)

```
scene fuzz: 2000 figures, 162657 numbers finite, 407 views refused; L8 {"samples":28693,"cursors":12943,"hits":21468}
note A (permuted image runs): {"docs":3000,"runs":2204,"moved":3865}
L8/L9 (generated): {"docs":1200,"views":3860,"numbers":451244,"refused":0,"drawCalls":630359,"samples":103123,"cursors":78800,"hits":156373}
L8/L9 (examples): {"docs":9,"views":32,"numbers":15473,"refused":0,"drawCalls":18981,"samples":7176,"cursors":776,"hits":8739}
note A (round trips that reordered objects): 37
      Tests  91 passed (91)
```

### Playwright in CI (788863a, `pnpm e2e`)

```
Running 16 tests using 2 workers
  ✓ [desktop] screenshot baseline: euler-line / nine-point-circle / reflection-layer
  ✓ [mobile]  screenshot baseline: euler-line / nine-point-circle / reflection-layer
frame time (mobile): {"objects":300,"drag":{"frames":120,"median":3.9,"p95":6.3,"max":239.7},"pan":{"frames":120,"median":2.4,"p95":3.3,"max":228.7}}
frame time (desktop): {"objects":300,"drag":{"frames":120,"median":3.5,"p95":6.3,"max":517},"pan":{"frames":120,"median":2.4,"p95":3.2,"max":627.2}}
  ✓ HiDPI, image only view, pan/zoom/fit, shell (both projects)
  16 passed (9.2s)
```

(The max is a single outlier frame per series, cause not investigated; the e2e test asserts
the median against the 8 ms budget; p95 is also under 8 ms in CI, not locally.)

### CI on GitHub

| commit  | what                                       | ci (typecheck, lint, test, rules, e2e)                                  | deploy                                                              |
| ------- | ------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 788863a | renderer, laws, e2e                        | https://github.com/youseng/geomira/actions/runs/39426333639 success     | (not recorded)                                                      |
| 4c71eb1 | nightly shards                             | https://github.com/youseng/geomira/actions/runs/39452924789 success     | https://github.com/youseng/geomira/actions/runs/39452924994 success |
| 93148e6 | scoped mutation summary (last code commit) | **https://github.com/youseng/geomira/actions/runs/39457326001 success** | https://github.com/youseng/geomira/actions/runs/39457325984         |

The STATUS commit after 93148e6 changes only docs/STATUS.md and docs/test-count.txt; its CI run
is on the pull request.

### Mutation (informational until v1.1, note F)

Latest scores, from the `full=true` dispatch on **93148e6**
(https://github.com/youseng/geomira/actions/runs/39457336299), each counted on the shard's own
mutants (Killed + Timeout detected; Survived + NoCoverage undetected; compile errors not
counted):

```
num mutation score: 89.06% (627 detected, 77 undetected; target 80%, gated from v1.1)
kernel-a mutation score: 89.47% (17 detected, 2 undetected; target 75%, gated from v1.1)
kernel-b mutation score: 100.00% (18 detected, 0 undetected; target 75%, gated from v1.1)
kernel-c mutation score: 99.48% (190 detected, 1 undetected; target 75%, gated from v1.1)
kernel-d mutation score: 99.46% (183 detected, 1 undetected; target 75%, gated from v1.1)
kernel-e mutation score: 98.86% (174 detected, 2 undetected; target 75%, gated from v1.1)
kernel-f mutation score: 99.56% (225 detected, 1 undetected; target 75%, gated from v1.1)
kernel-g mutation score: 98.97% (193 detected, 2 undetected; target 75%, gated from v1.1)
kernel-h mutation score: 100.00% (158 detected, 0 undetected; target 75%, gated from v1.1)
kernel-i mutation score: 100.00% (78 detected, 0 undetected; target 75%, gated from v1.1)
kernel-j mutation score: 90.63% (29 detected, 3 undetected; target 75%, gated from v1.1)
kernel-k mutation score: 100.00% (175 detected, 0 undetected; target 75%, gated from v1.1)
claims mutation score: 73.21% (1082 detected, 396 undetected; target 75%, gated from v1.1)
```

Kernel total (the shards partition it): 1440 detected, 12 undetected, **99.17%**. claims is
below its 75% target (informational until v1.1; Run 7 did not change packages/claims). Mutation
configs exist only for num, kernel and claims; scene has none yet.

## Requests

- Please confirm the readings under "Uncertain" (ADR-0010).
- `mark_angle`, `mark_right`, `mark_segment`, `text`: Run 3b's STATUS deferred them to "the scene
  (SPEC §13), a later run", but Run 7's brief does not list them and they need new value kinds;
  they were not built. Please say which run takes them (ADR-0010 Consequences).
- The `run-7` tag is for the maintainer to place on the merge of this run's PR.
- Formatting: new files were formatted with Prettier (whitespace only, AST-preserving); no
  `eslint --fix` or other automatic fix was run (note D); lint findings were fixed by hand.

## Notes for later runs

- Editor: `layout(scene, view)` once per frame, then `drawDisplay` and `hitTest` on the same
  list; `hitTest(...).virtual` gives the intersection / on-curve / free target of a click.
- Export: consume `Scene` (world coordinates); clip with `clipLine` / `clipCircle`; label runs
  from `parseLabel`.
- The frame benchmark (apps/web/src/bench.ts) is the place to re-measure SPEC §17's drag budget
  once the editor's drag path exists.

---

## Run 6: ACCEPTED (2026-10-20)

packages/lang (SPEC §11). Base check first: Run 5 was ACCEPTED (tag `run-5` = `main` =
5663cf9), `pnpm install && pnpm verify` was green locally on it (1301 tests, add-only compared
with `run-5`), and ci and deploy were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39402748358,
https://github.com/youseng/geomira/actions/runs/39402748577), so there was no red base.

Every criterion holds: verify is green locally, in a clean clone of f733d67 and in CI
(https://github.com/youseng/geomira/actions/runs/39415415869 on f733d67, the final code commit; table under "CI on GitHub"); laws P1–P3 hold with the counts below; garbage fuzz never throws
(2,800 texts per CI run; parse, print and parseInto); L1 holds on parsed documents in three
fields; docs/language.md is generated and checked; the eight examples HOLD locally through
runJob. lang coverage 98.28% lines, 92.59% branches (gated like kernel and claims: 90 / 85).
Mutation (informational until v1.1, note F; lang has no mutation config, SPEC §17 L15 lists num,
kernel geometry, claims): latest completed scores, all on 5663cf9
(https://github.com/youseng/geomira/actions/runs/39402748331): num 89.06% (627 detected, 77
undetected), claims 73.12% (1080 detected, 397 undetected; its first complete run); the kernel's
run on that commit was still in progress when this was written (latest completed: 99.17%,
c6ac36c, Run 3b). Not waited for.

**Revision before merge (maintainer's review):** parseInto no longer keeps an object's old style
when the new text states none for it. The text is the entire state: parseInto keeps the ids of
persisting names, and styles are exactly what the text says (a deleted `style X […]` line or
attribute group gives the default style; an unchanged style line gives the unchanged style;
printing never brings a deleted style back). ADR-0009 decision 22 and its Alternatives are
updated; the code is commit f733d67 (parseInto is now parse plus ids; the `styled` bookkeeping
and `parseDetailed` are removed). Tests added: deleting a style line resets the style and
print(parseInto(…)) has no style line for that object (an image's `style C* [hidden]` and a user
object's `style A […]`); P3 checks that parseInto's styles equal parse(text)'s on 200 edited
texts. Only test files new in this run changed; no frozen test was touched.

## Done (each item → the test file that proves it)

0. **Housekeeping (note D)**: every workflow with a `push` trigger has `tags-ignore: ['**']`, plus
   `branches: ['**']`: GitHub runs a push workflow that filters only on tags-ignore for no branch
   push at all ("if you define only tags/tags-ignore … the workflow won't run for events
   affecting the undefined Git ref"), so the branch filter keeps branch pushes exactly as before
   (checked: ci, deploy, tex and nightly all ran on this branch's pushes). Commit 536c8a8.
1. **ADR-0009** (docs/adr/0009-grammar.md, note E): the complete EBNF (names with the `*` rule,
   exact numbers, nesting, selectors along/orient and every SPEC §7 selector, claims,
   assumptions, derived-layer rules with suffix and exclude, `noimage`, views, attributes for every
   Style field), the decisions on comments, literal spellings, P1's domain, parseInto, `on(obj)`,
   `triangle` and migrations. → `test/docs.test.ts` (the ADR carries the grammar verbatim).
2. **Lexer and recursive-descent parser** with per-line recovery and fix hints: "did you mean
   M_a?", bare index → selector hint, reserved managed name, unknown names and tools with
   suggestions, defined later, a failed line, `a* b` → "write a * … for multiplication". The
   kernel's selector checks (ADR-0006), the registry's kind message, `claimProblem` and
   `assumptionProblem` are reported at their call's line and column, never re-implemented
   (note B). → `test/lexer.test.ts`, `test/parse.test.ts`, `test/diagnostics.test.ts`,
   `test/errors.test.ts`.
3. **Names with `*`** (note A): point names always glue stars (`A*B*` is A*, B*); lowercase and
   Greek names glue them iff the next character is not a letter, digit, `_`, `(` or `\`; `a* b`
   is an error with the hint. → `test/lexer.test.ts`; the property "printing and re-parsing
   never confuses a product with a managed name" → `test/laws/stars.test.ts` (400 documents).
4. **Printer**: deterministic, exact numbers as written (`LitExpr.text`), comments kept
   (`Meta.comments`), `@version` always, fewest parentheses that keep the tree. →
   `test/print.test.ts`, `packages/kernel/test/lit-text.test.ts`.
5. **parseInto** (ids of persisting names; styles, like everything else, exactly as the text says:
   a deleted style line gives the default style and is never printed back) →
   `test/parse-into.test.ts`,
   `test/laws/p3.test.ts`. **Migrations** with a fixture test (a fictional version-0 file loads
   as its version-1 form) → `test/migrate.test.ts`, `test/fixtures/migration/`.
6. **Note B items**: `on(obj)` desugared to an explicit parameter (line t = 1/3; circle with a
   known point (2 : 1); circle(O, r) 90°) → `test/parse.test.ts`; the `(x, y)` point literal;
   `triangle A B C [type]` (seeded from a hash of the statement; acute, scalene, obtuse_at_V) →
   `test/triangle.test.ts`; every ADR-0008 claim kind and every assumption kind has a notation and
   round-trips → `test/notation.test.ts`.
7. **Laws P1–P3** over a fast-check generator of registry documents (every tool through its
   signatures, nesting to depth 2, selectors chosen to pass the kernel's checks, plain and
   derived layers with suffixes, exclusions and chains, objects in several layers, styles of
   every field, views, claims of every kind, assumptions of every kind, comments on every anchor,
   title, author, viewport) → `test/laws/p1.test.ts`, `p2.test.ts`, `p3.test.ts`; garbage fuzz
   and L1 on parsed documents → `test/laws/fuzz.test.ts`. Counts below.
8. **`pnpm docs:lang`** writes docs/language.md (grammar, statements, attributes, selectors,
   notation, every tool with signatures, the kernel's exactness verdict and the reason of each
   example Inexact over RationalField, observed by running it); stale → test fails. →
   `test/docs.test.ts`.
9. **examples/**: eight classical theorems as .geo files, each canonical (printing the parsed
   file gives the file back) and each claim HOLDS locally through runJob for seeds 1 and 2 (table
   below). No contest problems. → `test/examples.test.ts`.
10. packages/claims exports `./check` (`claimProblem`, `argProblem`: the check prepare already
    ran, moved) → `packages/claims/test/check.test.ts`; lang joins the coverage gate; the
    test-count floor is raised from 1301 to 1454.

### Law counts (one CI run; NIGHTLY=1 runs ten times as many)

| law                                           | inputs                                                                                                                                                                                              | result |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| P1 parse(print(doc)) = doc up to ids          | 400 generated documents: 7,973 objects, 1,685 images, 149 derived layers, 307 views, 921 claims, 1,369 assumptions, 2,549 comments                                                                  | holds  |
| P1 fixed point                                | 100 documents: the parsed document is valid and prints to the same text                                                                                                                             | holds  |
| P2 print∘parse idempotent                     | 150 printed + 300 mutated documents, 1,000 token soups, 500 arbitrary strings                                                                                                                       | holds  |
| P3 parseInto keeps ids; styles are the text's | 200 documents (same text: same document, ids and nextId), 200 edited texts (ids kept), 200 edited texts (styles equal parse(text)'s), 150 texts without styles (all default, no style line printed) | holds  |
| note A (products vs managed names)            | 400 documents of random arithmetic next to `l*`, `w*`                                                                                                                                               | holds  |
| garbage fuzz (never throws)                   | 1,500 token soups, 1,000 arbitrary strings, 300 mutated files: parse, print, parseInto; results valid and synced                                                                                    | holds  |
| L1 on parsed documents                        | 150 × 2 parsed documents (clean and mutated), Float, Rational, ModP: 4,663 float values, none NaN or ±Infinity                                                                                      | holds  |

### Examples (local test, N = 40, `pnpm vitest run packages/lang/test/examples.test.ts`)

| file                  | claim                                                                     | seed 1                                            | seed 2                                            |
| --------------------- | ------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| euler-line.geo        | `claim collinear(O, G, H) [name=euler]`                                   | HOLDS IN THIS CONFIGURATION (exact over Q, 40/40) | HOLDS IN THIS CONFIGURATION (exact over Q, 40/40) |
| euler-line.geo        | `claim GH = 2·OG`                                                         | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |
| nine-point-circle.geo | `claim concyclic(M_a, M_b, M_c, D, E, F, X, Y, Z)`                        | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |
| nine-point-circle.geo | `claim on(D, ν)`, `claim on(X, ν)`                                        | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |
| simson.geo            | `claim collinear(D, E, F) [name=simson]`                                  | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |
| miquel.geo            | `claim on(M, c) [name=miquel]`, `claim concyclic(C, D, E, M)`             | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |
| radical-axes.geo      | `claim concurrent(r12, r23, r13)`, `claim perpendicular(r12, line(P, Q))` | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |
| incenter-excenter.geo | `claim MB = MC`, `MB = MI`, `MI = MI_a`, `collinear(A, I, I_a)`           | HOLDS (numeric, 40/40)                            | HOLDS (numeric, 40/40)                            |
| feuerbach.geo         | `claim tangent(ν, i)`, `tangent(ν, x_a)`, `tangent(ν, x_b)`               | HOLDS (numeric, 40/40)                            | HOLDS (numeric, 40/40)                            |
| reflection-layer.geo  | `claim on(H*, ω)`, `claim on(H, ω*)` (derived layer)                      | HOLDS (exact over Q, 40/40)                       | HOLDS (exact over Q, 40/40)                       |

"HOLDS" abbreviates HOLDS IN THIS CONFIGURATION; every row was checked for each claim separately.

## Not done

Nothing in Run 6's scope. Not started (later runs): the editor's text panel (it will call
parse, parseInto and print), the scene, export, the web app's language features.

## Known bugs

None known. Found and fixed during the run, each covered by a test in the same commit: the
first version of the language refused two derived layers with the same source and suffix even
when no names collide (the kernel allows that; P1 found it) → the check is now the kernel's own;
"did you mean A?" for one-letter typos (every one-letter name is one edit away) → suggestions for
names of three or more characters (`test/parse.test.ts`). An `eslint --fix` run during the
session rewrote `return cond ? x : fail(…)` into statements that dropped the value; the five
affected places were found by a script, rewritten by hand, and the whole suite (laws included)
re-run green before the first commit.

## Uncertain

- **Readings to confirm** (all in ADR-0009): P1 holds up to ids AND up to the order of images
  inside a run of consecutive images (the text does not record it; parse places images
  canonically, ADR-0007); comments and literal spellings are stored in the document
  (`Meta.comments`, `LitExpr.text`: two optional fields beyond SPEC §5's lists); a statement with
  an error is left out whole; a derived layer whose rule cannot be made stays a plain layer; the
  defaults of `on(obj)` (t = 1/3, (2 : 1), 90°) and the `triangle` types (acute, scalene,
  obtuse_at_V; no right or isosceles: equalities are constructed).
- **SPEC §10.1's "∠A + ∠B = 90°"** (a vertex letter alone) is not accepted: it names an angle only
  when the figure has one triangle; the error's hint asks for ∠BAC. Please confirm.
- **"SPEC Part B decision 3"**, cited in the review for "the text is the entire state", is not
  in this repository's docs/SPEC.md (it has no Part B); ADR-0009 cites SPEC §5 ("the ENTIRE
  state") and the review instead. If Part B exists elsewhere, it may belong in docs/.
- **Claims and assumptions may name objects defined later in the text** (they are built after
  all objects; I5 only needs existence); definitions may not (I2).
- **Parse time**: 500 chained objects parse in about 25 ms; with a derived layer, 327 objects in
  about 100 ms (the derived layers are synchronised after every object). SPEC sets no budget for
  parsing; the editor run may want an incremental path.
- **`branches: ['**']` next to `tags-ignore`** (note D): added because GitHub's documented
  behaviour would otherwise stop push workflows on branches; the trigger set is otherwise
  unchanged.
- Mathematical facts used by the examples (classical, and all in Run 5's L12 corpus or its
  Uncertain list): Euler line and GH = 2·OG; the nine-point circle through the midpoints, the
  feet and the midpoints of AH, BH, CH; the Simson line; Miquel's theorem; radical axes of three
  circles with non-collinear centres concurrent, and ⟂ the line of centres; the
  incenter–excenter lemma (the second intersection M of AI with the circumcircle has MB = MC = MI
  = MI_a, and A, I, I_a are collinear); Feuerbach (the nine-point circle touches the incircle
  and the excircles); the reflection of H in BC lies on the circumcircle, so the reflected circle
  passes through H. No contest problem was used (docs/examples-source.md does not exist yet).

## Changed frozen tests

No line of a file frozen at `run-5` was modified or removed (`add-only: frozen tests compared
with run-5, 0 violation(s)`). Lines were ADDED to one frozen file:

- `packages/claims/test/exports.test.ts`: the import and the surface of `./check`.

The frozen `packages/lang/test/index.test.ts` (the root entry exports only VERSION) is
untouched; the API is in subpaths (ADR-0002).

## Acceptance command output

### Clean clone of f733d67 (`pnpm install --frozen-lockfile && pnpm verify`)

```
$ git clone … && git checkout f733d67 && pnpm install --frozen-lockfile   # Done in 1.8s using pnpm v10.28.0
$ pnpm verify
All matched files use Prettier code style!
✔ no dependency violations found (291 modules, 1665 dependencies cruised)
ok   tolerance: 385 files scanned, 0 violation(s)
ok   file-length: 385 files scanned, 0 violation(s)
ok   test-count: 1454 tests, floor 1454, 0 violation(s)
ok   disabled-tests: 385 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-5, 0 violation(s)
ok   forbidden-words: 385 files scanned, 0 violation(s)
 Test Files  123 passed (123)
      Tests  1454 passed (1454)
 lang/src          |   97.28 |    92.59 |   99.72 |   98.28 |
Statements   : 97.66% ( 6052/6197 )
Branches     : 93.58% ( 4831/5162 )
Lines        : 98.74% ( 5043/5107 )
verify exit=0
```

### packages/lang (`npx vitest run packages/lang --reporter=verbose`, excerpts)

```
P1: {"docs":400,"objects":7973,"images":1685,"claims":921,"assumptions":1369,"derived":149,"views":307,"comments":2549}
P2 (mutated texts): 300
garbage fuzz: 2800 texts
L1 on parsed documents: 4663 float values checked
 Test Files  18 passed (18)
      Tests  147 passed (147)
```

### `pnpm docs:lang` (excerpt of docs/language.md)

```
| `midpoint` | points | `midpoint(point, point)` | point | can succeed | — |
| `incenter` | points | `incenter(point, point, point)` | point | can succeed | √(18) is not rational |
| `sqrt` | arithmetic | `sqrt(number)` | number | can succeed | √(2) is not rational |
| `rotate` | transformations | `rotate(point, number)` · … | transform, point, line, circle, polygon | can succeed | sin(60°) is not rational |
```

### CI on GitHub

| Workflow | Run                                                         | Result                                                                |
| -------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| ci       | https://github.com/youseng/geomira/actions/runs/39415415869 | success on f733d67 (push: the final code commit)                      |
| ci       | https://github.com/youseng/geomira/actions/runs/39415421825 | success on f733d67 (pull_request)                                     |
| deploy   | https://github.com/youseng/geomira/actions/runs/39415415782 | success on f733d67                                                    |
| ci       | https://github.com/youseng/geomira/actions/runs/39410957649 | success on a311a47 (before the parseInto revision)                    |
| deploy   | https://github.com/youseng/geomira/actions/runs/39410957605 | success on a311a47 (before the parseInto revision)                    |
| ci       | https://github.com/youseng/geomira/actions/runs/39410281495 | success on 184c509 (the language commit, before the error-path tests) |
| tex      | https://github.com/youseng/geomira/actions/runs/39410281531 | success on 184c509 (examples/ triggers it)                            |

The commit that adds this STATUS (documentation only) gets its own ci run, listed in the PR.

## Requests

- Please confirm the readings under "Uncertain" (ADR-0009).
- The `run-6` tag is for the maintainer to place on the merge of this run's PR.
- Mutation testing of packages/lang is not configured (SPEC §17 L15 does not list it); add it to
  the nightly matrix if wanted.

## Notes for later runs

- The editor run: `parse` for diagnostics, `parseInto(doc, text, registry)` for the two-way text
  panel (ids survive; styles are what the text says, so a GUI style is in the printed text and
  lasts as long as the text keeps it), `print` for the canonical text; `canonicalDocument` /
  `sameUpToIds` compare documents up to ids.
- A new claim or assumption kind needs a notation entry (notation.test.ts fails otherwise); a new
  file version needs a migration in MIGRATIONS (the chain test checks it).
- Deleting an object leaves its comment anchored to a missing id; the printer moves it to the end.
  The editor's remove edit may want to drop or move it explicitly.

---

## Run 5: ACCEPTED (2026-10-20)

packages/claims (SPEC §10, §16). Base check first: Run 4 was ACCEPTED (tag `run-4` = `main` =
0fcb67e), `pnpm install && pnpm verify` was green locally on it (964 tests, add-only compared
with `run-4`), and ci and deploy were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39385870831,
https://github.com/youseng/geomira/actions/runs/39385870880), so there was no red base.

Every criterion holds: verify is green locally, in a clean clone of dc2ffd1 and in CI
(https://github.com/youseng/geomira/actions/runs/39394066346, success on dc2ffd1, the final
code commit; table under "CI on GitHub"); the corpora pass with the rungs below (48 true
theorems HOLD for 20 seeds × 40 figures with every figure valid; 42 false claims FALSE; 23
degenerate claims never true or false); L16 and L17 are green; the hypothesis test passes
(HOLDS ACROSS with `assume acute(A, B, C)`, CONFIGURATION-DEPENDENT without); the budget
test passes (best of three: 497 ms against 1.5 s); ADR-0008 lists every claim kind with its
conditions, NDG data and residual. Claims coverage 97.81% lines, 87.09% branches (gated like
the kernel: 90 / 85). Mutation (informational until v1.1, note F): num 89.06% (627 detected,
77 undetected; incremental, dc2ffd1, https://github.com/youseng/geomira/actions/runs/39394066352);
claims has no score yet: its first run (incremental mode, no previous file, so Stryker tests
every mutant) and the kernel's incremental run were still running on dc2ffd1 when this was
written (same URL) and were not waited for. Latest completed kernel score: 99.17% (c6ac36c,
Run 3b).

## Done (each item → the test file that proves it)

1. **Claim kinds as data** (`src/kinds*.ts`, ADR-0008 decisions 1–4): collinear, concyclic,
   concurrent, parallel, perpendicular, equal, on, tangent, length (AB = k·CD), ratio
   (AB/CD = EF/GH), ratio_value (AB/CD = k), dangle (n∡ABC = ∡DEF), dangle_lines
   (∡(l, m) = θ), and the undirected angle_eq, angle_sum, angle_diff. Each has
   field-generic conditions, NDG items (a predicate vocabulary decided exactly in exact
   fields and as banded lengths or sines in floats), order items where order matters
   (on() honours segment, ray and arc ranges; the half-turn of undirected forms) and a
   dimensionless float residual. POLYNOMIAL KINDS is data derived from the kinds. →
   `kinds.test.ts` (truth over Q and mod p, residuals, totality on malformed arguments),
   `ndg.test.ts`.
2. **Directed angles in the complex form** Im(z₁ⁿ·conj z₂) = 0 against an atan2 reference
   for n = 1, 2, 3: the residual equals \|sin(n·θ₁ − θ₂)\| on 400 random float figures per n,
   exact constructions (Pythagorean rotations raised to the n-th power) hold over Q and mod p,
   perturbed ones do not. → `dangle-reference.test.ts`.
3. **evalClaim** (three-valued, current figure, no sampler): Undefined arguments and failing
   NDG data are never true or false; exact over Q within a bit budget, else numeric with the
   noise floor; deterministic. Includes a derived-layer claim (H* on ω under
   reflect(line(B, C)): exact over Q). → `eval-claim.test.ts`, `decide.test.ts`,
   `noise-floor.test.ts` (exactly three independent perturbations of size FLOOR_DELTA·scale;
   a residual of 1e-10 is never FALSE; FLOOR_MIN; ILL-CONDITIONED).
4. **Hypotheses** with band margins (acute, scalene, convex, inside, in_order, less, greater,
   not_equal); equality assumptions refused ("construct it"); ordered-glider sampling for
   in_order on one object. → `hypotheses.test.ts`, `sampler.test.ts`.
5. **Samplers** LOCAL and GLOBAL per SPEC §10.4 (random similarity, σ = 0.02 / 0.3 of the
   scale, gliders local or uniform, circle gliders uniform in angle, params uniform, coarse
   dyadic grid for the exact rungs, exactly half of the tested global figures mirrored
   without flipping selectors, rejection with a 50·N budget and "hard to satisfy" below 5%).
   Only free inputs move; images in derived layers are recomputed. → `sampler.test.ts`,
   `job.test.ts`.
6. **Verdict rungs**: exact over Q with a 4096-bit budget (a budget field that falls through
   cheaply); exact mod p only for statically eligible closures (POLYNOMIAL KIND, no sign-based
   selector, no `radical` overload, no root candidates without other(P)), values from the
   host's cryptographic source; numeric with the floor. New kernel field
   `Signature.radical`, checked both ways. → `laws/l17-rungs.test.ts`,
   `packages/kernel/test/radical.test.ts`, `units.test.ts`.
7. **Local and global verdicts** with rung names, counts, seeds, example and counterexample
   documents; the flip test (all k orientation-dependent selectors, then each alone) names
   the selector that repairs every failure. → `job.test.ts`, `laws/l16-orientation.test.ts`.
8. **Corpora (L12)**: tables below. → `laws/l12-true-a.test.ts`, `laws/l12-true-b.test.ts`,
   `laws/l12-false.test.ts`, `laws/l12-degenerate.test.ts` (corpora in
   `test/helpers/corpus*.ts`, built with the test builder `test/helpers/build.ts`).
9. **L16**: orient(+) (and along(−) on a perp_bisector, a chiral line) is
   ORIENTATION-DEPENDENT globally and names X's selector; with on_arc it HOLDS ACROSS
   (3 seeds each); two orient selectors where only one is wrong name that one; 12 random
   triangles of either orientation whose only failures come from an orient choice are
   always ORIENTATION-DEPENDENT; 120 random scripts with only equivariant selectors (filters,
   near, other(P), along on achiral lines) never are. → `laws/l16-orientation.test.ts`.
10. **L17**: static exclusions (non-polynomial kinds; same_side, along, orient; sqrt(9/4),
    rotate(·, 90), incenter; dangle_lines at 30° but not 45°; only the claim's closure
    counts) and, with a 8-bit budget and a cryptographic source, every eligible corpus entry
    uses the mod-p rung and agrees (HOLDS / FALSE), every excluded one never uses it. →
    `laws/l17-rungs.test.ts`.
11. **The hypothesis test** (orthocentre): `claim angle(B,H,C) + angle(B,A,C) = 180` HOLDS
    ACROSS (exact over Q, 200/200, 100 mirrored) with `assume acute(A,B,C)` and is
    CONFIGURATION-DEPENDENT without it; B = (0,0), C = (4,0), A = (−1,2) gives ∠BHC = ∠A
    (angle_eq true exactly, the sum false exactly). → `job.test.ts`, `eval-claim.test.ts`,
    `kinds.test.ts`.
12. **runJob** generator: progress after every sample, `next('cancel')` / `return()`,
    regimes, invalid jobs; budget test. → `job.test.ts`.
13. num's rational add/sub/mul/div use Knuth's cross-cancellation (the exact rung spent half
    its time in gcd); identical results. → `packages/num/test/rational-knuth.test.ts`.
14. ADR-0008; packages/claims/README.md; the kernel README lists `./geom` and `./incidence`;
    claims in the coverage gate and the nightly mutation matrix (`stryker.claims.json`,
    `vitest.claims.config.ts`, incremental); docs/test-count.txt raised from 964 to 1301.

### L12 true theorems (every row: HOLDS for each of 20 seeds, 40/40 figures valid, on the rung shown)

| theorem                                                             | rung         | seeds × figures |
| ------------------------------------------------------------------- | ------------ | --------------- |
| Euler line: O, G, H collinear                                       | exact over Q | 20 × 40         |
| Euler line: GH = 2·OG                                               | exact over Q | 20 × 40         |
| centroid: AG = 2·GM_a                                               | exact over Q | 20 × 40         |
| medians concurrent                                                  | exact over Q | 20 × 40         |
| altitudes concurrent                                                | exact over Q | 20 × 40         |
| perpendicular bisectors concurrent                                  | exact over Q | 20 × 40         |
| internal bisectors concurrent                                       | numeric      | 20 × 40         |
| nine-point circle through the foot of an altitude                   | exact over Q | 20 × 40         |
| nine-point circle through the midpoint of AH                        | exact over Q | 20 × 40         |
| reflection of H in BC on ω                                          | exact over Q | 20 × 40         |
| reflection of H in M_a on ω                                         | exact over Q | 20 × 40         |
| AH = 2·OM_a                                                         | exact over Q | 20 × 40         |
| Simson line                                                         | exact over Q | 20 × 40         |
| the Simson line bisects PH                                          | exact over Q | 20 × 40         |
| Thales: a right angle on the diameter circle                        | exact over Q | 20 × 40         |
| inscribed angles: ∡APB = ∡AQB                                       | exact over Q | 20 × 40         |
| central angle: 2∡APB = ∡AOB                                         | exact over Q | 20 × 40         |
| tangent–chord angle                                                 | exact over Q | 20 × 40         |
| tangent ⟂ radius                                                    | exact over Q | 20 × 40         |
| Miquel point                                                        | exact over Q | 20 × 40         |
| radical axes concurrent                                             | exact over Q | 20 × 40         |
| radical axis ⟂ line of centres                                      | exact over Q | 20 × 40         |
| intersecting chords: SP·SQ = SR·SR′                                 | exact over Q | 20 × 40         |
| midline ∥ BC                                                        | exact over Q | 20 × 40         |
| midline = BC/2                                                      | exact over Q | 20 × 40         |
| Varignon parallelogram                                              | exact over Q | 20 × 40         |
| diagonals of a parallelogram bisect each other                      | exact over Q | 20 × 40         |
| butterfly theorem                                                   | exact over Q | 20 × 40         |
| Pascal (hexagon in ω)                                               | exact over Q | 20 × 40         |
| Desargues                                                           | exact over Q | 20 × 40         |
| Pappus                                                              | exact over Q | 20 × 40         |
| Newton–Gauss line                                                   | exact over Q | 20 × 40         |
| Monge: external centres of similitude collinear (radii 1, 2, 3)     | exact over Q | 20 × 40         |
| La Hire: Q on the polar of D ⇒ D on the polar of Q                  | exact over Q | 20 × 40         |
| median to the hypotenuse is half of it                              | exact over Q | 20 × 40         |
| incircle tangent to BC (note B)                                     | numeric      | 20 × 40         |
| Feuerbach: nine-point circle tangent to the incircle                | numeric      | 20 × 40         |
| Feuerbach: nine-point circle tangent to an excircle                 | numeric      | 20 × 40         |
| angle bisector theorem                                              | numeric      | 20 × 40         |
| Napoleon triangle is equilateral                                    | numeric      | 20 × 40         |
| equal tangents from an outside point                                | numeric      | 20 × 40         |
| acute triangle: ∠BHC + ∠A = 180°                                    | exact over Q | 20 × 40         |
| derived layer: H* on ω under reflect(line(B, C)) (note C)           | exact over Q | 20 × 40         |
| derived layer: ω* passes through H                                  | exact over Q | 20 × 40         |
| exactly tangent: the tangent at P touches ω (note B)                | exact over Q | 20 × 40         |
| exactly tangent: BC touches the circle about O through M_a (note B) | exact over Q | 20 × 40         |
| ∡(BC, altitude from A) = 90°                                        | exact over Q | 20 × 40         |
| arc midpoint on the bisector (on_arc)                               | numeric      | 20 × 40         |

### L12 false claims (FALSE for each of 5 seeds; rung of the current figure)

| claim                                                                | rung (current figure) |
| -------------------------------------------------------------------- | --------------------- |
| O, G, I collinear                                                    | numeric               |
| A, B, C, H concyclic                                                 | exact over Q          |
| AO ⟂ BC                                                              | exact over Q          |
| AG = 3·GM_a                                                          | exact over Q          |
| M_aM_b ∥ BC                                                          | exact over Q          |
| H on ω                                                               | exact over Q          |
| O = H                                                                | exact over Q          |
| two medians and an altitude concurrent                               | exact over Q          |
| foot of an altitude on ω                                             | exact over Q          |
| AH = 3·OM_a                                                          | exact over Q          |
| incircle tangent to ω                                                | numeric               |
| nine-point circle tangent to ω                                       | exact over Q          |
| ∡APB = ∡AOB (missing factor 2)                                       | exact over Q          |
| 2∡APB = ∡AQB                                                         | exact over Q          |
| ∠BHC + ∠A = 90°                                                      | exact over Q          |
| ∠BHC = ∠A in an acute triangle                                       | exact over Q          |
| bisector theorem with the ratio inverted                             | numeric               |
| Simson line of a point off ω                                         | exact over Q          |
| Thales off the circle                                                | exact over Q          |
| Miquel point on the wrong circle                                     | exact over Q          |
| Pascal with a wrong pairing                                          | exact over Q          |
| Desargues with a wrong pairing                                       | exact over Q          |
| Newton–Gauss with a wrong midpoint                                   | exact over Q          |
| Monge with an internal centre                                        | exact over Q          |
| La Hire against another circle                                       | exact over Q          |
| butterfly with MK = 2·ML                                             | exact over Q          |
| incircle tangent to the A-excircle                                   | numeric               |
| Napoleon: N_aN_b = N_aA                                              | numeric               |
| GH = 3·OG                                                            | exact over Q          |
| nearly tangent: BC and the circle about O through 1.001·M_a (note B) | exact over Q          |
| radical axis ⟂ AC                                                    | exact over Q          |
| two radical axes and AB concurrent                                   | exact over Q          |
| midline = BC                                                         | exact over Q          |
| Varignon with adjacent sides                                         | exact over Q          |
| midpoints of AC and BC coincide                                      | exact over Q          |
| intersecting chords with the wrong pairing                           | exact over Q          |
| tangent–chord with the wrong chord                                   | exact over Q          |
| equal tangents compared with DA                                      | numeric               |
| nine-point centre on ω                                               | exact over Q          |
| ∡(BC, AB) = 90°                                                      | exact over Q          |
| derived layer: O* on ω                                               | exact over Q          |
| two internal bisectors and an external one concurrent                | numeric               |

### L12 degenerate claims (never true or false: INCONCLUSIVE in 5 local seeds and 1 global, 0 true and 0 false figures)

collinear(A, A, B) · collinear(A, midpoint(B, B), B) · concyclic with a repeated point ·
four collinear points · parallel(AB, BA) · concurrent with a repeated line · three parallel
lines · AB = 1·CC · AB/CC = AC/BC · AA/BC = BB/AC · ∡AAB = ∡ABC · angle(A, B, B) =
angle(A, B, C) · angle(A, A, C) + angle(A, B, C) = 90° · tangent(ω, ω′) for one circle ·
a claim on the intersection of parallel lines · on a circumcircle of collinear points · on
line(B, B) · perpendicular to line(A, A) · the intersection of a line with itself ·
tangent(AB, BC) (two lines) · concyclic(H, A, A, B) · ∡(AB, AA) = 0 · a derived layer
under an Undefined map. Reasons name the objects ("degenerate: midpoint(B, B) and B
coincide", "X is undefined (parallel lines)").

## Not done

Nothing in Run 5's scope. Not started (later runs): the language (parsing the claim and
`assume` notation into these kinds, `assumptionProblem` as parse errors), the editor's
badges, the worker host and its time slicing (≤ 16 ms per slice, v1.1 from file://), export.

## Known bugs

None known. Found and fixed during the run, each with its test in the same commit: the
exact rung did not count the claim's own algebra against the budget (a 1e-10 offset was
decided exactly instead of falling through when asked to) → `eval-claim.test.ts`.

## Uncertain

- **Readings of SPEC to confirm** (all in ADR-0008, "Deviations and readings"): the job
  carries the parsed Document and a claim id instead of docText (claims may not import
  lang); `Signature.radical` is a new ToolSpec field; NDG `any` groups; hypotheses are
  enforced in the LOCAL regime too; a failing figure counts as repaired by the flip test if
  all-k OR one single flip makes it hold; on() honours segment, ray and arc ranges.
- **The budget** is measured in Node under Vitest as the best of three runs (warm JIT; the
  test files run in parallel workers): 497 ms here (596, 497, 513). SPEC states the budget
  "in the worker"; the web worker exists from the web run on.
- **Corpus N**: SPEC does not fix N for the corpora; 40 figures per local test (20 seeds for
  the true theorems, 5 for the others). A verdict needs at least N/2 valid figures.
- **The mod-p rung comes after exact over Q**, so in practice it is used only when the exact
  rung exceeds its 4096-bit budget (large closures); L17 forces it with an 8-bit budget.
- **Explicit radii scale with the random similarity** (they are lengths, as SPEC §3.1 counts
  them in the scale); other number literals are left alone.
- Mathematical facts used (classical theorems only; I am confident of each): Euler line and
  GH = 2·OG; centroid 2 : 1; concurrence of medians, altitudes, perpendicular and internal
  bisectors; nine-point circle (feet, midpoints of AH); reflections of H in a side and in
  the side's midpoint lie on ω; AH = 2·OM_a; Simson line, which bisects PH; Thales; inscribed
  and central angles (2∡APB ≡ ∡AOB mod 180°); tangent–chord angle ∡(tangent at A, AB) =
  ∡APB; tangent ⟂ radius; Miquel; radical axes concurrent and ⟂ the line of centres;
  intersecting chords; midline; Varignon; parallelogram diagonals; butterfly (chords through
  the midpoint M of PQ; MK = ML on the line PQ); Pascal; Desargues; Pappus; Newton–Gauss;
  Monge (external centres (r₂O₁ − r₁O₂)/(r₂ − r₁) collinear); La Hire; the median to the
  hypotenuse; Feuerbach (the nine-point circle touches the incircle and the excircles);
  the angle bisector theorem; Napoleon (both the outer and the inner triangle are
  equilateral, so equal turns on all sides suffice); equal tangents; ∠BHC = 180° − ∠A in an
  acute triangle and ∠BHC = ∠A when B or C is obtuse (checked numerically on the run's
  example: 41.63° both); AX = BY when BCX and CAY are equilateral and both erected on the
  same side (inward or outward); the midpoint of arc BC not containing A lies on the
  internal bisector at A. No contest problem was used (docs/examples-source.md does not
  exist yet).

## Changed frozen tests

No line of a file frozen at `run-4` was modified or removed (`add-only: frozen tests compared
with run-4, 0 violation(s)`). Lines were ADDED to one frozen file:

- `packages/kernel/test/exports.test.ts`: two imports and the surfaces of `./geom` and
  `./incidence`.

The frozen `packages/claims/test/index.test.ts` (the root entry exports only VERSION) is
untouched; the API is in subpaths (ADR-0002).

## Acceptance command output

### Clean clone of dc2ffd1 (`pnpm install --frozen-lockfile && pnpm verify`)

```
$ git clone … && git checkout dc2ffd1 && pnpm install --frozen-lockfile   # Done in 1.7s using pnpm v10.28.0
$ pnpm verify
All matched files use Prettier code style!
✔ no dependency violations found (231 modules, 1352 dependencies cruised)
ok   tolerance: 312 files scanned, 0 violation(s)
ok   file-length: 312 files scanned, 0 violation(s)
ok   test-count: 1301 tests, floor 1301, 0 violation(s)
ok   disabled-tests: 312 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-4, 0 violation(s)
ok   forbidden-words: 312 files scanned, 0 violation(s)
 Test Files  104 passed (104)
      Tests  1301 passed (1301)
 claims/src        |   95.24 |    87.09 |   99.37 |   97.81 |
Statements   : 97.79% ( 4039/4130 )
Branches     : 93.9% ( 3156/3361 )
Lines        : 98.92% ( 3318/3354 )
verify exit=0
```

### packages/claims (`npx vitest run packages/claims --reporter=verbose`, excerpts)

```
budget: local N = 200, 150 objects: 596, 497, 513 ms (best 497); HOLDS IN THIS CONFIGURATION (exact over Q, 200/200) · seed 1
L16 random scripts: {"inconclusive":45,"configuration-dependent":69,"holds-across":6}
      Tests  246 passed (246)
```

Verdict lines from the tests (seed in each):

```
HOLDS ACROSS THE DECLARED CONFIGURATION (exact over Q, 200/200; 377 samples rejected by hypotheses; 100 mirrored) · seed 11
CONFIGURATION-DEPENDENT (82 of 200 fail; no orientation-dependent selector) · seed 11
ORIENTATION-DEPENDENT (52 of 100 fail and hold with the selectors flipped; X's `orient(+)` encodes a side; use same_side(…) or on_arc(…), which keep their meaning when the figure is mirrored) · seed 3
INCONCLUSIVE (0 of 60 figures valid; degenerate: B and M coincide ×60) · seed 11
```

### CI on GitHub

| Workflow | Run                                                         | Result                                                                                                                                       |
| -------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| ci       | https://github.com/youseng/geomira/actions/runs/39394066346 | success on dc2ffd1 (push: the final code commit)                                                                                             |
| deploy   | https://github.com/youseng/geomira/actions/runs/39394066332 | success on dc2ffd1                                                                                                                           |
| nightly  | https://github.com/youseng/geomira/actions/runs/39394066352 | on dc2ffd1: job `test` (NIGHTLY=1) success; mutation-num success (89.06%); mutation-kernel and mutation-claims running when this was written |

The commit that adds this STATUS (documentation only) gets its own ci run, listed in the PR.

## Requests

- Please confirm the readings under "Uncertain" (first item; ADR-0008).
- The `run-5` tag is for the maintainer to place on the merge of this run's PR.
- The claims mutation score will appear in the nightly summary (mutation-claims); this
  run did not wait for it (note F).

## Notes for later runs

- The language run: parse `claim …` into these kind names (ADR-0008 decision 2 maps the
  notation), report `assumptionProblem` and claim argument problems as parse errors, keep
  `#` out of names (probes use it).
- The editor and web runs: evalClaim for badges; runJob in a worker with
  `entropy: cryptoSource(crypto.getRandomValues.bind(crypto))`; `next('cancel')` to stop;
  the verdict's counterexample documents open as figures.
- A tool whose value needs √ or trigonometry must set `radical` on its overloads.

---

## Run 4: ACCEPTED (2026-10-20)

Transformations and layers (SPEC §8). Base check first: Run 3b was ACCEPTED (tag `run-3b` =
`main` = 78991aa), `pnpm install && pnpm verify` was green locally on it (841 tests, add-only
compared with `run-3b`), and ci and deploy were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39361489930,
https://github.com/youseng/geomira/actions/runs/39361490125), so there was no red base.

Every criterion holds: verify is green locally, in a clean clone of 8fa07d1 and in CI (table
under "CI on GitHub"); L13 (similarity laws in three fields, fuzzed incidence preservation,
sync after every edit) and the model-based fuzzing (fc.commands: 500 runs in CI, 20,000 with
`NIGHTLY=1`, both green) pass with the counts below; the scenario passes; ADR-0007 records the
derived layers, the clarification of SPEC §8.2 (note A), how Phase 2 inversion plugs in and
the range `outside` flag it will need. Kernel coverage 99.46% lines, 97.26% branches.
Mutation (informational until v1.1, note E): num 89.56% (609 detected, 71 undetected;
incremental, nightly on 8fa07d1, https://github.com/youseng/geomira/actions/runs/39383624457);
kernel: the latest completed score is 99.17% (incremental, c6ac36c, Run 3b). The incremental
kernel run on 8fa07d1, whose scope now includes similarity.ts and tools/transforms.ts, was
still running when this was written (same URL) and was not waited for.

## Done (each item → the test file that proves it)

1. **Similarity transforms, one compute each** (`src/similarity.ts`, `src/tools/transforms.ts`):
   `reflect(l)`, `reflect(P)`, `rotate(O, θ)`, `homothety(O, k)`, `translate(A, B)`,
   `spiral(A, B, C, D)` (A → C, B → D), `compose(T1, T2)` (T2 first), `inverse(T)`,
   `apply(T, X)`, and the image sugar `reflect(X, ·)`, `rotate(X, O, θ)`, `homothety(X, O, k)`,
   `translate(X, A, B)`, `spiral(X, A, B, C, D)` (overloads with X first, told apart by
   arity). apply maps every kind: ranges kept, arcs reversed by anti maps, chirality kept,
   the anchor mapped. Every Transform value is invertible (scale factor not zero within EPS).
   Registry entries, degenerate cases (20, each a test), property tests (8), `export:
'numeric'`, docs/tools.md regenerated (a map's coefficients shown). →
   `helpers/degenerate-transforms.ts` (in `degenerate.test.ts`),
   `helpers/transform-properties.ts` (in `tools.property.test.ts`), `transforms-gaps.test.ts`.
2. **L3 oracle for the maps**: argument plans (`helpers/l3-plans-transforms.ts`: transform
   arguments from exact maps, rotations mostly at multiples of 90°, 30% of the base-map
   samples from the sampler's own draws) let the frozen L3 compare all eight tools: Float =
   Q, and mod p = the reduction of Q. → `laws/l3-oracle.test.ts`.
3. **Laws** (SPEC §8.1): apply∘inverse = id (both ways), compose associative,
   apply(compose(S, T)) = apply(S)∘apply(T), the tools agree with the core: 3,000 draws per
   field (Float, Q, mod p; half anti; points, lines/segments/rays of either flag, circles with
   and without anchors and arcs, polygons). Incidence preserved, fuzzed on registry-driven
   documents: every point–curve pair keeps its exact incidence status over Q and mod p (both
   directions), floats stay within 1e-9; a point on an arc maps onto the image arc (catches a
   missing arc reversal, which the algebraic laws cannot see). → `laws/l13-transforms.test.ts`,
   `laws/l13-incidence.test.ts`.
4. **Branch choices under maps (note C)**: along(±) on apply(T, l) ∩ apply(T, c) picks the image
   of the source choice for every map; rebuilt from the images of the defining points it keeps
   the choice under direct maps and under anti maps on achiral lines, and swaps it on chiral
   lines (perp); orient(±) swaps under anti maps; other(P) never swaps. 24 cases × 400 figures
   (rotate, spiral, reflect, reflect∘homothety). → `selectors.transform.test.ts`.
5. **Derived layers per SPEC §8.2** (`src/derived.ts`, `src/derived-edit.ts`,
   `src/doc-edit.ts`, ADR-0007): suffix `*` (configurable, one or more `*`), `[noimage]`,
   `exclude`, every other geometric source object imaged (the map's own defining points too:
   under spiral(A, B, C, D), A* = C and B* = D; Undefined images exist); numbers, measures and
   maps get no image (note A, ADR-0007 decision 9); reserved managed names ("C* is the image of
   C in layer ref"), managed objects follow their rule only; placement after source and
   transform (I4), new sources append their image, redefining / moving the map re-validates;
   chaining (A**, names follow through renames and suffix changes); cycles of rules and maps
   built from their own images refused; deleting the rule deletes its managed objects with
   their dependents; two rules giving one name refused; `apply(T, circle)` maps the anchor: a
   glider on an image circle is exact over Q and lies on it. → `derived.test.ts` (20 tests),
   `transforms-gaps.test.ts` (syncProblems / syncDerived on hand-broken documents).
6. **Views** (add, apply, remove; I7 under layer removal). → `views.test.ts`.
7. **dragThrough(doc, managedId, cursor, values) → edit | not-draggable**: free points get
   T⁻¹(cursor), gliders the nearest parameter, chains invert every map; not draggable when a
   map depends on the source (the scenario's A*, a rotation about E for E**), an Undefined map,
   a constructed source, a cursor at the centre of a glider's circle. → `drag.test.ts`,
   `scenario-derived.test.ts`.
8. **Kernel-level model-based fuzzing** with fast-check `fc.commands`: add (to any layer and to
   a rule's source), remove cascade, rename (also to reserved names), redefine, REDEFINE T,
   MOVE T later, move, toggle noimage, set layers, layer edits, derived layers (add, change
   transform / source / suffix / exclusions, remove the rule), views, drags (free points and
   drag-through, checked to land on the cursor). After EVERY command: L1 (three fields, no
   non-finite float), L7 (I1–I8), L13 (syncProblems empty and, over Q, every image equal to
   apply(T, X) of the current values). 500 runs in CI (fixed seed 20261020), 20,000 with
   `NIGHTLY=1` (the nightly test job). Sanity check: two deliberate bugs in derived.ts (stale
   images never removed; chain images not filled) both failed it. →
   `laws/l13-model.test.ts` (`helpers/model-commands.ts`, `helpers/model-defs.ts`).
9. **L1 for maps and derived layers (note B)**: 1,500 documents per field with injected
   degenerate maps (reflection in line(A, A), homothety k = 0 and 1e-12, rotation about an
   Undefined centre, spirals with coincident points, compositions that collapse in floats),
   their images, inverses and a derived layer of the document: 0 throws, 0 non-finite; every
   degenerate situation reached. → `laws/l1-transforms.test.ts`.
10. **The scenario (item 7)**: triangle ABC, circumcircle ω, orthocentre H, `t =
reflect(line(A, B))`, `ref = image(t, main)`: images A*, B*, C*, l*, ω*, H* (no t*); A*,
    B* and l* coincide with their sources exactly over Q (and in floats); adding D to main
    appends D*; midpoint(C*, H*) built in ref (= (3, −17/4) exactly); dragging C* to
    (2.5, −7.25) moves C to (2.5, 7.25) and C* to the cursor; A* is not draggable (t depends
    on A); a user object or rename to `C*` is refused with "C* is the image of C in layer ref".
    → `scenario-derived.test.ts`.
11. ADR-0007; packages/kernel/README.md; docs/tools.md regenerated; the exactness rows below
    (→ `scripts/exactness/table.test.ts`); similarity.ts joins the kernel mutation scope;
    docs/test-count.txt raised from 841 to 964.

### Exactness of the Run 4 tools (output of `pnpm docs:exactness`, generated)

| Tool      | Family          | Exact run (RationalField) | Exact examples | Otherwise                         |
| --------- | --------------- | ------------------------- | -------------- | --------------------------------- |
| reflect   | transformations | can succeed               | 4/4            |                                   |
| rotate    | transformations | can succeed               | 2/3            | inexact: sin(60°) is not rational |
| homothety | transformations | can succeed               | 3/3            |                                   |
| translate | transformations | can succeed               | 2/2            |                                   |
| spiral    | transformations | can succeed               | 2/2            |                                   |
| compose   | transformations | can succeed               | 1/1            |                                   |
| inverse   | transformations | can succeed               | 1/1            |                                   |
| apply     | transformations | can succeed               | 2/2            |                                   |

## Not done

Nothing in Run 4's scope. Not started (later runs): the language (lexing lowercase managed
names such as `l*`, printing `@layer … = image(…)`, reporting `reservedName` as a
diagnostic), the scene (hiding images that coincide with their visible sources: the scenario
names A*, B*, l*), the editor (applyEdit with history on top of applyDocEdit, coalesced drags
using dragThrough), claims, export, the views UI (v1.1).

## Known bugs

None known. Found and fixed in this run, each with its test in the same commit:

- `renameObject` (Run 2) renamed the direct images of a source but not images of images in a
  chained derived layer (A** kept its old name, violating I4). → `rename-chain.test.ts`
  (7f264f7).

## Uncertain

- **Sync is not part of I4** (ADR-0007 decision 6). SPEC §5 I4 says each managed object
  "matches its rule exactly"; I read completeness ("every source object has its image") as law
  L13's sync, checked by `syncProblems` after every edit, because Run 2's frozen tests assert
  I1–I8 on hand-built rule documents without every image. If the maintainer wants
  completeness inside `assertInvariants`, those frozen tests need an ADR-justified change.
- **Numbers, measures and maps are not imaged** (note A, ADR-0007 decision 9), as the run
  prompt asked; recorded as a clarification of SPEC §8.2. Objects whose kinds are unknown (an
  unknown tool, arguments no overload takes) ARE imaged (their images are Undefined).
- **The scale factor of a map is zero when both components are within EPS (dimensionless)**,
  as `div` decides a zero divisor (ADR-0003 item 17), not with the band: homothety(O, 1e-8) is
  a valid map in floats. A composition of valid maps can collapse in floats (10⁻⁵ · 10⁻⁵):
  Undefined there, defined over Q and mod p (L3 excludes such samples only if they touch the
  band; none did).
- **Placement**: a missing image goes right after the later of its source and its map (not
  at the end of the document); `move` keeps I2 through the stable topological order, so an
  object cannot move before what it is built from (the move then lands later than asked).
- **Drag-through of a free point** stores T⁻¹(cursor) as the exact decimals of the doubles;
  the editor's rounding at drag end (SPEC §12) is the editor run's.
- `Signature.output` (new, optional) narrows an overload's result kinds; only the map tools
  declare it. The language run may want the same narrowing for its static checks.
- Mathematical facts used (I am confident of each): reflection in the line p + t·d is
  z ↦ p + (d/d̄)·conj(z − p); the composition and inverse formulas of ADR-0007 decision 1;
  by Niven's theorem, cos θ and sin θ are both rational for θ a rational number of degrees
  only at the multiples of 90°; similarities preserve incidence and map circles to circles
  (centre to centre, radius times |a|); an anti-similarity reverses orientation (so arcs and
  orient(±)); inversion maps a segment through its centre to the complement of a bounded
  interval of the line (ADR-0007 decision 17, Phase 2, documented only).

## Changed frozen tests

No line of a file frozen at `run-3b` was modified or removed (`add-only: frozen tests
compared with run-3b, 0 violation(s)`). Lines were ADDED to these frozen files:

- `packages/kernel/test/registry.test.ts`: the eight new tool names appended to the list.
- `packages/kernel/test/degenerate.test.ts`: one import, `...TRANSFORM_CASES` in the table.
- `packages/kernel/test/tools.property.test.ts`: one import, `...TRANSFORM_PROPERTIES`.
- `packages/kernel/test/exports.test.ts`: imports and the surfaces of `./similarity`,
  `./derived`, `./derived-edit`, `./doc-edit`, `./views`, `./drag`; one frozen-constant check.
- `scripts/exactness/table.test.ts`: one test for the Run 4 rows.
- Helpers (not frozen): `helpers/l3-plans.ts` (the maps' plan, five lines).

## Acceptance command output

### Clean clone of 8fa07d1 (`pnpm install --frozen-lockfile && pnpm verify`)

```
$ git clone … && git checkout 8fa07d1 && pnpm install --frozen-lockfile   # Done in 1.8s using pnpm v10.28.0
$ pnpm verify
All matched files use Prettier code style!
✔ no dependency violations found (182 modules, 1047 dependencies cruised)
ok   tolerance: 259 files scanned, 0 violation(s)
ok   file-length: 259 files scanned, 0 violation(s)
ok   test-count: 964 tests, floor 964, 0 violation(s)
ok   disabled-tests: 259 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-3b, 0 violation(s)
ok   forbidden-words: 259 files scanned, 0 violation(s)
L13 incidence RationalField: 617 incident and 1489 apart pairs preserved
L13 incidence ModPField: 727 incident and 1781 apart pairs preserved
L13 incidence FloatField: 651 exactly incident pairs stay incident
L3 reflect: 2387 defined + 6 Undefined agree, 0 not exact, 7 excluded (band); mod p 2394
L3 rotate: 2117 defined + 0 Undefined agree, 283 not exact, 0 excluded (band); mod p 2117
L3 homothety: 2165 defined + 235 Undefined agree, 0 not exact, 0 excluded (band); mod p 2165
L1 transforms FloatField: 1500 documents, 70244 objects (27025 images), 0 throws; reached {"is undefined":29845,"coincident points: line(A, B)":1431,"the map collapses the plane":1489,"spiral(A, B, C, D) needs":693,"homothety: the ratio k is 0":446,"apply does not accept":303}
L3 translate: 2398 defined + 2 Undefined agree, 0 not exact, 0 excluded (band); mod p 2398
L3 spiral: 2399 defined + 1 Undefined agree, 0 not exact, 0 excluded (band); mod p 2399
L3 compose: 2146 defined + 122 Undefined agree, 132 not exact, 0 excluded (band); mod p 2146
L3 inverse: 2287 defined + 50 Undefined agree, 63 not exact, 0 excluded (band); mod p 2287
L3 apply: 2291 defined + 64 Undefined agree, 45 not exact, 0 excluded (band); mod p 2291
L13 model: 500 runs (seed 20261020); {"tried":{"add":3546,"addDerived":1099,"rename":387,"setLayers":358,"removeRule":353,"redefine":340,"addLayer":335,"move":356,"moveTLater":352,"removeLayer":343,"redefineT":351,"noimage":360,"drag":357,"view":343,"updateRule":325,"remove":365,"updateLayer":365},"applied":{"add":3542,"addDerived":361,"setLayers":166,"removeRule":63,"redefine":123,"addLayer":321,"moveTLater":79,"removeLayer":73,"rename":216,"drag":245,"remove":294,"move":269,"updateLayer":365,"noimage":300,"view":102,"updateRule":44,"redefineT":33},"chains":309,"maxObjects":61,"maxImages":43,"dragsThrough":7,"notDraggable":45,"dragsAtCursor":6}
L1 transforms RationalField: 1500 documents, 70244 objects (27025 images), 0 throws; reached {"is undefined":25207,"spiral(A, B, C, D) needs":613,"coincident points: line(A, B)":1204,"homothety: the ratio k is 0":208,"apply does not accept":208}
invariants: 3196 edits applied, 1604 refused, all valid
L1 transforms ModPField: 1500 documents, 70244 objects (27025 images), 0 throws; reached {"is undefined":24804,"spiral(A, B, C, D) needs":613,"coincident points: line(A, B)":1203,"homothety: the ratio k is 0":206,"apply does not accept":189}
L13 FloatField: 3000 draws (1481 anti), kinds {"point":727,"line":749,"polygon":752,"circle":772}
L13 RationalField: 3000 draws (1534 anti), kinds {"line":718,"polygon":742,"point":789,"circle":751}
L13 ModPField: 3000 draws (1469 anti), kinds {"point":786,"line":728,"polygon":754,"circle":732}
 Test Files  85 passed (85)
      Tests  964 passed (964)
Statements   : 99.02% ( 2743/2770 )
Branches     : 97.26% ( 2168/2229 )
Lines        : 99.46% ( 2233/2245 )
verify exit=0
```

"L13 model": `tried` counts every command drawn, `applied` the successful edits (the rest
were refused, which is part of the test: refusals must leave a valid synced document);
`chains` counts states with a rule whose source is a derived layer.

### Nightly scale (NIGHTLY=1, 20,000 runs of the model-based fuzzer)

```
$ NIGHTLY=1 npx vitest run packages/kernel/test/laws/l13-model.test.ts   # local, 8fa07d1 (77 s)
L13 model: 20000 runs (seed 20261020); {"tried":{"add":142623,"addDerived":42650,"rename":14269,"setLayers":14194,"removeRule":14153,"redefine":14221,"addLayer":14068,"move":14197,"moveTLater":14282,"removeLayer":14296,"redefineT":14079,"noimage":14242,"drag":14311,"view":14351,"updateRule":14397,"remove":14088,"updateLayer":14188},"applied":{"add":142561,"addDerived":12870,"setLayers":7157,"removeRule":2605,"redefine":5906,"addLayer":13306,"moveTLater":2744,"removeLayer":3387,"rename":8106,"drag":10348,"remove":11084,"move":11197,"updateLayer":14188,"noimage":12078,"view":5132,"updateRule":2193,"redefineT":979},"chains":12273,"maxObjects":65,"maxImages":45,"dragsThrough":188,"notDraggable":1540,"dragsAtCursor":174}
      Tests  1 passed (1)
```

### CI on GitHub

| Workflow                 | Run                                                         | Result                                                                                                                                                                 |
| ------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ci                       | https://github.com/youseng/geomira/actions/runs/39383618616 | success on 8fa07d1 (push: the final code commit)                                                                                                                       |
| deploy                   | https://github.com/youseng/geomira/actions/runs/39383618563 | success on 8fa07d1                                                                                                                                                     |
| nightly test (NIGHTLY=1) | https://github.com/youseng/geomira/actions/runs/39383624457 | success on 8fa07d1 (job `test`: 20,000 runs of the model-based fuzzer); mutation-num success; mutation-kernel running                                                  |
| ci                       | https://github.com/youseng/geomira/actions/runs/39383268412 | success on 42448b5 (ADR-0007, floor 964)                                                                                                                               |
| ci                       | https://github.com/youseng/geomira/actions/runs/39382995930 | success on 5808d6d (model-based fuzzing)                                                                                                                               |
| nightly                  | https://github.com/youseng/geomira/actions/runs/39382995811 | failure on 5808d6d: job `test` (NIGHTLY=1) success; mutation-kernel's dry run failed (laws at 25%: l1-transforms reached the float collapse 0 times); fixed in 8fa07d1 |
| ci                       | https://github.com/youseng/geomira/actions/runs/39380349388 | success on 91f4fb5 (transformations)                                                                                                                                   |

The commit that adds this STATUS (documentation only) gets its own ci run, listed in the PR.

## Requests

- Dev-only dependency added (allowed runtime dependencies unchanged): **fast-check 4.10.2**
  (tests only), for the run's explicit `fc.commands` requirement (ADR-0007 decision 15).
  Please confirm, or say if a hand-written command generator is preferred.
- The `run-4` tag is for the maintainer to place on the merge of this run's PR.
- Please confirm the two readings under "Uncertain" (sync outside I4; unknown kinds imaged).

## Notes for later runs

- The language run: lex lowercase managed names (`l*`, `ω*`), print and parse
  `@layer name = image(T, source) [suffix=…] [exclude=…]` into `addDerivedLayer`, report
  `reservedName` / rule errors as diagnostics, and desugar `reflect(X, l)` etc. as written
  (they are overloads of the same tools).
- The editor run: build applyEdit on `applyDocEdit` (DocEdit) and use `dragThrough` when the
  dragged object is managed; the removal and `added` lists come with every edit.
- The scene run: hide a managed image whose value coincides with its source while the source
  is drawn (SPEC §13); the scenario's A*, B*, l* are the test case.
- A tool whose overloads have narrower results than its outputKinds should declare
  `Signature.output`, so derived layers image exactly the geometric objects.

---

## Run 3b: ACCEPTED (2026-10-20)

Candidates and selectors (SPEC §7). Base check first: Run 3a was ACCEPTED (tag `run-3a` =
`main` = 8adccc9), `pnpm install && pnpm verify` was green locally on it (718 tests, add-only
compared with `run-3a`), and ci and deploy were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39338015540,
https://github.com/youseng/geomira/actions/runs/39338015541), so there was no red base.

Every criterion holds: verify is green locally, in a clean clone (c6ac36c) and in CI (table
under "CI on GitHub"); candidates for intersect(curve, curve), tangent_point and tangent_from;
every selector of SPEC §7 with the band rules and the parse-level errors;
`isOrientationDependent`; each selector checked on 500 random figures, the mirror tests,
the band edges, law L11 for every branchable tool and other(), 13 theorems with selectors;
and the registry audited against SPEC §6.2 item by item (table below). One reading needs
the maintainer's confirmation (see "Uncertain", first item): SPEC §6.2 also lists the
transformation tools, the display marks and `text`, and the `triangle` sugar, which belong
to later runs (transformations, scene, language); they are NOT registered, because the run
prompt and CLAUDE.md forbid starting later runs' work. Every other §6.2 tool is registered,
including three that Runs 2 and 3a had missed (`ninepoint_center`, `power`, `radius`), added
here first. Kernel coverage 99.33% lines; kernel mutation score 99.17% (incremental, c6ac36c;
97.46% in the full run on 7e4c55c, whose survivors pointed at test gaps now closed).

## Done (each item → the test file that proves it)

1. **SPEC §6.2 audit: three tools that earlier runs missed** (8766c5d, before the run's own
   work): `ninepoint_center` (the midpoint of OH), `power(P, c)` = |PO|² − r² (exact),
   `radius(c)` = √r² (exact over Q exactly when r² is a rational square). Each with
   implementation, registry entry, degenerate cases, a property test, `export: 'numeric'`
   and generated docs. → `helpers/degenerate-gaps.ts` (in `degenerate.test.ts`),
   `helpers/gap-properties.ts` (in `tools.property.test.ts`), L3 (`laws/l3-oracle.test.ts`).
2. **Candidates** (SPEC §6.1, ADR-0006 items 1–9): `ToolSpec.candidates?<T>(F, args, ctx)`
   (0–2 values in a fixed order, the double point as one, Inexact entries when the roots are
   not representable); `compute<T>(F, args, ctx, selectors?)`; `Signature.branch`
   (BranchShape). intersect gains line ∩ circle (either order) and circle ∩ circle;
   `tangent_point(P, c, selectors)` and `tangent_from(P, c, selectors)` are new
   (tangent_from: the chiral tangent at the chosen touch point). The count is decided on the
   DISCRIMINANT measured as a length with the band (maintainer's note A): clearly negative →
   Undefined ("no intersection: …", "P lies inside the circle"), within the band → ONE double
   point, clearly positive → two candidates; exact over Q, an exact zero test mod p.
   Positions mid ∓ off carry structural along/orient labels. → `candidates.test.ts`,
   `helpers/degenerate-branch.ts` (in `degenerate.test.ts`: 14 new intersect cases, 6 per
   tangent tool), `helpers/branch-properties.ts` (exact over Q).
3. **Selectors exactly per SPEC §7** (`src/select.ts`): filters `same_side`,
   `opposite_side`, `on_arc(B, C, [not] A)`, `between`, `inside`, `outside`; rankers `near`,
   `far_from`, `other(P)` (P on both objects decided with the banded incidence of
   incidence.ts; the other point by Vieta / reflection without square roots, exact in every
   field and identical to the other() tool bit for bit); `along(±)` (line ∩ circle) and
   `orient(±)` (circle ∩ circle, tangent choices). Band rules: a deciding quantity within
   the band → Undefined("ambiguous: …"); zero survivors → "no … satisfies …"; two →
   "ambiguous: add a selector"; ties → Undefined; mod p any order-based decision → Inexact.
   → `selectors.predicates.test.ts`, `selectors.band.test.ts`,
   `helpers/degenerate-branch.ts`.
4. **Parse-level errors for bare indices and missing selectors** (`@geomira/kernel/selector-check`,
   ADR-0006 item 14): decided statically from the kinds an expression can have, with a hint;
   also selectors on a tool that takes none, misapplied along/orient/other, other twice.
   There is no parser yet: the language run reports these diagnostics as parse errors at
   the call's line and column. Evaluation agrees (a bare index evaluates to Undefined with
   the same message). → `selector-check.test.ts`.
5. **`isOrientationDependent(selector, line)`** per SPEC §7 (`@geomira/kernel/selector`),
   checked on the chirality flags of actual lines and against mirrored figures. →
   `selector.test.ts`, `selectors.mirror.test.ts`.
6. **Each selector returns the candidate satisfying its predicate in 500 random figures**
   (14 forms: same_side, opposite_side, on_arc, on_arc not, between, inside, outside, near,
   far_from, other, along(±), orient(±); candidates from independent formulas; one, two and
   zero survivors all occur for the filters). → `selectors.predicates.test.ts`.
7. **Mirror tests** (300 figures, no selector flipped): gliders mirrored BY POSITION and
   re-projected (asserted: t on line(A, B), −t on perp_bisector(A, B)); 3,795 equivariant
   choices are the mirror image of the original, 3,600 orientation-dependent ones (orient,
   along on perp_bisector / tangent / perp) the mirror of the other candidate; along on
   line(A, B) and line(G, E) is equivariant; Undefined results mirror too. →
   `selectors.mirror.test.ts`.
8. **Ambiguity at the band edges**: every deciding quantity (reference and candidate sides,
   on_arc, between ends, inside/outside, near/far_from ties, other(P)'s incidence, segment
   ends) at ±0.5 EPS, ±0.5, ±0.9, ±1.1, ±2 BAND (scale 100): Undefined inside the band,
   decided outside; and the discriminant's band for line ∩ circle, external and internal
   tangency of circles and tangents from a point (double point / none / two). →
   `selectors.band.test.ts`.
9. **Continuity L11** for intersect (line ∩ circle on achiral and chiral lines, circle ∩
   circle with external and internal tangency), tangent_point, tangent_from and other()
   (the tool and the selector): 476 paths through tangency, exactly tangent (integer data)
   and nearly tangent samples (±1e-12, ±EPS, ±BAND multiples): the value is the selected
   branch (never the other one), the double point within the band, Undefined beyond;
   |ΔV| ≤ 1.5·L·Δs away from tangency (38,522 steps), |ΔV| ≤ |ΔE| + h_band near it (9,350
   steps; ADR-0006 item 16); other() moves through tangency with |ΔX| ≤ 2r·Δφ (3,720
   steps). → `laws/l11-continuity.test.ts`.
10. **13 theorem tests with selectors** (≥ 10 asked), each over FloatField and, where exact,
    over Q (Heronian triangles for the side-length tools): the incenter–excenter lemma with
    other(A); the arc midpoint (other, on_arc not A, opposite_side); the antipode
    (far_from); Thales (other); equal tangents (other(B), orient); tangent–secant (along);
    chord of contact = polar and tangent_from (orient); the common chord (orient);
    intersecting chords (along); the butterfly theorem; Reim's theorem (other); tangent
    lengths s − a and s (orient); and the incircle touch point as the double point of
    intersect(line(B, C), incircle) without a selector. → `theorems-selectors.test.ts`.
    Sanity check: four deliberate bugs in pairs.ts / tangent-from.ts (orientation label,
    Vieta, the radical line, the chord of contact) failed 2, 8, 2 and 6 of them.
11. **L1 for branching tools** (the note on ADR-0002): 2,000 documents per field aimed at
    exactly and nearly tangent lines and circles, concentric and equal circles, P on /
    nearly on / inside c and at the centre, coincident points, segments and rays, degenerate,
    wrong-kind and Undefined selector references, misused selectors, bare indices: 0
    throws, 0 non-finite in Float, Rational and ModP; every listed situation reached in
    FloatField. The frozen L1 fuzzers fuzz the new tools too (registry-driven). →
    `laws/l1-branch.test.ts` (`helpers/fuzz-branch.ts`).
12. **L3 for branching tools**: the frozen L3 compares tangent_point / tangent_from (plan: P
    exactly on c) and every intersect signature; `laws/l3-branch.test.ts` compares calls
    WITH selectors on integer figures whose candidates are rational: 1,512 defined + 2,465
    Undefined agree, 23 excluded (band), 243 mod-p comparisons (other(P)). →
    `laws/l3-oracle.test.ts`, `laws/l3-branch.test.ts`.
13. Selector sanity check: five deliberate bugs in select.ts / tangent-from.ts; four failed
    10, 6, 4 and 8 tests, the fifth was equivalent (`g !== 1` where g can only be ±1).
14. ADR-0006 (branch selection); packages/kernel/README.md; docs/tools.md regenerated
    (examples with selectors, including irrational ones); the exactness table below;
    docs/test-count.txt raised from 718 to 841.
15. **Test gaps found by mutation testing, closed** (c6ac36c): the messages naming the
    object other(P) checks first, the ray in "outside the ray" and the range-end messages;
    a ray that meets a circle once needs no selector; exact tangency of circles with
    irrational radii over Q (the exact sign of D) and mod p; degenerate first arguments.
    Dead or equivalent code removed (other(P)'s data in one optional field that line ∩ line
    omits; a no-op shortcut; an unused default parameter). → `branch-gaps.test.ts`.

### Registry vs SPEC §6.2, item by item

| SPEC §6.2 item                                                                                                                               | Registry                                                                         | Run   |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----- |
| `(x,y)` / `point(x,y)`                                                                                                                       | `point` (the `(x, y)` literal is language syntax)                                | 2     |
| `on(obj[, param])`                                                                                                                           | `on` (the parameterless form is desugared by the language, ADR-0004 item 9)      | 3a    |
| `param(min,max,v)`, `midpoint`, `divide(A,B,t)`                                                                                              | `param`, `midpoint`, `divide`                                                    | 2     |
| `intersect(a,b, selectors)`                                                                                                                  | `intersect`: lines (Run 2); line ∩ circle, circle ∩ circle with selectors        | 2, 3b |
| `other(a,b,P)`                                                                                                                               | `other`                                                                          | 3a    |
| `foot(P,l)`, `foot(P,A,B)`                                                                                                                   | `foot` (both signatures)                                                         | 2     |
| `center(c)`                                                                                                                                  | `center`                                                                         | 3a    |
| `circumcenter`, `orthocenter`, `centroid`                                                                                                    | `circumcenter`, `orthocenter`, `centroid`                                        | 2     |
| `ninepoint_center`                                                                                                                           | `ninepoint_center` (missed by Runs 2 and 3a)                                     | 3b    |
| `incenter`, `excenter(A,B,C)`                                                                                                                | `incenter`, `excenter`                                                           | 3a    |
| `tangent_point(P,c,selectors)`                                                                                                               | `tangent_point`                                                                  | 3b    |
| `line`, `segment`, `ray`, `parallel`, `perp`, `perp_bisector`                                                                                | the same six                                                                     | 2     |
| `bisector(A,B,C)`, `ext_bisector`                                                                                                            | `bisector`, `ext_bisector`                                                       | 3a    |
| `tangent(P,c)`                                                                                                                               | `tangent`                                                                        | 3a    |
| `tangent_from(P,c,selectors)`                                                                                                                | `tangent_from`                                                                   | 3b    |
| `polar(P,c)`, `radical_axis(c1,c2)`                                                                                                          | `polar`, `radical_axis`                                                          | 3a    |
| `circle(O,A)`, `circle(O,r)`, `circle(A,B,C)` = `circumcircle`                                                                               | `circle` (three signatures), `circumcircle`                                      | 3a    |
| `cline(A,B,C)`, `diameter_circle`, `incircle`, `excircle`, `ninepoint_circle`                                                                | the same five                                                                    | 3a    |
| `dist`, `dangle(A,B,C)`, `angle(A,B,C)`, `ratio(A,B,C,D)`, `area`                                                                            | the same five                                                                    | 2     |
| `power(P,c)`, `radius(c)`                                                                                                                    | `power`, `radius` (missed by Run 3a)                                             | 3b    |
| arithmetic and sqrt/sin/cos/tan (degrees) on numbers                                                                                         | `add`, `sub`, `mul`, `div`, `neg`; `sqrt`, `sin`, `cos`, `tan`                   | 2, 3a |
| `polygon`                                                                                                                                    | `polygon`                                                                        | 2     |
| `reflect(l)`, `reflect(P)`, `rotate(O,θ)`, `homothety(O,k)`, `translate(A,B)`, `spiral(A,B,C,D)`, `compose`, `inverse`, `apply`, image sugar | **not registered**: SPEC §8 transformations (with layers and views), a later run | later |
| `mark_angle`, `mark_right`, `mark_segment`, `text`                                                                                           | **not registered**: display values the scene (SPEC §13) defines, a later run     | later |
| `triangle A B C [type]` (sugar)                                                                                                              | **not a tool**: a language statement (SPEC §11.1), the language run              | later |
| v1.1: `spiral_center`, `isogonal`, `symmedian`, `pole`, `radical_center`, `arc`                                                              | not v1 (Run 13)                                                                  | v1.1  |

The registry holds 52 tools (`registry.test.ts` lists them); `docs/tools.md` documents
each, generated from the registry.

### Exactness of the Run 3b tools (output of `pnpm docs:exactness`, generated)

The rows of the earlier tools are unchanged (see Run 3a below). intersect gained four
examples with selectors (one with irrational candidates); branchable tools are exact
exactly where their square roots are rational, and `other(P)` is always exact.

| Tool             | Family   | Exact run (RationalField) | Exact examples | Otherwise                            |
| ---------------- | -------- | ------------------------- | -------------- | ------------------------------------ |
| intersect        | points   | can succeed               | 4/5            | inexact: √(2) is not rational        |
| ninepoint_center | points   | can succeed               | 1/1            |                                      |
| power            | measures | can succeed               | 1/1            |                                      |
| radius           | measures | can succeed               | 1/2            | inexact: √(2) is not rational        |
| tangent_point    | points   | can succeed               | 1/2            | inexact: √(275/1296) is not rational |
| tangent_from     | lines    | can succeed               | 1/2            | inexact: √(275/1296) is not rational |

## Not done

Nothing in Run 3b's scope. Not started (later runs): transformations, layers and views
(SPEC §8), claims, language (it will report the selector diagnostics as parse errors),
scene (including the display marks and `text`), editor (including the GUI selector choice of
SPEC §7, which will use `candidates`), export.

## Known bugs

None known. Found and fixed in this run, each with its test in the same commit:

- The other(P) selector computed the Vieta point with a different operation order than the
  other() tool, so the two differed in the last bit (found by L11, which compares them
  exactly). pairs.ts now uses other.ts's operations and range decision. →
  `laws/l11-continuity.test.ts` (4657487, 88543f0).

## Uncertain

- **The scope of "every SPEC §6.2 v1 tool registered".** SPEC §6.2 also lists the
  transformation tools, the display marks and `text`, and the `triangle` sugar. They are
  not registered: they belong to the transformations, scene and language runs, and the run
  prompt says "Do not touch later runs' scope". I read the criterion as every §6.2 tool of
  the runs up to 3b (all registered, the three missed ones added). If the maintainer meant
  every tool of §6.2 literally, this run is NOT ACCEPTED until those are registered.
- Tangency is decided on the discriminant measured as a LENGTH (r − h, r₁ + r₂ − d,
  d − |r₁ − r₂|, |OP| − r), not as the raw r² − h² against BAND·scale²: the raw form would
  call a line at 0.95r from the centre of a circle of radius 10⁻³·scale tangent. This keeps
  note A's point (no square root of a rounding residue decides anything): the length is
  (a² − b²)/(a + b), and over Q the sign is exact.
- At the edge of the band the selected point steps from the double point to a candidate by
  the exact half chord at gap BAND·scale (√(2·BAND·r·scale) ≈ 4.5·10⁻⁴·scale for a line and
  a circle of radius ≤ scale; larger for nearly concentric internally tangent circles,
  ADR-0006 item 16). L11 bounds it explicitly; it is the same as the motion of the exact
  candidates across the band.
- `other(P)` returns "the candidate other than P": P itself only as the double point (a
  literal "farther of the survivors" would return P when the other point was filtered out).
  other(·) twice in one call is refused.
- along(±) / orient(±) name a BRANCH (labels of the pair), not a rank among survivors: on a
  segment whose further intersection is off the segment, along(+) gives "no intersection
  satisfies along(+)", not the other point (no silent change of branch while dragging).
- `on_arc(B, C, [not] A)` is A's side of line BC (the arc BC that contains A for points of
  one circle through B and C); `between(A, B)` is strictly between the perpendiculars to AB
  at A and B (segment AB for points of line AB). Concyclicity is not checked.
- `tangent_from` is chiral (the tangent at T, direction rot90(T − O)) and its selectors
  judge the touch point T; SPEC lists tangent among the chiral lines.
- along(±) on line ∩ line (one candidate) is refused as "does not apply", so it can never
  mislead the orientation verdict (L16).
- `compute`'s selectors are its last, optional parameter (SPEC §6.1 writes them before
  ctx); ADR-0006 item 1.
- Mod p "misses", "apart" and "inside" are not decidable (no order): a non-zero
  discriminant counts two algebraic candidates, which are Inexact; an exact zero is the
  double point.
- The parse-level checks live in the kernel (`selector-check`) until the language exists;
  a call needs a selector when it can have two candidates for SOME argument kinds (cline).
- Mathematical facts used (I am confident of each): the incenter–excenter lemma; the
  bisector at A meets the circumcircle at the midpoint of arc BC not containing A, which is
  on the perpendicular bisector of BC; the antipode of A is the reflection of H in the
  midpoint of BC; Thales; equal tangent lengths and OT ⟂ PT; the power of a point (secants,
  tangents, intersecting chords); the chord of contact is the polar; the common chord is
  perpendicular to the line of centres and lies on the radical axis; the butterfly theorem
  (for both pairings of the chords' ends, by Desargues' involution theorem); Reim's theorem;
  the tangent lengths from A are s − a (incircle) and s (excircle opposite A); the touch
  points of the incircle and of the excircle opposite A on BC are symmetric about its
  midpoint.

## Changed frozen tests

No line of a file frozen at `run-3a` was modified or removed (`add-only: frozen tests
compared with run-3a, 0 violation(s)`). Lines were ADDED to these frozen files:

- `packages/kernel/test/registry.test.ts`: `'ninepoint_center'`, `'power'`, `'radius'`,
  `'tangent_point'`, `'tangent_from'` appended to the expected registry list.
- `packages/kernel/test/exports.test.ts`: two imports and the `./selector` and
  `./selector-check` surfaces.
- `packages/kernel/test/degenerate.test.ts`: two imports, `...INTERSECT_CURVE_CASES` inside
  the `intersect` entry, `...GAP_CASES` and `...TANGENT_CASES` in the table.
- `packages/kernel/test/tools.property.test.ts`: two imports and `...GAP_PROPERTIES`,
  `...BRANCH_PROPERTIES`.
- `scripts/exactness/table.test.ts`: one test for the Run 3b rows.
- Helpers (not frozen): `helpers/l3-plans.ts` (its incidence plan now also serves
  tangent_point and tangent_from: the condition `tool !== 'tangent' && tool !== 'other'`
  became a list `INCIDENCE`, plus one line that leaves half of their samples random).

## Acceptance command output

### Clean clone of c6ac36c (`pnpm install --frozen-lockfile && pnpm verify`; 7e4c55c, before the mutation gaps were closed, was green too with 837 tests)

```
$ git clone … && git checkout c6ac36c && pnpm install --frozen-lockfile   # Done in 1.1s using pnpm v10.28.0
$ pnpm verify
All matched files use Prettier code style!
✔ no dependency violations found (157 modules, 827 dependencies cruised)
ok   tolerance: 233 files scanned, 0 violation(s)
ok   file-length: 233 files scanned, 0 violation(s)
ok   test-count: 841 tests, floor 837, 0 violation(s)
ok   disabled-tests: 233 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-3a, 0 violation(s)
ok   forbidden-words: 233 files scanned, 0 violation(s)
L3 intersect: 444 defined + 1723 Undefined agree, 202 not exact, 31 excluded (band); mod p 257
L1 branch FloatField: 2000 documents, 112976 objects (27943 branchable calls, 1034 defined without selectors: double points and lone intersections), 48767 Undefined, 92 Inexact, 0 throws, 0 non-finite; reached: the line misses the circle 265, the circles are apart 43, one circle lies inside the other 59, concentric circles 1613, P lies inside the circle 568, ambiguous: add a selector 183, satisfies 578, does not apply to 1923, may appear only once 253, bare index 1044, takes no selectors 1491, needs the point on 934, within the band of incidence 121, lies on the line 306, needs two distinct 205, is undefined 36023, coincident points 1154
L1 branch RationalField: 2000 documents, 112976 objects (27943 branchable calls, 625 defined without selectors: double points and lone intersections), 47939 Undefined, 2414 Inexact, 0 throws, 0 non-finite; reached: the line misses the circle 744, the circles are apart 130, one circle lies inside the other 205, concentric circles 1578, P lies inside the circle 683, ambiguous: add a selector 333, satisfies 325, does not apply to 1878, may appear only once 241, bare index 1025, takes no selectors 1491, needs the point on 949, within the band of incidence 0, lies on the line 167, needs two distinct 103, is undefined 35339, coincident points 1130
L1 branch ModPField: 2000 documents, 112976 objects (27943 branchable calls, 587 defined without selectors: double points and lone intersections), 43118 Undefined, 7852 Inexact, 0 throws, 0 non-finite; reached: the line misses the circle 0, the circles are apart 0, one circle lies inside the other 0, concentric circles 1569, P lies inside the circle 456, ambiguous: add a selector 596, satisfies 0, does not apply to 1866, may appear only once 234, bare index 1016, takes no selectors 1491, needs the point on 1164, within the band of incidence 0, lies on the line 0, needs two distinct 76, is undefined 32443, coincident points 1120
L3 ninepoint_center: 2137 defined + 234 Undefined agree, 0 not exact, 29 excluded (band); mod p 2137
L3 power: 2100 defined + 284 Undefined agree, 0 not exact, 16 excluded (band); mod p 2100
L3 radius: 588 defined + 314 Undefined agree, 1487 not exact, 11 excluded (band); mod p 0
L3 tangent_point: 1201 defined + 1191 Undefined agree, 0 not exact, 8 excluded (band); mod p 1202
L3 tangent_from: 1218 defined + 1173 Undefined agree, 0 not exact, 9 excluded (band); mod p 1222
L11 branch: 476 paths through tangency, 38522 steps with |ΔV| ≤ 1.5·L·Δs, 9350 near-tangency steps with |ΔV| ≤ |ΔE| + h_band
L11 other(): 3720 steps through tangency, |ΔX| ≤ 2r·Δφ, no Undefined
theorem (float) the incenter–excenter lemma with other(A): 199 hold, 0 degenerate, 1 ill-conditioned
theorem (heronian) the incenter–excenter lemma with other(A): 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the arc midpoint: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (heronian) the arc midpoint: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the antipode intersect(line(A, O), Γ, far_from(A)) = 2O −: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (rational) the antipode intersect(line(A, O), Γ, far_from(A)) = 2O −: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) Thales: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) Thales: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) equal tangents: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (rational) equal tangents: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) tangent–secant: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (float) the chord of contact is the polar; tangent_from(P, c, orient: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (rational) the chord of contact is the polar; tangent_from(P, c, orient: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the common chord (orient(±)) is perpendicular to the line o: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) the common chord (orient(±)) is perpendicular to the line o: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) intersecting chords: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the butterfly theorem: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (float) Reim's theorem: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) Reim's theorem: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) tangent lengths from A: 199 hold, 0 degenerate, 1 ill-conditioned
selector same_side: 396 one survivor, 72 two, 32 none; 0 draws not decisive
theorem (heronian) tangent lengths from A: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) intersect(line(B, C), incircle) with no selector is the doub: 200 hold, 0 degenerate, 0 ill-conditioned
selector opposite_side: 370 one survivor, 40 two, 90 none; 0 draws not decisive
theorem (heronian) intersect(line(B, C), incircle) with no selector is the doub: 200 hold, 0 degenerate, 0 ill-conditioned
selector on_arc: 192 one survivor, 226 two, 82 none; 0 draws not decisive
selector on_arc not: 177 one survivor, 82 two, 241 none; 0 draws not decisive
selector between: 359 one survivor, 69 two, 72 none; 0 draws not decisive
selector inside: 316 one survivor, 15 two, 169 none; 0 draws not decisive
selector outside: 329 one survivor, 151 two, 20 none; 0 draws not decisive
selector near: 500 one survivor, 0 two, 0 none; 0 draws not decisive
selector far_from: 500 one survivor, 0 two, 0 none; 0 draws not decisive
selector other: 500 one survivor, 0 two, 0 none; 0 draws not decisive
selector along(+): 500 one survivor, 0 two, 0 none; 0 draws not decisive
selector along(-): 500 one survivor, 0 two, 0 none; 0 draws not decisive
selector orient(+): 500 one survivor, 0 two, 0 none; 0 draws not decisive
selector orient(-): 500 one survivor, 0 two, 0 none; 0 draws not decisive
mirror: 3795 equivariant and 3600 orientation-dependent choices mirrored, 405 Undefined agree, 600 gliders re-projected
L3 branch: 1512 defined + 2465 Undefined agree, 0 not exact, 23 excluded (band); mod p 243; defined per shape/selector: {"near":174,"other":482,"cl":341,"between":145,"orient":312,"tangent_point":249,"inside":79,"cc":332,"far_from":159,"tangent_from":238,"along":215,"same_side":113,"lc":352,"on_arc":171,"outside":71,"opposite_side":55}
 Test Files  74 passed (74)
      Tests  841 passed (841)
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
Statements   : 99.33% ( 2245/2260 )
Branches     : 98.11% ( 1771/1805 )
Lines        : 99.56% ( 1834/1842 )
verify exit=0
```

"selector …" lines: the predicate test (decisive figures with one, two and no survivors).
"L3 branch": "defined per shape/selector" counts the defined exact comparisons in which each
shape or selector took part.

### Mutation testing of kernel geometry (`pnpm mutation:kernel`, local)

Full run on 7e4c55c (no incremental file existed locally), 48 minutes:

```
File                 |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files            |  97.46 |   97.70 |     1188 |         0 |         28 |        3 |     1703 |
  intersect.ts       |  97.65 |   97.65 |       83 |         0 |          2 |        0 |      113 |
  pairs.ts           |  79.57 |   79.57 |       74 |         0 |         19 |        0 |      132 |
  range.ts           |  91.67 |   95.65 |       22 |         0 |          1 |        1 |       29 |
  tangent-from.ts    |  98.48 |   98.48 |       65 |         0 |          1 |        0 |       94 |
  circle-measures.ts | 100.00 |  100.00 |       43 |         0 |          0 |        0 |       46 |
```

The survivors of the new code were test gaps (Done, item 15) and dead code, closed in
c6ac36c. Incremental run on c6ac36c (2,579 of 2,909 results reused, 2 minutes 33 seconds):

```
File                 |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files            |  99.17 |   99.34 |     1197 |         0 |          8 |        2 |     1702 |
 tools               |  99.25 |   99.42 |     1190 |         0 |          7 |        2 |     1668 |
  args.ts            |  95.45 |   95.45 |       21 |         0 |          1 |        0 |       50 |
  arithmetic.ts      | 100.00 |  100.00 |       43 |         0 |          0 |        0 |       62 |
  circle-measures.ts | 100.00 |  100.00 |       43 |         0 |          0 |        0 |       46 |
  circles.ts         |  99.28 |   99.28 |      138 |         0 |          1 |        0 |      179 |
  display.ts         | 100.00 |  100.00 |       32 |         0 |          0 |        0 |       25 |
  functions.ts       |  98.21 |  100.00 |       55 |         0 |          0 |        1 |       80 |
  incircle.ts        | 100.00 |  100.00 |       86 |         0 |          0 |        0 |      129 |
  index.ts           | 100.00 |  100.00 |        1 |         0 |          0 |        0 |        0 |
  intersect.ts       | 100.00 |  100.00 |       85 |         0 |          0 |        0 |      113 |
  lines.ts           | 100.00 |  100.00 |       78 |         0 |          0 |        0 |      109 |
  measures.ts        |  99.01 |  100.00 |      100 |         0 |          0 |        1 |      160 |
  on.ts              | 100.00 |  100.00 |       47 |         0 |          0 |        0 |       65 |
  other.ts           | 100.00 |  100.00 |       49 |         0 |          0 |        0 |       74 |
  pairs.ts           |  98.80 |   98.80 |       82 |         0 |          1 |        0 |      130 |
  points.ts          |  98.37 |   98.37 |      121 |         0 |          2 |        0 |      159 |
  range.ts           |  95.65 |   95.65 |       22 |         0 |          1 |        0 |       29 |
  tangent-from.ts    |  98.46 |   98.46 |       64 |         0 |          1 |        0 |       95 |
  tangents.ts        | 100.00 |  100.00 |       70 |         0 |          0 |        0 |       81 |
  triangle.ts        | 100.00 |  100.00 |       53 |         0 |          0 |        0 |       82 |
 geom.ts             |  87.50 |   87.50 |        7 |         0 |          1 |        0 |       34 |
```

99.17% on c6ac36c (informational until v1.1, SPEC §17 L15). The 8 survivors are
equivalent: Run 2's and 3a's five (geom.ts `abs`'s `case -1`, `pointsOf`'s length check,
`param`'s range mod p, the flag of `foot`'s internal line, circles.ts `centreRadius`'s
`s === 'none'`), and three new ones: one operand of `ranged: l.lo !== null || l.hi !==
null` and of rangeName's `l.lo !== null && l.hi !== null` (a v1 line-like value has
`lo === null` only when `hi === null` too), and the chirality flag of the polar line that
tangent-from.ts builds only to test incidence (no result carries it). The 2 NoCoverage
mutants are the messages of unreachable `assertNever` calls (measures.ts, functions.ts).
Stryker ran in a clean clone, so this working tree was never touched during a run.

### CI on GitHub

| Workflow | Run                                                         | Result                                                                                        |
| -------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| ci       | https://github.com/youseng/geomira/actions/runs/39350515735 | success on c6ac36c (push, the last code commit: the mutation gaps): verify, build, Playwright |
| ci       | https://github.com/youseng/geomira/actions/runs/39350519800 | success on c6ac36c (pull_request, PR #6)                                                      |
| deploy   | https://github.com/youseng/geomira/actions/runs/39350515739 | success on c6ac36c (build job; deploy job skipped off the default branch)                     |
| ci       | https://github.com/youseng/geomira/actions/runs/39345792268 | success on bcf0592 (push, the interim STATUS commit)                                          |
| ci       | https://github.com/youseng/geomira/actions/runs/39345799018 | success on bcf0592 (pull_request, PR #6)                                                      |
| ci       | https://github.com/youseng/geomira/actions/runs/39345650020 | cancelled on 7e4c55c (pull_request; superseded by the push of bcf0592)                        |
| ci       | https://github.com/youseng/geomira/actions/runs/39345215160 | success on 7e4c55c (push, before the mutation gaps): verify, build, Playwright                |
| deploy   | https://github.com/youseng/geomira/actions/runs/39345215246 | success on 7e4c55c (build job; deploy job skipped off the default branch)                     |
| ci       | https://github.com/youseng/geomira/actions/runs/39344486107 | success on 482aea7 (push: the theorems)                                                       |
| ci       | https://github.com/youseng/geomira/actions/runs/39344064779 | success on 0a2b26a (push: laws L1 and L3 for branch selection)                                |
| ci       | https://github.com/youseng/geomira/actions/runs/39343627159 | success on 4657487 (push: predicates, mirror, band edges, L11)                                |
| ci       | https://github.com/youseng/geomira/actions/runs/39342405306 | success on 4fb7c83 (push: candidates and selectors)                                           |
| ci       | https://github.com/youseng/geomira/actions/runs/39345173909 | cancelled on 88543f0 (push; superseded by the push of 7e4c55c)                                |

## Requests

- None. No dependency was added.
- The `run-3b` tag is for the maintainer to place on the merge of this run's PR.
- Please confirm the reading of "every SPEC §6.2 v1 tool registered" ("Uncertain", first
  item).

## Notes for later runs

- The language run: report `callDiagnostics` / `selectorDiagnostics` as parse errors;
  `on(obj)` without a parameter is still to be desugared (ADR-0004 item 9).
- The editor's GUI choice (SPEC §7) uses `ToolSpec.candidates` and tries the selectors in
  the order SPEC §7 lists, preferring other(P).
- The claims run: `isOrientationDependent` (L16) and the selector kinds of a closure (L17:
  any filter, ranker other than other(P), along or orient is sign-based).
- A new branchable tool adds a Pair (tools/pairs.ts) and a BranchShape on its overloads.

---

## Run 3a: ACCEPTED (2026-10-19; completed the same day, see "Completion")

### Completion: sqrt, sin, cos, tan (ADR-0005)

The first acceptance of Run 3a missed one item of its prompt: SPEC §6.2 lists sqrt/sin/cos/tan
(degrees) on numbers, and only `+ − × ÷` and negation existed. "Not done" below wrongly said
"Nothing in Run 3a's scope". This completion adds the four tools (Done, items 12–13). Base
check first: `pnpm install && pnpm verify` was green on `main` = f57d247 (681 tests), so there
was no red base. Verify was green locally, in a clean clone and in CI on f873e55 (ci
https://github.com/youseng/geomira/actions/runs/39270898956, deploy
https://github.com/youseng/geomira/actions/runs/39270898955). On review the maintainer chose
the continuous sqrt (ADR-0005, "Revision"; 382985f): verify is green locally and in a clean
clone on 382985f, and CI is green on 382985f (pull_request run) and c5ddc46 (table below). Kernel coverage 99.72% lines; kernel mutation score 99.47%
(full run on f873e55), and 0 survivors in functions.ts after the revision (focused run). The
test-count floor is raised from 681 to 718.

### First acceptance

Circles and gliders (SPEC §4, §6.2, §6.3), no selectors. Base check first: Run 2 was
ACCEPTED (tag `run-2` = `main` = 6e10d9b), `pnpm install && pnpm verify` was green locally
on it, and ci, deploy and nightly were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39244164101), so there was no red base to
repair.

Every criterion holds: verify green locally, in a clean clone and in CI (ci run
https://github.com/youseng/geomira/actions/runs/39258413806 on 43aa3f9, the interim
STATUS commit); every SPEC §6.3 case for the new tools is a named test; L1 (incl. 2,000
circle-degenerate documents), L3 with the band exclusion, glider round trips, cline
switching and 16 theorems pass; the exactness table below is generated. Kernel coverage
99.78% lines (gate 90%); kernel mutation score 99.21% locally and in CI (reported, gated
from v1.1).

## Done (each item → the test file that proves it)

1. **Circle values** (SPEC §4): `Circle { c, r2, arc: null, anchor? }`, every circle tool
   sets its anchor as SPEC §4 lists (circle(O, A): A; circle(A, B, C), circumcircle, cline:
   A; diameter_circle: A; ninepoint_circle: the midpoint of BC; incircle / excircle: the
   touch point on BC; circle(O, r): none). → `helpers/circle-properties*.ts` (anchors
   checked per tool), `theorems-circles-2.test.ts` (touch points on BC).
2. **Tools**, each with one `compute<T>`, registry entry, degenerate cases, a property test,
   `export: 'numeric'`, generated docs (docs/tools.md): circle (3 signatures),
   circumcircle, cline, diameter_circle, ninepoint_circle, center, on, other, tangent,
   polar, radical_axis, incenter, excenter, incircle, excircle, bisector, ext_bisector.
   → `degenerate.test.ts` (now 100 cases; the Run 3a part is in
   `helpers/degenerate-circles.ts` and `helpers/degenerate-gliders.ts`; the meta-test
   checks the table equals the registry), `tools.property.test.ts` (meta-test: every tool
   covered; Run 3a properties in `helpers/circle-properties.ts`, `-2.ts`),
   `tools-circles.direct.test.ts` (compute total on malformed circles and lines),
   `docs.test.ts`. Every SPEC §6.3 case for these tools is a named case: coincident
   defining points, collinear circumcircle (use cline), concentric circles (radical_axis,
   other), tangency → the double point (other), glider on a degenerate object, bisector /
   ext_bisector of a straight and of a zero angle.
3. **Gliders** (SPEC §6.2): `on(l, t)` clamped to the range (Inexact mod p for segments and
   rays); `on(c, u, v)` stereographic from the anchor, rational, the anchor at v = 0;
   `on(c, θ)` by angle (the form for circle(O, r)); the drag map cursor → parameter and the
   exact inverse in `@geomira/kernel/glider`. → `glider.test.ts` (round trips parameter →
   point → parameter exact over Q and mod p incl. the anchor, within rounding over floats;
   the drag map; a cursor going round the circle never makes the glider jump).
4. **cline switching circle ↔ line without NaN** → `cline.test.ts`.
5. **L3 oracle with the exclusion band** for every new tool → `laws/l3-oracle.test.ts`
   (frozen file, lines added: a circle argument and argument plans from
   `helpers/l3-plans.ts`, see "Changed frozen tests"). Counts below; every tool has ≥ 50
   exact comparisons (tangent 2400, other 2100, incircle 1053, …).
6. **L1 totality** (the Run 1 note on ADR-0002): the frozen L1 now fuzzes the new tools too,
   and `laws/l1-circles.test.ts` adds 2,000 documents built to hit circle degeneracies
   exactly and nearly (coincident points, parallel lines, concentric and tangent circles,
   P nearly on c, (0 : 0), straight angles, residuals of ±1e-17) over Float, Rational and
   ModP: 0 throws, 0 non-finite, every listed degeneracy reached. Every division and
   square root in the new computes is guarded (`degenerateCircle`, the (0 : 0) test, the
   excenter's sign check, …).
7. **16 theorems** (≥ 12 asked), each over FloatField and exactly over RationalField (the
   side-length tools on Heronian triangles) → `theorems-circles.test.ts`,
   `theorems-circles-2.test.ts`: nine-point circle through nine points; reflections of H in
   BC and in the midpoint of BC on the circumcircle; Simson line; Miquel; radical axes
   concurrent; power of a point; polar reciprocity; other() consistency (line–circle and
   circle–circle, both involutions); tangency as the double point; the radical axis through
   both common points; incenter–excenter lemma; Feuerbach (|NI| = R/2 − r and
   |NI_A| = R/2 + r_A); Euler OI² = R² − 2Rr; incircle and excircle touch the side lines;
   the excenter on one internal and two external bisectors; the angle bisector theorem.
   Sanity check: with two deliberate bugs (one coordinate of other()'s reflection, the
   excenter's weight) 19 tests failed.
8. **Chirality** of the new line tools against mirrored figures (tangent, polar,
   radical_axis, ext_bisector chiral; bisector and cline's line achiral; the straight-angle
   cases swapped) → `chirality-circles.test.ts`.
9. **Explicit radii in the scale** (SPEC §3.1) → `context-radii.test.ts`.
10. **Generated exactness table** (`pnpm docs:exactness`, below) → `scripts/exactness/table.test.ts`.
11. ADR-0004 (circles, gliders, incidence); packages/kernel/README.md; docs/test-count.txt
    raised from 517 to 681.

12. **sqrt, sin, cos, tan** (SPEC §6.2, ADR-0005), each with one `compute<T>`
    (packages/kernel/src/tools/functions.ts), a registry entry, `export: 'numeric'` and
    generated docs (docs/tools.md). The argument is classified before num is called: an
    exact argument (`Num.exact`) is decided exactly in every field, and a rational result
    keeps its exact value; otherwise the field's banded sign decides: sqrt is continuous
    (x ≥ 0 → √x as computed, −BAND < x < 0 → 0, x ≤ −BAND → Undefined("sqrt of a
    negative number")), and tan at a cosine within the band of 0 → Undefined, as at
    90° (mod 180°) →
    Undefined("tan is undefined at 90° (mod 180°)"). Over Q: sqrt is exact on squares of
    rationals and Inexact otherwise; sin/cos are exact at the angles num's tables cover;
    tan is exact at the multiples of 45° (sin 2θ / (1 + cos 2θ) from the same tables,
    where sin θ or cos θ is not rational). →
    - degenerate cases: `degenerate.test.ts` (table in `helpers/degenerate-functions.ts`:
      negatives, exact and measured; in-band arguments of both signs, on both sides of
      EPS (negatives → 0, positives → their root); just outside the band; exact arguments decided exactly; 90° exactly and within the
      band; Inexact over Q and mod p);
    - properties: `tools.property.test.ts` (`helpers/function-properties.ts`: √(area²) =
      area exactly; sin/cos/tan of a constructed right angle and 45° angle, exact over Q;
      exact values carried; sin² + cos² = 1, tan = sin / cos, sin(180° − θ) = sin θ);
    - theorems: `theorems-functions.test.ts` (Heron, exact on Heronian triangles;
      Pythagoras through the foot of an altitude; the laws of sines and cosines;
      tan A + tan B + tan C = tan A·tan B·tan C);
    - L3: `laws/l3-oracle.test.ts` (frozen; plans in `helpers/l3-plans-functions.ts`:
      exact squares and multiples of 15°, plus measured arguments without an exact value:
      area², −area², dist² on Pythagorean offsets, angles between axis and diagonal
      directions);
    - L1: the frozen `laws/l1-total.test.ts` fuzzes them (registry-driven), and
      `laws/l1-functions.test.ts` adds 2,000 documents aimed at their degeneracies over
      Float, Rational and ModP, checking the FloatField band rules call by call;
    - `functions.test.ts`: exact tables (sin/cos/tan at every multiple of 15° in
      [−720°, 720°], sqrt of n/d), and through `withSqrtLog` / `withDivisorLog` num is
      never asked for √ of a negative or a division by zero;
    - `scripts/exactness/table.test.ts`: the regenerated exactness table;
    - `sqrt-continuity.test.ts` (the revision): on seeded arguments, a grid and the
      doubles next to −BAND, 0, EPS and BAND in [−2·BAND, 10·BAND], at scales 1 and 1000,
      sqrt of a measured number is defined exactly on (−BAND, ∞), non-decreasing and
      ½-Hölder (|√⁺y − √⁺x| ≤ √|y − x|) on adjacent and 2,000 random pairs, so it never
      jumps. It fails (3/3) on the first rule, which stepped by √BAND at x = BAND.
      Sanity check: three deliberate bugs (in-band negatives Undefined, tan = cos/sin, a
      wrong double angle) failed 1–3, 25 and 6 tests; the first was caught only by L1, so
      the degenerate case gained an argument between EPS and BAND, which now catches it too.
13. **L1 fuzzer reaches parallel lines and out-of-range intersections deliberately**
    (`helpers/fuzz.ts`, lines added only). The registry-driven L1 reached "parallel lines"
    and "outside the <range>" only by chance (10 and 8 of 2,000 documents); registering
    four tools reshuffled its random calls to 2 and 2, and to 0 at the reduced law scale of
    the mutation run, whose dry run then failed. It now builds exactly parallel lines and
    segment/ray intersections outside the range (301 and 366). → `laws/l1-total.test.ts`.

### Exactness of each tool (output of `pnpm docs:exactness`, generated from the registry)

"Exact run" is discovered by running each tool's examples over RationalField. The
side-length tools (incenter, excenter, incircle, excircle, bisector, ext_bisector) are
exact exactly when the side lengths are rational (their Heronian example) and Inexact
otherwise (their generic example); that is expected (SPEC §3.4). The angle form of `on`
is Inexact except at rational special angles. sqrt, sin, cos, tan are exact exactly where
their value is rational (an exact square; sin/cos at the multiples of 30° in num's tables;
tan at the multiples of 45°). Mod p, everything needing √ or trig is Inexact, except a
rational result of an exact argument (ADR-0005 item 2).

| Tool             | Family     | Exact run (RationalField) | Exact examples | Otherwise                                                  |
| ---------------- | ---------- | ------------------------- | -------------- | ---------------------------------------------------------- |
| point            | points     | can succeed               | 1/1            |                                                            |
| param            | points     | can succeed               | 1/1            |                                                            |
| midpoint         | points     | can succeed               | 1/1            |                                                            |
| divide           | points     | can succeed               | 1/1            |                                                            |
| foot             | points     | can succeed               | 2/2            |                                                            |
| intersect        | points     | can succeed               | 1/1            |                                                            |
| circumcenter     | points     | can succeed               | 1/1            |                                                            |
| centroid         | points     | can succeed               | 1/1            |                                                            |
| orthocenter      | points     | can succeed               | 1/1            |                                                            |
| line             | lines      | can succeed               | 1/1            |                                                            |
| segment          | lines      | can succeed               | 1/1            |                                                            |
| ray              | lines      | can succeed               | 1/1            |                                                            |
| parallel         | lines      | can succeed               | 1/1            |                                                            |
| perp             | lines      | can succeed               | 1/1            |                                                            |
| perp_bisector    | lines      | can succeed               | 1/1            |                                                            |
| dist             | measures   | can succeed               | 2/2            |                                                            |
| ratio            | measures   | can succeed               | 1/1            |                                                            |
| angle            | measures   | can succeed               | 1/2            | inexact: atan2(12, 9) is not a rational number of degrees  |
| dangle           | measures   | can succeed               | 1/2            | inexact: atan2(-12, 9) is not a rational number of degrees |
| area             | measures   | can succeed               | 2/2            |                                                            |
| polygon          | display    | can succeed               | 1/1            |                                                            |
| add              | arithmetic | can succeed               | 1/1            |                                                            |
| sub              | arithmetic | can succeed               | 1/1            |                                                            |
| mul              | arithmetic | can succeed               | 1/1            |                                                            |
| div              | arithmetic | can succeed               | 1/1            |                                                            |
| neg              | arithmetic | can succeed               | 1/1            |                                                            |
| circle           | circles    | can succeed               | 3/3            |                                                            |
| circumcircle     | circles    | can succeed               | 1/1            |                                                            |
| cline            | circles    | can succeed               | 2/2            |                                                            |
| diameter_circle  | circles    | can succeed               | 1/1            |                                                            |
| ninepoint_circle | circles    | can succeed               | 1/1            |                                                            |
| center           | points     | can succeed               | 1/1            |                                                            |
| on               | points     | can succeed               | 3/4            | inexact: cos(30°) is not rational                          |
| other            | points     | can succeed               | 2/2            |                                                            |
| tangent          | lines      | can succeed               | 1/1            |                                                            |
| polar            | lines      | can succeed               | 1/1            |                                                            |
| radical_axis     | lines      | can succeed               | 1/1            |                                                            |
| incenter         | points     | can succeed               | 1/2            | inexact: √(18) is not rational                             |
| excenter         | points     | can succeed               | 1/2            | inexact: √(18) is not rational                             |
| incircle         | circles    | can succeed               | 1/2            | inexact: √(18) is not rational                             |
| excircle         | circles    | can succeed               | 1/2            | inexact: √(18) is not rational                             |
| bisector         | lines      | can succeed               | 1/2            | inexact: √(18) is not rational                             |
| ext_bisector     | lines      | can succeed               | 1/2            | inexact: √(18) is not rational                             |
| sqrt             | arithmetic | can succeed               | 1/2            | inexact: √(2) is not rational                              |
| sin              | arithmetic | can succeed               | 1/2            | inexact: sin(45°) is not rational                          |
| cos              | arithmetic | can succeed               | 1/2            | inexact: cos(45°) is not rational                          |
| tan              | arithmetic | can succeed               | 1/2            | inexact: cos(30°) is not rational                          |

## Not done

Nothing in Run 3a's scope now (the first acceptance said so while sqrt/sin/cos/tan were
missing; see "Completion"). Not started (later runs): branch selectors and branchable tools
(intersect with circles, tangent_from, tangent_point), transformations, claims, language,
scene, editor, export. `on(obj)` without a parameter is left to the language run, which
desugars it to an explicit parameter (ADR-0004 item 9).

## Known bugs

None known.

## Uncertain

- SPEC §7 says "P must lie on both objects within BAND". ADR-0004 item 1 reads it as a
  banded decision: on within EPS·scale, ambiguous (Undefined) inside the band, not on
  beyond. A gap between EPS and BAND is therefore Undefined("ambiguous"), never "on".
- `on(c, θ)` is accepted on every circle (not only circle(O, r)); `on(c, u, v)` needs an
  anchor. The angle is measured from the +x axis (SPEC fixes no reference direction).
- `circle(O, r)` with r < 0 is Undefined over ordered fields; mod p the sign is not checked
  (as `param`).
- Explicit radii count as a diameter 2·|r| combined with the free points by max; SPEC says
  only "bounding box of free points and explicit radii".
- The bisector of a straight angle is chiral and its external bisector achiral: the flags
  follow SPEC §4's rule "every 90° turn toggles the flag" applied to the actual directions.
- Float theorem tests skip and count ill-conditioned figures (at most 2 of 200 per
  theorem, all nearly flat triangles), mirroring SPEC §3.1's ILL-CONDITIONED class
  (ADR-0004 item 20); some float checks compare magnitudes relative to their size
  (far-away centres of flat triangles). Exact runs skip only degenerate draws.
- Mathematical facts used (I am confident of each): the nine-point circle passes through
  the midpoints of the sides, the feet of the altitudes and the midpoints of AH, BH, CH and
  is centred at the midpoint of OH; the reflections of H in a side and in the midpoint of
  a side lie on the circumcircle (the latter is the antipode of the opposite vertex); the
  Simson line; Miquel's theorem; the radical axes of three circles (centres not collinear)
  concur; the power of a point; polar reciprocity (La Hire); the incenter–excenter lemma;
  Feuerbach's theorem; Euler's OI² = R² − 2Rr; the angle bisector theorem; Thales; a
  triangle inscribed in a circle at points w² (|w| = 1, w rational) has rational chords
  2·|sin(φ₁ − φ₂)|·R.
- Completion (ADR-0005, revised on review): for arguments WITHOUT an exact value, sqrt is
  √max(x, 0) on (−BAND, ∞) and Undefined from −BAND down; the only discontinuity is that
  domain edge. A discriminant that is 0 up to a positive rounding residue r therefore
  gives √r (≤ √BAND ≈ 3.2·10⁻⁴), not exactly 0: branch selection (a later run) must decide
  tangency on the discriminant, not on its root. Inside the band the side of 0 is read
  from `F.toNumber`, which is x itself in FloatField (the exact fields reach that branch
  only for an exact 0).
- Completion: an argument WITH an exact value (a literal, `param`, exact arithmetic) is
  decided exactly, also in FloatField, so `sqrt(1/100000000)` is 1/10000 there, not 0. For
  tan the float run also refuses a θ whose float cosine is in the band even when the exact θ
  is not 90° (mod 180°), as `div` does with a divisor that is zero only in FloatField. A
  rational result of an exact argument is a value mod p too (`sin(30)` is 2⁻¹ mod p); the
  mod-p rung never uses closures with sqrt or trigonometry anyway (SPEC §10.5, L17).
- Completion: FloatField arguments beyond 2^200 are Inexact before any tool runs (ADR-0003
  item 19), so `sqrt(-1e200)` is Inexact in FloatField but Undefined over Q.
- Mathematical facts used in the completion (I am confident of each): Niven's theorem (for
  a rational number of degrees, sin and cos are rational only at the values 0, ±1/2, ±1,
  and tan only at 0, ±1, i.e. at the multiples of 45°); tan θ = sin 2θ / (1 + cos 2θ);
  Heron's formula; the laws of sines (a = 2R·sin A) and cosines; in a triangle without a
  right angle, tan A + tan B + tan C = tan A·tan B·tan C.

## Changed frozen tests

No line of a file frozen at `run-2` was modified or removed (`add-only: frozen tests
compared with run-2, 0 violation(s)`). Lines were ADDED to these frozen files (allowed by
the guard; recorded in ADR-0004 item 19):

- `packages/kernel/test/registry.test.ts`: the 17 new tool names appended to the expected
  registry list.
- `packages/kernel/test/exports.test.ts`: the `./glider` subpath and its import.
- `packages/kernel/test/degenerate.test.ts`: two imports and `...CIRCLE_CASES,
...GLIDER_CASES` in the table.
- `packages/kernel/test/tools.property.test.ts`: two imports and `...CIRCLE_PROPERTIES,
...CIRCLE_PROPERTIES_2` in the list.
- `packages/kernel/test/laws/l3-oracle.test.ts`: one import, a `planned` field and its use
  at the top of `arg()`, a circle argument for the `round` capability, and the call to
  `planArgs` in `sampleTool`. Without the plans L3 could not compare tangent, other or the
  incircle family (random inputs never lie on a circle; random triangles never have
  rational sides). Existing tools' samples are unchanged (the plans draw nothing for them).

Completion: again no line of a file frozen at `run-2` was modified or removed (`add-only:
frozen tests compared with run-2, 0 violation(s)`), and no line of any other existing test
file either (`git diff --numstat` shows additions only). Lines ADDED:

- `packages/kernel/test/registry.test.ts` (frozen): `'sqrt'`, `'sin'`, `'cos'`, `'tan'`
  appended to the expected registry list.
- `packages/kernel/test/degenerate.test.ts` (frozen): one import and `...FUNCTION_CASES`.
- `packages/kernel/test/tools.property.test.ts` (frozen): one import and
  `...FUNCTION_PROPERTIES`.
- `scripts/exactness/table.test.ts` (Run 3a): one test for the four tools' rows.
- The revision changed only files added by this PR (`helpers/degenerate-functions.ts`,
  `laws/l1-functions.test.ts`, `functions.test.ts`) and added `sqrt-continuity.test.ts`.
- Helpers (not frozen; additions only): `helpers/l3-plans.ts` (an import and the line
  that hands the four tools to `helpers/l3-plans-functions.ts`), `helpers/fuzz.ts`
  (`parallelPair`, `outsidePair` and the two lines calling them; Done, item 13).

## Acceptance command output

### Completion: clean clone of 382985f (`pnpm install --frozen-lockfile && pnpm verify`)

```
All matched files use Prettier code style!
✔ no dependency violations found (133 modules, 642 dependencies cruised)
ok   tolerance: 208 files scanned, 0 violation(s)
ok   file-length: 208 files scanned, 0 violation(s)
ok   test-count: 718 tests, floor 715, 0 violation(s)
ok   disabled-tests: 208 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-2, 0 violation(s)
ok   forbidden-words: 208 files scanned, 0 violation(s)
L1 functions FloatField: 2000 documents, 86399 objects, 23142 sqrt/sin/cos/tan calls, 4194 Undefined, 746 Inexact, 0 throws, 0 non-finite; reached: negative 769, 90° 661, in-band negatives → 0 335, in-band positives → √x 286, near 90° defined 314
L2 FloatField: 1200 incremental evaluations equal to full ones
L1 functions RationalField: 2000 documents, 86399 objects, 23142 sqrt/sin/cos/tan calls, 2356 Undefined, 27460 Inexact, 0 throws, 0 non-finite; reached: negative 675, 90° 217, in-band negatives → 0 0, in-band positives → √x 0, near 90° defined 0
L2 RationalField: 1200 incremental evaluations equal to full ones
L2 ModPField: 1200 incremental evaluations equal to full ones
L1 functions ModPField: 2000 documents, 86399 objects, 23142 sqrt/sin/cos/tan calls, 1520 Undefined, 35126 Inexact, 0 throws, 0 non-finite; reached: negative 489, 90° 132, in-band negatives → 0 0, in-band positives → √x 0, near 90° defined 0
theorem (float) Heron: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (heronian) Heron: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) Pythagoras through the foot of an altitude: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the law of sines: 199 hold, 0 degenerate, 1 ill-conditioned
invariants: 3161 edits applied, 1639 refused, all valid
theorem (float) the law of cosines: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) tan A + tan B + tan C = tan A·tan B·tan C (no right angle): 200 hold, 0 degenerate, 0 ill-conditioned
L3 sqrt: 756 defined + 991 Undefined agree, 653 not exact, 0 excluded (band); mod p 208
L3 sin: 633 defined + 0 Undefined agree, 1767 not exact, 0 excluded (band); mod p 138
L3 cos: 634 defined + 0 Undefined agree, 1766 not exact, 0 excluded (band); mod p 136
L3 tan: 636 defined + 222 Undefined agree, 1542 not exact, 0 excluded (band); mod p 118
L1 FloatField: 2000 documents, 57692 objects, 26570 Undefined, 491 Inexact, 0 throws, 0 non-finite; reached: parallel lines 301, coincident lines 342, coincident points 5834, collinear points 125, ambiguous 77, division by zero 113, outside the 366
L1 circles FloatField: 2000 documents, 65393 objects, 32850 Undefined, 1576 Inexact, 0 throws, 0 non-finite; reached: coincident points 3718, collinear points 17, parallel lines 456, concentric circles 381, needs P on 284, ambiguous 100, no anchor 21, (0 : 0) 181, radius 670, polar is the line at infinity 221, no other intersection 27, is undefined 21743
L1 RationalField: 2000 documents, 57692 objects, 21025 Undefined, 10829 Inexact, 0 throws, 0 non-finite; reached: parallel lines 364, coincident lines 271, coincident points 4141, collinear points 110, ambiguous 0, division by zero 43, outside the 417
L1 ModPField: 2000 documents, 57692 objects, 18775 Undefined, 14523 Inexact, 0 throws, 0 non-finite; reached: parallel lines 354, coincident lines 264, coincident points 4008, collinear points 100, ambiguous 0, division by zero 24, outside the 0
L1 circles RationalField: 2000 documents, 65393 objects, 29245 Undefined, 5365 Inexact, 0 throws, 0 non-finite; reached: coincident points 2625, collinear points 58, parallel lines 628, concentric circles 546, needs P on 437, ambiguous 0, no anchor 69, (0 : 0) 5, radius 194, polar is the line at infinity 305, no other intersection 33, is undefined 19231
L1 circles ModPField: 2000 documents, 65393 objects, 28528 Undefined, 6374 Inexact, 0 throws, 0 non-finite; reached: coincident points 2608, collinear points 57, parallel lines 615, concentric circles 571, needs P on 463, ambiguous 0, no anchor 133, (0 : 0) 5, radius 23, polar is the line at infinity 315, no other intersection 0, is undefined 18865
 Test Files  63 passed (63)
      Tests  718 passed (718)
 kernel/src        |   99.63 |    98.33 |     100 |   99.68 |
 kernel/src/tools  |   99.27 |    98.46 |     100 |   99.56 |
  functions.ts     |   98.41 |    96.29 |     100 |      98 | 80
Statements   : 99.6% ( 1750/1757 )
Branches     : 98.68% ( 1354/1372 )
Lines        : 99.72% ( 1436/1440 )
verify exit=0
```

L3 for the new tools compares exact literals and measured arguments (plans above); "not
exact" counts the samples whose exact run is Inexact (√ of a non-square, trig off the
special angles). The 0 band exclusions mean no planned measured argument fell inside the
band; the band rules themselves are checked call by call by L1 functions.

### Completion: mutation testing of kernel geometry (`pnpm mutation:kernel`, local, full run on f873e55)

```
File            |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files       |  99.47 |   99.68 |      935 |         2 |          3 |        2 |     1327 |
 tools          |  99.46 |   99.68 |      928 |         1 |          3 |        2 |     1293 |
  args.ts       | 100.00 |  100.00 |       22 |         0 |          0 |        0 |       50 |
  arithmetic.ts | 100.00 |  100.00 |       43 |         0 |          0 |        0 |       62 |
  circles.ts    |  99.17 |   99.17 |      120 |         0 |          1 |        0 |      161 |
  display.ts    | 100.00 |  100.00 |       32 |         0 |          0 |        0 |       25 |
  functions.ts  |  98.11 |  100.00 |       52 |         0 |          0 |        1 |       79 |
  incircle.ts   | 100.00 |  100.00 |       86 |         0 |          0 |        0 |      129 |
  index.ts      | 100.00 |  100.00 |        1 |         0 |          0 |        0 |        0 |
  intersect.ts  | 100.00 |  100.00 |       54 |         1 |          0 |        0 |       57 |
  lines.ts      | 100.00 |  100.00 |       78 |         0 |          0 |        0 |      109 |
  measures.ts   |  99.01 |  100.00 |      100 |         0 |          0 |        1 |      160 |
  on.ts         | 100.00 |  100.00 |       47 |         0 |          0 |        0 |       65 |
  other.ts      | 100.00 |  100.00 |       49 |         0 |          0 |        0 |       74 |
  points.ts     |  98.37 |   98.37 |      121 |         0 |          2 |        0 |      159 |
  tangents.ts   | 100.00 |  100.00 |       70 |         0 |          0 |        0 |       81 |
  triangle.ts   | 100.00 |  100.00 |       53 |         0 |          0 |        0 |       82 |
 geom.ts        | 100.00 |  100.00 |        7 |         1 |          0 |        0 |       34 |
```

99.47% (was 99.21%). functions.ts: 52 killed, 0 survived; its one NoCoverage mutant is the
message of the unreachable `assertNever` in sqrt's exhaustive switch (measures.ts has the
same one). The 3 survivors are Run 3a's and Run 2's documented equivalent mutants
(circles.ts `centreRadius` `s === 'none'`, points.ts `param`'s range mod p, the flag of
`foot`'s internal line). The first attempt's dry run failed (L1 at the reduced law scale
no longer reached "parallel lines"), which led to Done, item 13.

### Completion, revision: mutation testing of functions.ts (`stryker run stryker.kernel.json --mutate packages/kernel/src/tools/functions.ts`, local)

```
File          |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files     |  98.21 |  100.00 |       55 |         0 |          0 |        1 |       80 |
 functions.ts |  98.21 |  100.00 |       55 |         0 |          0 |        1 |       80 |
```

The first focused run had 1 survivor: removing sqrt's `case 'none'` let mod p fall
through to the in-band branch, which a positive representative could not tell apart; a
case with a negative symmetric representative (functions.test.ts) kills it. The
NoCoverage mutant is the unreachable `assertNever` message.

### First acceptance: clean clone (commit 629034c; the STATUS commit adds only docs)

```
$ git clone … && pnpm install --frozen-lockfile        # Done in 1.6s using pnpm v10.28.0
$ pnpm verify
All matched files use Prettier code style!
✔ no dependency violations found (124 modules, 576 dependencies cruised)
ok   tolerance: 198 files scanned, 0 violation(s)
ok   file-length: 198 files scanned, 0 violation(s)
ok   test-count: 681 tests, floor 681, 0 violation(s)
ok   disabled-tests: 198 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-2, 0 violation(s)
ok   forbidden-words: 198 files scanned, 0 violation(s)
L3 point: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 param: 402 defined + 1998 Undefined agree, 0 not exact, 0 excluded (band); mod p 402
L3 midpoint: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (float) other() consistency: 198 hold, 0 degenerate, 2 ill-conditioned
L3 divide: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (rational) other() consistency: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) tangency: 198 hold, 0 degenerate, 2 ill-conditioned
theorem (rational) tangency: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the radical axis of two intersecting circles passes through both common points: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) the radical axis of two intersecting circles passes through both common points: 200 hold, 0 degenerate, 0 ill-conditioned
L3 foot: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (float) incenter–excenter lemma: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (heronian) incenter–excenter lemma: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) Feuerbach: 198 hold, 0 degenerate, 2 ill-conditioned
theorem (heronian) Feuerbach: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) Euler: 198 hold, 0 degenerate, 2 ill-conditioned
theorem (heronian) Euler: 200 hold, 0 degenerate, 0 ill-conditioned
L3 intersect: 1577 defined + 792 Undefined agree, 0 not exact, 31 excluded (band); mod p 968
theorem (float) the incircle and the excircle opposite A touch the three side lines, at their anchors on BC: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (heronian) the incircle and the excircle opposite A touch the three side lines, at their anchors on BC: 200 hold, 0 degenerate, 0 ill-conditioned
L3 circumcenter: 2155 defined + 221 Undefined agree, 0 not exact, 24 excluded (band); mod p 2155
theorem (float) the excenter opposite A lies on the internal bisector at A and the external bisectors at B and C: 199 hold, 0 degenerate, 1 ill-conditioned
theorem (heronian) the excenter opposite A lies on the internal bisector at A and the external bisectors at B and C: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the angle bisector theorem: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (heronian) the angle bisector theorem: 200 hold, 0 degenerate, 0 ill-conditioned
L3 centroid: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 orthocenter: 2140 defined + 225 Undefined agree, 0 not exact, 35 excluded (band); mod p 2140
L3 line: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 segment: 2397 defined + 3 Undefined agree, 0 not exact, 0 excluded (band); mod p 2397
L3 ray: 2398 defined + 2 Undefined agree, 0 not exact, 0 excluded (band); mod p 2398
L3 parallel: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L2 FloatField: 1200 incremental evaluations equal to full ones
L3 perp: 2399 defined + 1 Undefined agree, 0 not exact, 0 excluded (band); mod p 2399
L3 perp_bisector: 2399 defined + 1 Undefined agree, 0 not exact, 0 excluded (band); mod p 2399
L3 dist: 922 defined + 1 Undefined agree, 1477 not exact, 0 excluded (band); mod p 0
L3 ratio: 665 defined + 3 Undefined agree, 1732 not exact, 0 excluded (band); mod p 0
L2 RationalField: 1200 incremental evaluations equal to full ones
L3 angle: 403 defined + 7 Undefined agree, 1953 not exact, 37 excluded (band); mod p 0
L2 ModPField: 1200 incremental evaluations equal to full ones
L3 dangle: 397 defined + 3 Undefined agree, 1963 not exact, 37 excluded (band); mod p 0
L3 area: 2387 defined + 4 Undefined agree, 0 not exact, 9 excluded (band); mod p 0
theorem (float) the nine-point circle passes through the midpoints, the feet of the altitudes and the midpoints of AH, BH, CH: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) the nine-point circle passes through the midpoints, the feet of the altitudes and the midpoints of AH, BH, CH: 200 hold, 0 degenerate, 0 ill-conditioned
L3 polygon: 2387 defined + 13 Undefined agree, 0 not exact, 0 excluded (band); mod p 2387
L3 add: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (float) the reflections of H in BC and in the midpoint of BC lie on the circumcircle (the latter opposite A): 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) the reflections of H in BC and in the midpoint of BC lie on the circumcircle (the latter opposite A): 200 hold, 0 degenerate, 0 ill-conditioned
L3 sub: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (float) Simson: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) Simson: 200 hold, 0 degenerate, 0 ill-conditioned
L3 mul: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (float) Miquel: 200 hold, 0 degenerate, 0 ill-conditioned
L3 div: 2335 defined + 65 Undefined agree, 0 not exact, 0 excluded (band); mod p 2335
theorem (rational) Miquel: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the three radical axes of three circles are concurrent: 200 hold, 0 degenerate, 0 ill-conditioned
L3 neg: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
theorem (rational) the three radical axes of three circles are concurrent: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (float) the power of a point: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) the power of a point: 200 hold, 0 degenerate, 0 ill-conditioned
L3 circle: 1909 defined + 480 Undefined agree, 0 not exact, 11 excluded (band); mod p 1909
theorem (float) polar reciprocity: 200 hold, 0 degenerate, 0 ill-conditioned
theorem (rational) polar reciprocity: 200 hold, 0 degenerate, 0 ill-conditioned
L3 circumcircle: 2164 defined + 211 Undefined agree, 0 not exact, 25 excluded (band); mod p 2164
L3 cline: 2360 defined + 12 Undefined agree, 0 not exact, 28 excluded (band); mod p 2388
invariants: 3171 edits applied, 1629 refused, all valid
L3 diameter_circle: 2397 defined + 3 Undefined agree, 0 not exact, 0 excluded (band); mod p 2397
L3 ninepoint_circle: 2130 defined + 248 Undefined agree, 0 not exact, 22 excluded (band); mod p 2130
L3 center: 2063 defined + 317 Undefined agree, 0 not exact, 20 excluded (band); mod p 2063
L3 on: 1434 defined + 255 Undefined agree, 694 not exact, 17 excluded (band); mod p 1149
L3 other: 2100 defined + 300 Undefined agree, 0 not exact, 0 excluded (band); mod p 1673
L3 tangent: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L1 FloatField: 2000 documents, 52801 objects, 24142 Undefined, 340 Inexact, 0 throws, 0 non-finite; reached: parallel lines 10, coincident lines 154, coincident points 6243, collinear points 161, ambiguous 64, division by zero 117, outside the 8
L3 polar: 2104 defined + 287 Undefined agree, 0 not exact, 9 excluded (band); mod p 2104
L1 circles FloatField: 2000 documents, 65371 objects, 33394 Undefined, 1560 Inexact, 0 throws, 0 non-finite; reached: coincident points 3744, collinear points 22, parallel lines 436, concentric circles 406, needs P on 319, ambiguous 117, no anchor 30, (0 : 0) 201, radius 728, polar is the line at infinity 238, no other intersection 25, is undefined 22236
L3 radical_axis: 1865 defined + 510 Undefined agree, 0 not exact, 25 excluded (band); mod p 1865
L3 incenter: 1048 defined + 242 Undefined agree, 1098 not exact, 12 excluded (band); mod p 0
L3 excenter: 1065 defined + 243 Undefined agree, 1082 not exact, 10 excluded (band); mod p 0
L3 incircle: 1053 defined + 253 Undefined agree, 1079 not exact, 15 excluded (band); mod p 0
L3 excircle: 1066 defined + 257 Undefined agree, 1067 not exact, 10 excluded (band); mod p 0
L3 bisector: 1276 defined + 81 Undefined agree, 1035 not exact, 8 excluded (band); mod p 0
L3 ext_bisector: 1308 defined + 70 Undefined agree, 1011 not exact, 11 excluded (band); mod p 0
L1 RationalField: 2000 documents, 52801 objects, 18768 Undefined, 7712 Inexact, 0 throws, 0 non-finite; reached: parallel lines 9, coincident lines 128, coincident points 4442, collinear points 127, ambiguous 0, division by zero 63, outside the 8
L1 ModPField: 2000 documents, 52801 objects, 17542 Undefined, 9755 Inexact, 0 throws, 0 non-finite; reached: parallel lines 9, coincident lines 125, coincident points 4428, collinear points 127, ambiguous 0, division by zero 28, outside the 0
L1 circles RationalField: 2000 documents, 65371 objects, 29671 Undefined, 4655 Inexact, 0 throws, 0 non-finite; reached: coincident points 2695, collinear points 65, parallel lines 605, concentric circles 571, needs P on 490, ambiguous 0, no anchor 68, (0 : 0) 9, radius 199, polar is the line at infinity 338, no other intersection 32, is undefined 19658
L1 circles ModPField: 2000 documents, 65371 objects, 28824 Undefined, 5769 Inexact, 0 throws, 0 non-finite; reached: coincident points 2673, collinear points 62, parallel lines 593, concentric circles 587, needs P on 522, ambiguous 0, no anchor 133, (0 : 0) 9, radius 35, polar is the line at infinity 351, no other intersection 0, is undefined 19222
 Test Files  59 passed (59)
      Tests  681 passed (681)
 kernel/src        |   99.63 |    98.33 |     100 |   99.68 |
 kernel/src/tools  |   99.38 |    98.71 |     100 |   99.75 |
Statements   : 99.64% ( 1688/1694 )
Branches     : 98.78% ( 1302/1318 )
Lines        : 99.78% ( 1387/1390 )
verify exit=0
$ pnpm build
✓ built in 1.08s
build exit=0
```

"defined" = both fields defined and equal within 1e-9 relative; "Undefined agree" = both
Undefined with the same reason; "not exact" = the exact run is Inexact; "excluded (band)" =
a float decision saw a non-zero quantity within BAND of zero; "mod p" = mod-p results equal
to the reduction of the exact ones. "theorem … hold / degenerate / ill-conditioned" counts
the figures of each theorem test.

### First acceptance: mutation testing of kernel geometry (`pnpm mutation:kernel`, local)

```
File            |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files       |  99.21 |   99.32 |      882 |         0 |          6 |        1 |     1248 |
 tools          |  99.32 |   99.43 |      875 |         0 |          5 |        1 |     1214 |
  args.ts       |  95.45 |   95.45 |       21 |         0 |          1 |        0 |       50 |
  arithmetic.ts | 100.00 |  100.00 |       43 |         0 |          0 |        0 |       62 |
  circles.ts    |  99.17 |   99.17 |      120 |         0 |          1 |        0 |      161 |
  display.ts    | 100.00 |  100.00 |       32 |         0 |          0 |        0 |       25 |
  incircle.ts   | 100.00 |  100.00 |       86 |         0 |          0 |        0 |      129 |
  index.ts      | 100.00 |  100.00 |        1 |         0 |          0 |        0 |        0 |
  intersect.ts  |  98.18 |   98.18 |       54 |         0 |          1 |        0 |       57 |
  lines.ts      | 100.00 |  100.00 |       78 |         0 |          0 |        0 |      109 |
  measures.ts   |  99.01 |  100.00 |      100 |         0 |          0 |        1 |      160 |
  on.ts         | 100.00 |  100.00 |       47 |         0 |          0 |        0 |       65 |
  other.ts      | 100.00 |  100.00 |       49 |         0 |          0 |        0 |       74 |
  points.ts     |  98.37 |   98.37 |      121 |         0 |          2 |        0 |      159 |
  tangents.ts   | 100.00 |  100.00 |       70 |         0 |          0 |        0 |       81 |
  triangle.ts   | 100.00 |  100.00 |       53 |         0 |          0 |        0 |       82 |
```

(local: a full run, then an incremental run on 629034c.) The first full run scored
98.88%; its new survivors were arity checks of the new tools (reachable only by calling
compute with an extra argument), circle(O, r)'s zero radius without an exact value (mod
p), the excenter's flat-triangle guard and the bisector band in one component; the tests
for them are in 629034c (99.21%). The 6 remaining survivors are equivalent: Run 2's five
(geom.ts `abs`'s `case -1`, `pointsOf`'s length check, the segment/ray label of
`rangeName`, `param`'s range mod p, the flag of `foot`'s internal line) and one in
circles.ts (`s === 'none'` → true in `centreRadius`: a zero radius has sign 0 in every
ordered field, so only mod p reaches that test). The NoCoverage mutant is Run 2's (an
error-message string in measures.ts). A first attempt was discarded: I had stashed
untracked files while it ran, so its type checker saw a missing module.
Mutation scores are reported, gated from v1.1 (SPEC §17 L15).

### CI on GitHub

| Workflow | Run                                                         | Result                                                                                                                                                         |
| -------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ci       | https://github.com/youseng/geomira/actions/runs/39270898956 | completion: success on f873e55 (push): verify, build, Playwright                                                                                               |
| ci       | https://github.com/youseng/geomira/actions/runs/39278468170 | revision: success on 382985f (pull_request, PR #5): verify, build, Playwright                                                                                  |
| deploy   | https://github.com/youseng/geomira/actions/runs/39278464233 | revision: success on 382985f (build job)                                                                                                                       |
| ci       | https://github.com/youseng/geomira/actions/runs/39278464186 | revision: cancelled on 382985f (push; superseded by the push of c5ddc46)                                                                                       |
| ci       | https://github.com/youseng/geomira/actions/runs/39278939447 | revision: success on c5ddc46 (push, the STATUS commit)                                                                                                         |
| deploy   | https://github.com/youseng/geomira/actions/runs/39278939611 | revision: success on c5ddc46 (build job)                                                                                                                       |
| ci       | https://github.com/youseng/geomira/actions/runs/39276556007 | completion: success on b7b3c01 (push)                                                                                                                          |
| ci       | https://github.com/youseng/geomira/actions/runs/39276607688 | completion: success on b7b3c01 (pull_request, PR #5)                                                                                                           |
| deploy   | https://github.com/youseng/geomira/actions/runs/39276555958 | completion: success on b7b3c01 (build job)                                                                                                                     |
| deploy   | https://github.com/youseng/geomira/actions/runs/39270898955 | completion: success on f873e55 (build job; deploy job skipped off the default branch)                                                                          |
| ci       | https://github.com/youseng/geomira/actions/runs/39258413806 | success on 43aa3f9 (push): verify, build, Playwright                                                                                                           |
| ci       | https://github.com/youseng/geomira/actions/runs/39258448213 | success on 43aa3f9 (pull_request, PR #4)                                                                                                                       |
| deploy   | https://github.com/youseng/geomira/actions/runs/39258413747 | success on 43aa3f9 (build job; deploy job skipped off the default branch)                                                                                      |
| nightly  | https://github.com/youseng/geomira/actions/runs/39258455195 | success on 43aa3f9 (dispatched): test; mutation-num; mutation-kernel "kernel mutation score: 99.21% (882 detected, 7 undetected; target 75%, gated from v1.1)" |
| ci       | https://github.com/youseng/geomira/actions/runs/39251375178 | success on 39393da (push, the code commits before the test-gap commit)                                                                                         |

## Requests

- None. No dependency was added.
- The `run-3a` tag is for the maintainer to place on the commit that records acceptance
  (the add-only guard then freezes this run's test files). With the completion, that is
  the merge of its PR, not f57d247.
- Resolved: the maintainer chose the continuous sqrt (ADR-0005, "Revision").

## Notes for later runs

- Points on circles without selectors: `on(c, u, v)` (exact) and `other(a, b, P)` (exact).
  Branch selection adds intersect for curves; incidence.ts already implements the "P on
  both objects" decision the `other(P)` selector needs.
- The editor uses `dragParameter` / `gliderParameter` from `@geomira/kernel/glider`.
- A new incidence-based tool needs an L3 plan (helpers/l3-plans.ts) with float-exact
  incidences, or L3 excludes all its samples.

---

## Run 2: ACCEPTED (2026-10-19)

Kernel core (SPEC §4, §5, §6.1, §9; the line-based tools). Base check first: Run 1 was
ACCEPTED, `pnpm install && pnpm verify` was green locally on dc215a6 (= `run-1`, `main`),
and ci, deploy and nightly were green in CI on that commit
(https://github.com/youseng/geomira/actions/runs/39233995711), so there was no red base
to repair.

Every criterion holds: verify green locally, in a clean clone and in CI (ci run
https://github.com/youseng/geomira/actions/runs/39241926737 on 1cf0ead); L1–L3 counts
below; kernel coverage 99.9% lines (gate 90%); mutation testing of kernel geometry wired
into nightly.yml, 98.82% in CI (target 75%; reported, gated from v1.1). All workflows in
the table under "CI on GitHub".

## Done (each item → the test file that proves it)

1. **value.ts** (SPEC §4): `Value<T>` generic over the field: Point, Line (`p`, `d`, `lo`,
   `hi`, `chiral`; unbounded ends are `null`, ADR-0003), Circle (arc, anchor), Num (with
   `exact`), Polygon, Transform (similarity), Undefined, Inexact; capabilities point,
   curve, linear, round, number, transform, polygon; reserved kinds IdealPoint, Conic,
   Locus documented only. → `packages/kernel/test/value.test.ts`; unknown kinds are
   rejected by every tool, also through `evaluate` (E2) → `registry.test.ts`.
2. **document.ts, invariants.ts, edit.ts, layers.ts** (SPEC §5): the document type,
   `checkInvariants`/`assertInvariants` for I1–I8, immutable helpers `addObject`,
   `removeCascade` (+ `dependents`: objects, claims, assumptions, cleared rules),
   `renameObject` (images follow), `redefineObject` (cycle check, stable topological
   reorder), `setStyle` (`[noimage]` removes images), `setObjectLayers`, `addLayer`,
   `updateLayer`, `removeLayer`. → `invariants.test.ts` (each invariant violated on a
   crafted document), `edit.test.ts`, `layers.test.ts`, `names.test.ts`, `expr.test.ts`;
   property: `document.property.test.ts` (400 random sequences of 12 helper calls, valid
   and invalid, from fuzzed documents and from a document with a derived layer: 3,158 edits
   applied, 1,642 refused, invariants hold after every edit, inputs never mutated).
3. **registry.ts** (SPEC §6.1): `createRegistry(extra)` returns a frozen value (no
   singleton); overloads resolved by capability; a rejected call reads
   "foot does not accept (point, number); signatures: foot(point, linear) ·
   foot(point, point, point)". → `registry.test.ts`.
4. **evaluate.ts, context.ts** (SPEC §9, §3.1): `evaluate(doc, registry, F, ctx)` over
   Float, Rational and ModP, total; `evaluateFrom` re-evaluates changed objects and their
   dependents only (falls back to a full evaluate for another field, registry or scale);
   `evalContextFor(doc)`: scale = diameter of the free points (≥ 1). →
   `evaluate.test.ts`, `context.test.ts`, laws below.
5. **Tools**, each with one `compute<T>`, registry entry, degenerate cases, a property or
   theorem test, `export: 'numeric'` and generated docs: point, param, midpoint, divide,
   foot (both signatures), intersect (line-like × line-like), parallel, perp,
   perp_bisector, circumcenter, centroid, orthocenter, line, segment, ray, polygon, area,
   dist, dangle, angle, ratio, add, sub, mul, div, neg. → `degenerate.test.ts` (45 tests,
   one per declared case, the table must equal the registry's lists),
   `tools.property.test.ts` (35 tests, every tool covered, checked by a meta-test),
   `tools.direct.test.ts` (compute is total on any argument list), `docs.test.ts`.
   The chirality flag (line, segment, ray achiral; perp toggles; parallel keeps;
   perp_bisector chiral) is checked against actually mirrored figures, over Q and floats.
   → `chirality.test.ts`.
6. **Laws.** L1 → `laws/l1-total.test.ts`; L2 → `laws/l2-determinism.test.ts`; L3 (with
   the band exclusion and a mod-p differential check) → `laws/l3-oracle.test.ts`. Counts
   under "Acceptance command output".
7. **Theorems** on 200 random triangles each, over FloatField and over RationalField
   (exact): O, G, H collinear; OG : GH = 1 : 2; the altitudes concurrent (at the
   orthocenter); each median divided 2 : 1 by the centroid. O, G, H come from three
   independent formulas (H is not A + B + C − 2O). → `theorems.test.ts`. Sanity check:
   with the orthocenter's sign flipped, 6 of the 8 tests fail.
8. **Generated docs**: docs/tools.md from the registry (`pnpm docs:tools`); the "exact
   run" column is discovered by running each tool's examples over RationalField. →
   `docs.test.ts` (fails when the file is stale).
9. **Coverage gate** for packages/kernel (90% lines, 85% branches) in `pnpm verify`;
   **mutation testing** of kernel geometry (`geom.ts`, `tools/`): `stryker.kernel.json`,
   `vitest.kernel.config.ts`, `pnpm mutation:kernel`, nightly.yml job `mutation-kernel`
   (a matrix with `mutation-num`). The first run (CI, c26fb17) scored 90.93%; its
   survivors pointed at real gaps (exact Undefined reasons, arity checks reached only
   with line or polygon arguments, polygon vertex numbering, intersect with only the
   first line degenerate, param at v = min, dangle's mod-p reason), closed by tests in
   f520cce/14e4095: 98.82% in CI on 1cf0ead.
10. ADR-0003 (kernel representation choices); packages/kernel/README.md;
    docs/test-count.txt raised from 309 to 517.

## Not done

Nothing in Run 2's scope. Not started (later runs): circles, transforms, selectors and
branchable tools, claims, language, scene, editor, export. The `run-2` tag is for the
maintainer to place on the commit that records acceptance.

## Known bugs

None known. Fixed in this run, each with its regression test in the same commit:

- Found by L1 on its first run: a construction with coordinates near 1e200 (for example
  `divide(A, B, 1e200)` then `dist`) overflowed |d|² to ∞ and `FloatField.sqrt(∞)` threw,
  so `evaluate` was not total. FloatField arguments beyond 2^200 now give Inexact
  (ADR-0003 item 19). → `evaluate.test.ts` "regression (found by L1)".
- `div(1, (1e17 + 1) − 1e17 − 1)`: the exact value of the divisor is 0 while the float
  value is −1, so `Rational.div` would have thrown. `div` now also checks the exact
  value. → `degenerate.test.ts` (div).
- A value of an unknown kind reached `numbersOf`'s `assertNever` in the evaluator's range
  check. → `registry.test.ts` (E2).

## Uncertain

- "arithmetic" in the Run 2 tool list is read as `+ − × ÷` and unary minus (add, sub,
  mul, div, neg). SPEC §6.2 also lists sqrt/sin/cos/tan on numbers; they are not built
  here and belong to the run that lists them.
- SPEC §11.2 allows a trailing `*` only after a point name, but derived layers (§8.2)
  also image lines and circles (`l*`). The kernel accepts `source name + suffix` for any
  kind (I4); the language run has to decide how `l*` is lexed.
- L3's "inputs within BAND of a degeneracy" is implemented as: some zero test or sign
  decision of the float run saw a non-zero quantity with |x| < BAND·scale^k. Exact zeros
  are compared rather than excluded (stricter). At most 1.5% of a tool's samples are
  excluded.
- L3 compares numbers with a relative tolerance of 1e-9·max(1, |exact|, scale). All
  comparisons pass with this tolerance; SPEC does not fix one.
- Angle-type degeneracies (parallel lines, collinear vertices, the `dangle` decision) are
  decided on sin θ (ADR-0003 item 21) instead of the raw cross product against EPS·scale².
  This is my reading of SPEC §3.1's "dimensionless otherwise".
- Mod p, ordered decisions (segment and ray ranges, unsigned area, undirected and
  directed angles) are Inexact; `param`'s range is not checked mod p (ADR-0003 item 16).
  The claims run may refine this when it builds the mod-p rung.
- The FloatField argument bound 2^200 relies on every v1 formula being of degree ≤ 4 with
  divisors ≥ (EPS·scale)². Tools added later with higher-degree formulas must re-check it.
- Mathematical facts used (I am confident of each): the Euler line with OG : GH = 1 : 2;
  the altitudes meet at the orthocenter; the centroid divides each median 2 : 1; for a
  triangle, ∡BAC + ∡CBA + ∡ACB ≡ 0 (mod 180°) for directed angles.

## Changed frozen tests

None. Every test file frozen at `run-1` is unchanged (`add-only: frozen tests compared
with run-1, 0 violation(s)`); packages/kernel/test/index.test.ts still passes because the
kernel API lives in subpath modules (ADR-0002).

## Acceptance command output

### Clean clone (commit 14e4095; 1cf0ead adds only docs/STATUS.md)

```
$ git clone … && pnpm install --frozen-lockfile        # Done in 1.9s using pnpm v10.28.0
$ pnpm verify
> pnpm typecheck && pnpm lint && pnpm depcruise && pnpm rules && pnpm test:coverage
All matched files use Prettier code style!
✔ no dependency violations found (101 modules, 404 dependencies cruised)
ok   tolerance: 171 files scanned, 0 violation(s)
ok   file-length: 171 files scanned, 0 violation(s)
ok   test-count: 517 tests, floor 517, 0 violation(s)
ok   disabled-tests: 171 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-1, 0 violation(s)
ok   forbidden-words: 171 files scanned, 0 violation(s)
L1 FloatField: 2000 documents, 53437 objects, 20145 Undefined, 476 Inexact, 0 throws, 0 non-finite; reached: parallel lines 22, coincident lines 359, coincident points 4337, collinear points 60, ambiguous 40, division by zero 176, outside the 30
L1 RationalField: 2000 documents, 53437 objects, 16548 Undefined, 5456 Inexact, 0 throws, 0 non-finite; reached: parallel lines 29, coincident lines 409, coincident points 3116, collinear points 55, ambiguous 0, division by zero 69, outside the 40
L1 ModPField: 2000 documents, 53437 objects, 14680 Undefined, 8891 Inexact, 0 throws, 0 non-finite; reached: parallel lines 29, coincident lines 405, coincident points 3092, collinear points 55, ambiguous 0, division by zero 35, outside the 0
L2 FloatField: 1200 incremental evaluations equal to full ones
L2 RationalField: 1200 incremental evaluations equal to full ones
L2 ModPField: 1200 incremental evaluations equal to full ones
L3 point: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 param: 402 defined + 1998 Undefined agree, 0 not exact, 0 excluded (band); mod p 402
L3 midpoint: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 divide: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 foot: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 intersect: 1577 defined + 792 Undefined agree, 0 not exact, 31 excluded (band); mod p 968
L3 circumcenter: 2155 defined + 221 Undefined agree, 0 not exact, 24 excluded (band); mod p 2155
L3 centroid: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 orthocenter: 2140 defined + 225 Undefined agree, 0 not exact, 35 excluded (band); mod p 2140
L3 line: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 segment: 2397 defined + 3 Undefined agree, 0 not exact, 0 excluded (band); mod p 2397
L3 ray: 2398 defined + 2 Undefined agree, 0 not exact, 0 excluded (band); mod p 2398
L3 parallel: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 perp: 2399 defined + 1 Undefined agree, 0 not exact, 0 excluded (band); mod p 2399
L3 perp_bisector: 2399 defined + 1 Undefined agree, 0 not exact, 0 excluded (band); mod p 2399
L3 dist: 922 defined + 1 Undefined agree, 1477 not exact, 0 excluded (band); mod p 0
L3 ratio: 665 defined + 3 Undefined agree, 1732 not exact, 0 excluded (band); mod p 0
L3 angle: 403 defined + 7 Undefined agree, 1953 not exact, 37 excluded (band); mod p 0
L3 dangle: 397 defined + 3 Undefined agree, 1963 not exact, 37 excluded (band); mod p 0
L3 area: 2387 defined + 4 Undefined agree, 0 not exact, 9 excluded (band); mod p 0
L3 polygon: 2387 defined + 13 Undefined agree, 0 not exact, 0 excluded (band); mod p 2387
L3 add: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 sub: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 mul: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
L3 div: 2335 defined + 65 Undefined agree, 0 not exact, 0 excluded (band); mod p 2335
L3 neg: 2400 defined + 0 Undefined agree, 0 not exact, 0 excluded (band); mod p 2400
invariants: 3158 edits applied, 1642 refused, all valid
 Test Files  50 passed (50)
      Tests  517 passed (517)
 kernel/src        |     100 |    98.76 |     100 |     100 |
 kernel/src/tools  |   99.62 |    98.41 |     100 |   99.55 |
Statements   : 99.92% ( 1344/1345 )
Branches     : 98.98% ( 977/987 )
Lines        : 99.9% ( 1106/1107 )
verify exit=0
$ pnpm build
✓ built in 1.22s
build exit=0
```

"defined" = both fields defined and equal within 1e-9 relative; "Undefined agree" = both
Undefined with the same reason; "not exact" = the exact run is Inexact (no comparison);
"excluded (band)" = a float decision saw a non-zero quantity within BAND of zero; "mod
p" = mod-p results equal to the reduction of the exact ones. Every tool has ≥ 50 defined
comparisons (asserted).

### Mutation testing of kernel geometry (`pnpm mutation:kernel`)

```
                | % Mutation score |          |           |            |          |          |
File            |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
All files       |  98.62 |   99.01 |      497 |         3 |          5 |        2 |      720 |
 tools          |  98.80 |   99.20 |      490 |         3 |          4 |        2 |      686 |
 geom.ts        |  87.50 |   87.50 |        7 |         0 |          1 |        0 |       34 |
```

(local, 14e4095 tests; CI on 1cf0ead: "kernel mutation score: 98.82% (501 detected, 6
undetected; target 75%, gated from v1.1)".) The remaining survivors, analysed one by one,
are equivalent: in `abs`, dropping `case -1` falls through to √(x²) = |x|; `pts.length ===
n` → `true` in `pointsOf` still ends in badArgs through the destructuring; no v1 line
has `lo = null` with `hi` set (segment/ray label); mod p every `param` check is skipped
either way; the `chiral` flag of the line `foot` builds internally is never observed;
the `assertNever` message of an impossible sign. "errors" are mutants rejected by the
TypeScript checker.

### CI on GitHub

| Workflow | Run                                                         | Result                                                                          |
| -------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------- |
| ci       | https://github.com/youseng/geomira/actions/runs/39241926737 | success on 1cf0ead (push): verify, build, Playwright 2/2                        |
| ci       | https://github.com/youseng/geomira/actions/runs/39241931201 | success on 1cf0ead (pull_request, PR #3)                                        |
| deploy   | https://github.com/youseng/geomira/actions/runs/39241926639 | success on 1cf0ead (build job; deploy job skipped off the default branch)       |
| nightly  | https://github.com/youseng/geomira/actions/runs/39242037616 | success on 1cf0ead (dispatched): test; mutation-num; mutation-kernel 98.82%     |
| nightly  | https://github.com/youseng/geomira/actions/runs/39240829013 | success on c26fb17 (first kernel run, full: 90.93%, before the test-gap commit) |

The CI run on f520cce failed (`max-lines`: degenerate.test.ts had 417 lines); b5782f1
split the file. Runs on other intermediate commits were cancelled by the next push
(ci.yml `cancel-in-progress`).

## Requests

- None. No dependency was added (`@geomira/num` is a workspace dependency of the kernel).

## Notes for later runs

- Import the kernel through its subpaths (`@geomira/kernel/value`, `/evaluate`, …); see
  packages/kernel/README.md and ADR-0003.
- A new tool needs: a ToolSpec in packages/kernel/src/tools/ (added to tools/index.ts),
  its degenerate cases in degenerate.test.ts (the table must equal the registry), a
  property test (meta-checked), examples, and `pnpm docs:tools`. L1 and L3 fuzz it
  automatically through the registry's signatures.
- Branch selection must add `candidates` and evaluated selectors to ToolSpec by ADR
  (ADR-0003 item 10); until then a call with selectors is Undefined.

---

## Run 1: ACCEPTED (2026-10-19)

packages/num (SPEC §3). Base check first: Run 0 was ACCEPTED, `pnpm install && pnpm verify`
was green locally on e413a0f, and ci, tex, deploy and nightly were green in CI on that commit
(`main` and the `run-0` tag), so there was no red base to repair.

Every criterion holds: coverage of num is 100% lines and 100% branches (gate: 95%,
enforced by `pnpm verify`); mutation score 89.56% (target 80%; reported, gated from
v1.1), the same locally and in CI; verify green locally, in a clean clone and in CI
(ci run https://github.com/youseng/geomira/actions/runs/39224402956; all workflows
in the table under "CI on GitHub").

## Done (each item → the test file that proves it)

1. **tolerance.ts** (SPEC §3.1): EPS, BAND, FLOOR_MIN, FLOOR_MAX, FLOOR_DELTA,
   FLOOR_SAMPLES, TRUE_FACTOR, FALSE_FACTOR, FALSE_ABS, MAX_SCALE; `toleranceContext`
   (scale = max(1, diameter)); `isZeroLen`/`isZeroArea`/`isZeroDimless`/`isZero`
   (inclusive at EPS·scale^k); `sign3` (0 up to EPS·scale^k, `'ambiguous'` below
   BAND·scale^k, ±1 from there); `noiseFloor`; `residualThresholds`;
   `classifyResidual` → `'true' | 'false' | 'ambiguous' | 'ill-conditioned'`.
   → `packages/num/test/tolerance.test.ts`: every threshold tested at, one ulp below and
   one ulp above, at figure diameters 1e-3, 1 and 1e3 and for length, area and
   dimensionless quantities; floor = 0 (clamped by FLOOR_MIN, residual 0 → true);
   FALSE_ABS vs 1e4·floor; FLOOR_MAX boundary; the laws "a residual of 1e-10 is never
   FALSE whatever the floor" (5,000 floors) and "the class is monotone in the residual";
   "no decision flips from −1 to 1 without passing through 0 or ambiguous"; decisions
   invariant under rescaling; NaN/±Infinity → RangeError (zero tests) or ill-conditioned
   (classification).
2. **rng.ts** (SPEC §3.2): xoshiro128\*\* with explicit state (`createRng`, `state`,
   `restoreRng`), `deriveSeed` for per-sample streams, `nextFloat` (53 bits), unbiased
   `nextInt`, `uniform`, `gaussian` (Box–Muller), `uniformBigInt`, and `cryptoSource`
   wrapping a host-supplied `getRandomValues` (pure packages read no globals).
   → `packages/num/test/rng.test.ts`: reproducible streams, hand-checked xoshiro128\*\*
   outputs from state [1, 2, 3, 4], pinned outputs for several seeds (a verdict's seed
   must reproduce across versions), resume from a snapshot, independence of generators,
   chi-square and moment checks (uniform, nextInt, bits, gaussian mean/variance/68–95),
   rejection-sampling bias check, crypto wrapper with a fake and with Node's webcrypto.
3. **rational.ts** (SPEC §3.3, §3.4): BigInt fractions in normal form, `parseRational`
   ("0.1", "2/3", "-3/4", "+5"; rejects "1/0", "1e3", ".5", whitespace…), arithmetic,
   `compare`, `toNumber` (correctly rounded: ties to even, gradual underflow, RangeError
   beyond the double range) and `tryToNumber`, exact `fromNumber`, `bitSize`,
   `sqrtExact`. → `packages/num/test/rational.test.ts`: `toNumber` equals IEEE division
   for operands below 2^53 (5,000 cases: IEEE division is correctly rounded, so this is an
   independent oracle); nearest-double check done exactly in rational arithmetic on
   [1e-12, 1e12] with numerators and denominators of 80 to 190 bits (so within half an ulp,
   better than the one ulp asked); ties, carries into the next binade, subnormals,
   MAX_VALUE and overflow;
   `fromNumber` round trip of 3,000 random bit patterns.
4. **field.ts and the three fields** (SPEC §3.3): `Field<T>` with partial `sqrt`,
   `sin`/`cos`/`atan2` (degrees) returning `Inexact`; `FloatField` (tolerance-aware
   `isZero`/`sign`), `RationalField` (exact; sqrt of squares of rationals; exact trig at
   multiples of 30° where rational, atan2 on axes and diagonals), `ModPField`
   (p = 2^61 − 1, `sign` → `'none'`, sqrt/trig `Inexact`); `Complex<T>` (complex.ts);
   `withDivisorLog`, `withSqrtLog`; `mapExact`/`allExact` for propagation. QuadExt,
   PolyFractionField, DegreeBoundField are documented as reserved in
   packages/num/README.md (no code).
   → `packages/num/test/field-conformance.test.ts` (one generic suite run against all
   three fields: addition and multiplication axioms, distributivity, inverses, division
   by zero, zero/one/sign, `fromRational` homomorphism, sqrt of squares, trig at 0,
   `Inexact` propagation with its first reason, both logs and their composition,
   Complex<T> ring laws, conjugation, multiplicative norm, division, powers);
   `float-field.test.ts`, `rational-field.test.ts`, `modp.test.ts`, `field.test.ts`.
5. **Stryker** for packages/num: `stryker.num.json` (vitest runner, TypeScript checker,
   per-test coverage analysis, incremental) on `vitest.num.config.ts`; `pnpm
mutation:num`; nightly.yml job `mutation-num` restores and saves the incremental
   result through the Actions cache, writes the score to the job summary and uploads the
   HTML/JSON report. First CI run: "num mutation score: 89.56% (609 detected, 71
   undetected; target 80%, gated from v1.1)", incremental result saved to the cache,
   report uploaded as artifact `mutation-report-num`.
6. **Coverage gate**: `pnpm verify` now runs `pnpm test:coverage`; vitest.config.ts
   fails the run if packages/num drops below 95% lines or branches. Checked by adding a
   60-branch uncovered function to an internal num module: the run failed with "Coverage
   for lines (84.5%) does not meet … threshold (95%)" (exit 1); the probe was removed.
7. **Public surface** (ADR-0002): one subpath export per module (`@geomira/num/field`,
   …); the root entry still exports only `VERSION`, so the frozen
   `packages/num/test/index.test.ts` is untouched. → `packages/num/test/exports.test.ts`
   (exact names per module, export targets exist, exported constants and fields frozen).
8. `assertNever` shared from `@geomira/num/assert` → `packages/num/test/assert.test.ts`;
   internal BigInt helpers → `packages/num/test/bigint.test.ts`.
9. docs/test-count.txt raised from 73 to 309.

## Not done

Nothing in Run 1's scope. Not started (later runs): any kernel, claims or other package
code. The `run-1` tag is for the maintainer to place on the commit that records
acceptance, as with `run-0`.

## Known bugs

None known.

## Uncertain

- "Tests … at scales 1e-3, 1, 1e3": SPEC §3.1 says `ctx.scale` is the bounding-box
  diameter and "≥ 1", so a figure of diameter 1e-3 gets scale 1 and absolute thresholds
  (EPS = 1e-9 for lengths). The tests read "scale 1e-3" as "figure diameter 1e-3"
  under that clamp. If very small figures should get relative thresholds, SPEC needs to
  drop the clamp.
- MAX_SCALE = 1e100 is new (ADR-0002); SPEC sets no upper bound. Above it EPS·scale²
  heads towards the double range, so the context constructor rejects it.
- The exact special values rely on Niven's theorem (at a rational number of degrees, sin
  is rational only for 0, ±1/2, ±1; tan only for 0, ±1). I am confident of both
  statements; the tests check every integer angle in [−720°, 720°] against FloatField.
- FloatField's sign is the banded `sign3` (0 ≤ EPS·scale^k < ambiguous < BAND·scale^k ≤
  ±1). SPEC fixes EPS for zero tests and BAND for decisions but not this exact layering;
  ADR-0002 records it.
- Mutation score: of the 71 undetected mutants, 43 are error-message strings or `''`
  defaults of regex groups that always participate (a `noUncheckedIndexedAccess`
  artefact); the other 28 were analysed one by one and are equivalent (examples:
  `×(±1)` vs `÷(±1)`; `<` vs `≤` where equality cannot occur; removing a zero-divisor
  check that `rational(…, 0)` repeats; `t ≥ 0` → `false` in `tryToNumber`, since a
  negative BigInt shift is a right shift and ⌊n/2^t⌋ < d ⟺ n < d·2^t). Two mutants are
  equivalent only on V8 (Math.atan2 is exact on diagonals there) or only with
  probability 1 − 2^−32 per draw (`w < limit` vs `w ≤ limit` in `nextInt`).

## Changed frozen tests

None. (`packages/num/test/index.test.ts`, frozen at run-0, is unchanged; ADR-0002
explains why the API lives in subpath modules.)

## Acceptance command output

### Local (commit cc502d8)

```
$ pnpm verify
> pnpm typecheck && pnpm lint && pnpm depcruise && pnpm rules && pnpm test:coverage
(8 workspace projects + tests: typecheck Done)
All matched files use Prettier code style!
✔ no dependency violations found (51 modules, 85 dependencies cruised)
ok   tolerance: 115 files scanned, 0 violation(s)
ok   file-length: 115 files scanned, 0 violation(s)
ok   test-count: 309 tests, floor 309, 0 violation(s)
ok   disabled-tests: 115 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-0, 0 violation(s)
ok   forbidden-words: 115 files scanned, 0 violation(s)
 Test Files  29 passed (29)
      Tests  309 passed (309)
=============================== Coverage summary ===============================
Statements   : 100% ( 391/391 )
Branches     : 100% ( 248/248 )
Functions    : 100% ( 120/120 )
Lines        : 100% ( 339/339 )
```

The same in a clean clone (`git clone` → `pnpm install --frozen-lockfile` → `pnpm
verify` → `pnpm build`, all exit 0; build: "✓ built in 1.23s").

### Mutation testing (`pnpm mutation:num`, local, commit cc502d8)

```
-------------------|------------------|----------|-----------|------------|----------|----------|
                   | % Mutation score |          |           |            |          |          |
File               |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
-------------------|--------|---------|----------|-----------|------------|----------|----------|
All files          |  89.56 |   90.22 |      580 |        29 |         66 |        5 |      242 |
 assert.ts         | 100.00 |  100.00 |        2 |         0 |          0 |        0 |        1 |
 bigint.ts         |  92.16 |   92.16 |       38 |         9 |          4 |        0 |       13 |
 complex.ts        |  95.24 |   95.24 |       17 |         3 |          1 |        0 |       20 |
 field.ts          | 100.00 |  100.00 |        8 |         0 |          0 |        0 |       31 |
 float-field.ts    |  86.76 |   86.76 |       59 |         0 |          9 |        0 |       30 |
 modp.ts           |  91.30 |   91.30 |       21 |         0 |          2 |        0 |       16 |
 rational-field.ts |  86.36 |   86.36 |       19 |         0 |          3 |        0 |       22 |
 rational.ts       |  87.56 |   89.55 |      196 |         1 |         23 |        5 |       53 |
 rng.ts            |  92.50 |   92.50 |       95 |        16 |          9 |        0 |       23 |
 tolerance.ts      |  89.52 |   89.52 |       94 |         0 |         11 |        0 |       30 |
 trig.ts           |  88.57 |   88.57 |       31 |         0 |          4 |        0 |        3 |
-------------------|--------|---------|----------|-----------|------------|----------|----------|
```

"errors" are mutants rejected by the TypeScript checker (not counted in the score). The
first full run scored 86.72%; reviewing its survivors found real gaps (rounding carry
at a non-maximal exponent, `sin(30/7°)` taken for `sin(30°)` if the integer check were
dropped, the −180° fold in atan2 asserted only with ≤, `sqrt(Infinity)`, MAX_SCALE in a
hand-made context, zero words in a restored RNG state, a rejection-sampling bias
invisible at n = 2^31 + 1, a 4th bucket hiding in a chi-square, `isInexact` on other
tagged values), each closed by a test in this run. An incremental re-run takes ~15 s.

### CI on GitHub

Commit cc502d8 (branch claude/gallant-brahmagupta-nce2a2):

| Workflow | Run                                                         | Result                                                                        |
| -------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| ci       | https://github.com/youseng/geomira/actions/runs/39224402956 | success (verify incl. coverage 100% on every num file, build, Playwright 2/2) |
| deploy   | https://github.com/youseng/geomira/actions/runs/39224402795 | success (build job; deploy job skipped off the default branch)                |
| nightly  | https://github.com/youseng/geomira/actions/runs/39224402905 | success (`test`; `mutation-num`: 89.56%, cache saved, report uploaded)        |

From the ci log (verify step):

```
> pnpm typecheck && pnpm lint && pnpm depcruise && pnpm rules && pnpm test:coverage
All matched files use Prettier code style!
✔ no dependency violations found (51 modules, 85 dependencies cruised)
ok   tolerance: 115 files scanned, 0 violation(s)
ok   file-length: 115 files scanned, 0 violation(s)
ok   test-count: 309 tests, floor 309, 0 violation(s)
ok   disabled-tests: 115 files scanned, 0 violation(s)
ok   add-only: frozen tests compared with run-0, 0 violation(s)
ok   forbidden-words: 115 files scanned, 0 violation(s)
 Test Files  29 passed (29)
      Tests  309 passed (309)
 % Coverage report from v8
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
All files          |     100 |      100 |     100 |     100 |
 (every file of packages/num/src: 100 | 100 | 100 | 100)
✓ built in 1.02s
  2 passed (2.7s)
```

## Requests

- None. Dev-only dependencies added (allowed runtime dependencies unchanged):
  @vitest/coverage-v8 4.1.12, @stryker-mutator/core, @stryker-mutator/vitest-runner and
  @stryker-mutator/typescript-checker 10.0.0.

## Notes for later runs

- Import num through its subpaths (`@geomira/num/field`, `@geomira/num/tolerance`, …);
  see packages/num/README.md and ADR-0002. Field preconditions throw RangeError: test
  divisors and radicands with `F.isZero` / `F.sign` first and return Undefined.
- Add each new package to `coverage.include` / `coverage.thresholds` in vitest.config.ts
  and, for L15, a `stryker.<pkg>.json` + `vitest.<pkg>.config.ts` pair and a nightly job.
- Stryker needs its plugins listed explicitly (`plugins` in the config): pnpm's isolated
  node_modules hides them from auto-discovery.

---

## Run 0: ACCEPTED (2026-10-19)

Scaffold and guardrails. Everything is in place and green locally, in a clean clone and in
CI (ci, tex, deploy and nightly all succeeded on commit 76fb8bd). The last open criterion,
the GitHub Pages deployment, is now met: after PR #1 was merged, deploy.yml ran on `main`
(commit 50ee23d) and both its `build` and `deploy` jobs succeeded:
https://github.com/youseng/geomira/actions/runs/39219324273
Live site: https://youseng.github.io/geomira/ (serves the "Geomira" shell).

Starting point: no previous run, no `run-*` tag, no docs/adr/, no package.json, so there
was no `pnpm verify` to run and no red base to repair. This run creates both.

## Done (each item → the test file that proves it)

1. pnpm workspace per SPEC §2: packages num, kernel, claims, lang, scene, editor, export
   (each exports only `VERSION`) and apps/web (Vite + React + TypeScript). Shared
   tsconfig.base.json: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes (plus
   noImplicitReturns, noUnusedLocals/Parameters, verbatimModuleSyntax). Package `src/` is
   compiled with `lib: ES2022` and `types: []` (no DOM, no Node globals).
   → `packages/*/test/index.test.ts` (exports exactly `VERSION`, equal to package.json).
2. ESLint 10 (typescript-eslint strictTypeChecked, `@vitest/eslint-plugin`
   no-disabled-tests / no-focused-tests, ban on `.skip/.only/.todo/.fails/.skipIf/.runIf`
   in tests, purity bans in `packages/*/src`: Math.random, Date, performance, window,
   document, process, timers, module-level `let`/`var`, module-level Map/Set caches,
   react/react-dom/zustand and `node:*` imports; no `any`; no `as` casts outside tests;
   eslint-disable comments need a description), Prettier, dependency-cruiser generated
   from the SPEC §2 table, Vitest `test.projects`, Playwright in apps/web.
   → `scripts/lint-guards.test.ts`, `scripts/depcruise.test.ts` (all 42 ordered package
   pairs: exactly the SPEC-forbidden ones are flagged; Node built-ins and npm imports in
   pure packages flagged, lz-string allowed in editor; packages → apps flagged).
3. `pnpm rules` (scripts/check-rules.ts, rules in scripts/check-rules/), each rule with
   bad/good fixtures under scripts/check-rules/fixtures/:
   - (a) tolerance-like literals → `scripts/check-rules/tolerance.test.ts`
   - (b) files > 400 lines → `scripts/check-rules/file-length.test.ts`
   - (c) test count below docs/test-count.txt → `scripts/check-rules/test-count.test.ts`
   - (d) disabled/focused/todo/expected-failure tests → `scripts/check-rules/disabled-tests.test.ts`
   - (e) add-only guard → `scripts/check-rules/add-only.test.ts` (throwaway git repos:
     modified line, deleted line, deleted file, uncommitted change, missing ADR, one of
     several commits without ADR, version-ordered tags, shallow clone all fail; added
     lines and ADR-cited commits pass)
   - (f) proved/proof/proven → `scripts/check-rules/forbidden-words.test.ts`
   - CLI exit code and report → `scripts/check-rules/cli.test.ts`
4. `pnpm verify` = typecheck + lint (ESLint + Prettier) + depcruise + rules + test.
5. Workflows: `ci.yml` (install, verify, build, Playwright), `tex.yml` (GHCR-cached Debian
   image with texlive-latex-base, texlive-pictures, texlive-latex-extra, asymptote;
   compiles tests/fixtures/hello-tikz.tex and hello.asy and checks Asymptote's `write()`
   output), `deploy.yml` (build with base `/<repo>/`, base-path check, Playwright under
   that base, Pages artifact, deploy job on the default branch), `nightly.yml` (test
   suite with NIGHTLY=1, daily and on changes to the workflow).
6. apps/web renders "Geomira" and an empty canvas → `apps/web/test/App.test.tsx`,
   `apps/web/e2e/shell.spec.ts` (desktop and 390×664, no page errors, canvas > 100 px).
7. docs/STATUS.md (this file), docs/adr/0001-baseline.md, docs/test-count.txt (73).
8. Clean clone in a temp directory: `git clone` → `pnpm install --frozen-lockfile` →
   `pnpm verify` → `pnpm build` → `pnpm e2e`, all exit 0 (output below).
9. GitHub Pages deployment from the default branch (deploy.yml run 39219324273 on
   `main`, commit 50ee23d: `build` and `deploy` jobs both succeeded).

## Not done

Nothing for Run 0. The `run-0` tag is placed on the `main` commit that records this
acceptance; from then on the add-only guard freezes every test file present at that tag.

## Known bugs

None known.

## Uncertain

- No mathematical content in this run.
- Rule (a) is a textual check, as CLAUDE.md describes it ("greps for float literals"):
  it scans comments and strings too, and it does not catch tolerances written as
  expressions (for example a power of two with a negative exponent). Rule (f) uses a
  word match with camelCase boundaries; `improved`, `waterproof`, `provenance` are not
  hits, `unproven` and `isProven` are.
- Rule (d) bans the six test modifiers anywhere in code, as CLAUDE.md says
  ("anywhere"). A future method named `skip` (for example in a lexer) would have to be
  named differently.

## Changed frozen tests

None (no `run-*` tag existed).

## Acceptance command output

### Clean clone (temp directory, commit 76fb8bd)

```
$ git clone -q /home/user/geomira clean && cd clean
$ pnpm install --frozen-lockfile        # Done in 1.4s using pnpm v10.28.0
$ pnpm verify
> pnpm typecheck && pnpm lint && pnpm depcruise && pnpm rules && pnpm test
> pnpm -r run typecheck && tsc -p tsconfig.tests.json      (8 projects + tests: Done)
> eslint . --max-warnings 0 && prettier --check .
All matched files use Prettier code style!
> depcruise packages apps/web/src --config .dependency-cruiser.cjs
✔ no dependency violations found (24 modules, 17 dependencies cruised)
> tsx scripts/check-rules.ts
ok   tolerance: 87 files scanned, 0 violation(s)
ok   file-length: 87 files scanned, 0 violation(s)
ok   test-count: 73 tests, floor 73, 0 violation(s)
ok   disabled-tests: 87 files scanned, 0 violation(s)
ok   add-only: no run-* tag yet: nothing frozen, 0 violation(s)
ok   forbidden-words: 87 files scanned, 0 violation(s)
> vitest run
 Test Files  17 passed (17)
      Tests  73 passed (73)
$ pnpm build
dist/index.html                   0.55 kB │ gzip:  0.33 kB
dist/assets/index-C6lbls-J.css    0.76 kB │ gzip:  0.45 kB
dist/assets/index-Df2v0Kg9.js   193.95 kB │ gzip: 60.98 kB │ map: 912.63 kB
✓ built in 1.28s
$ pnpm e2e
  ✓  2 [desktop] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas (333ms)
  ✓  1 [mobile] › e2e/shell.spec.ts:3:1 › shows the title and an empty canvas (328ms)
  2 passed (2.5s)
```

### Every check-rules fixture fails as intended

The fixture tests above assert the exact `file:line` list of each bad tree and an empty
list for each good tree. The same trees through the real CLI
(`tsx scripts/check-rules.ts scripts/check-rules/fixtures/<rule>/bad`; every run exits 1;
test-count also fails there because a fixture tree has no floor file):

```
FAIL tolerance: 3 files scanned, 7 violation(s)
     apps/web/src/zoom.ts:1  tolerance-like literal 1e-3
     packages/kernel/src/eps.ts:1  tolerance-like literal 1e-9
     packages/kernel/src/eps.ts:2  tolerance-like literal 0.0000001
     packages/kernel/src/eps.ts:3  tolerance-like literal 2.5E-7
     packages/kernel/src/eps.ts:4  tolerance-like literal 1e-12
     packages/kernel/src/eps.ts:5  tolerance-like literal .0001
     scripts/tool.ts:1  tolerance-like literal 3E-5
FAIL file-length: 3 files scanned, 3 violation(s)
     apps/web/src/long.css  401 lines (max 400)
     packages/kernel/src/long.ts  401 lines (max 400)
     packages/kernel/test/long.test.ts  401 lines (max 400)
FAIL disabled-tests: 8 files scanned, 14 violation(s)
     apps/web/e2e/fixme.spec.ts:2  `test.fixme(`
     apps/web/e2e/fixme.spec.ts:3  `test.describe.fail(`
     packages/kernel/test/conditional.test.ts:2  `.skipIf(`
     packages/kernel/test/conditional.test.ts:3  `.runIf(`
     packages/kernel/test/conditional.test.ts:4  `.skip(`
     packages/kernel/test/fails.test.ts:2  `.fails(`
     packages/kernel/test/jasmine.test.ts:1  `xit(`
     packages/kernel/test/jasmine.test.ts:2  `fdescribe(`
     packages/kernel/test/only.test.ts:2  `.only(`
     packages/kernel/test/only.test.ts:3  `.only(`
     packages/kernel/test/skip.test.ts:2  `.skip(`
     packages/kernel/test/skip.test.ts:3  `.skip(`
     packages/kernel/test/todo.test.ts:2  `.todo(`
     packages/lang/src/lexer.ts:1  `.skip(`
FAIL forbidden-words: 3 files scanned, 8 violation(s)
     apps/web/index.html:2  "Proofs" in apps/
     apps/web/src/Verdict.tsx:1  "Proved" in apps/
     apps/web/src/Verdict.tsx:2  "proven" in apps/
     apps/web/src/Verdict.tsx:3  "proof" in apps/
     packages/claims/src/verdict.ts:1  "proved" in a user-facing string
     packages/claims/src/verdict.ts:2  "unproven" in a user-facing string
     packages/claims/src/verdict.ts:3  "PROOF" in a user-facing string
     packages/claims/src/verdict.ts:4  "Proven" in a user-facing string
```

Rules (c) and (e) need injected counts and git history; they are covered by
test-count.test.ts and add-only.test.ts (all cases listed under Done).

### TeX fixtures (local, Ubuntu 24.04 TeX Live + Asymptote 2.87)

`sh tests/fixtures/compile-tex.sh` → hello-tikz.pdf written, Asymptote prints `(2,0)`,
"TeX and Asymptote fixtures compiled.", exit 0. With the expected coordinate changed to
`(9,9)` the script exits 1.

### CI on GitHub

On the branch (commit 76fb8bd, claude/run-0-scaffold-guardrails-crjyx4), tex.yml's
compile job ran inside `ghcr.io/youseng/geomira-tex`, wrote hello-tikz.pdf, and
Asymptote printed `(2,0)` ("TeX and Asymptote fixtures compiled."). tex and nightly have
path filters (TeX inputs, their own workflow file) and run again only when those change
or on their schedule / manual dispatch.

| Workflow      | Run                                                         | Result                                                          |
| ------------- | ----------------------------------------------------------- | --------------------------------------------------------------- |
| ci            | https://github.com/youseng/geomira/actions/runs/39218199380 | success (verify, build, Playwright)                             |
| tex           | https://github.com/youseng/geomira/actions/runs/39218199382 | success (image built and pushed to GHCR; fixtures compiled)     |
| deploy        | https://github.com/youseng/geomira/actions/runs/39218199443 | success (build job; deploy job skipped off the default branch)  |
| nightly       | https://github.com/youseng/geomira/actions/runs/39218199640 | success                                                         |
| deploy (main) | https://github.com/youseng/geomira/actions/runs/39219324273 | success (merge of PR #1, commit 50ee23d; build and deploy jobs) |

## Requests

- None open. (Done: GitHub Pages enabled, branch merged as PR #1, deploy green on
  `main`.)

## Notes for later runs

- Dependencies: none beyond the allowed runtime set (react, react-dom). Dev tooling only:
  TypeScript, ESLint + plugins, Prettier, dependency-cruiser, Vitest, Vite,
  @vitejs/plugin-react, Playwright, tsx, @types/\*, globals.
- Deviations from the run text (not from SPEC), recorded in ADR-0001: Vitest
  `test.projects` instead of a workspace file (removed in Vitest 4);
  `@vitest/eslint-plugin` instead of `eslint-plugin-vitest` (renamed package, same
  rules).
- The tex image is based on `public.ecr.aws/docker/library/debian:trixie-slim` (the
  official Debian image via ECR Public) to avoid Docker Hub rate limits; GHCR package
  `geomira-tex` was created by the first tex.yml run.
- CI checks out full history (`fetch-depth: 0`) so the add-only guard can compare
  against the `run-*` tags.
