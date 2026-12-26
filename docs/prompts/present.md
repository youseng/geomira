# Prompt: Present, a teaching mode for Geomira

You are building **Present**: a coach opens one figure, asks a question, takes a student's idea,
drags a point to try it, returns to the prepared figure with one press, and reveals the next part.

This file replaces "Geomira Coach Mode, Proposal 1". It is the task, not evidence that anything
has been done. Checked against `main` at `9a75f34`. Inspect the actual checkout: line numbers and
names may have moved.

`CLAUDE.md` is binding for every agent, whatever tool you are. Read it, `docs/SPEC.md`, the top
of `docs/STATUS.md`, and the "Common execution contract" in
[release-prompts/README.md](../release-prompts/README.md) before you write code.

## 1. What to build

Everything below is in scope. It is split into lanes so that each one can be reviewed, merged or
dropped alone.

| Lane                       | Delivers                                                         | Needs   |
| -------------------------- | ---------------------------------------------------------------- | ------- |
| **0 Base**                 | The nightly run on `main` is green again                         | nothing |
| **A Core**                 | The isolated session, steps from views, question and note fields | 0       |
| **B Board**                | The full-screen board, its controls, scaling, camera and motion  | A       |
| **C Views panel**          | Writing questions and notes, reordering, "Show from view…"       | A       |
| **D Privacy and recovery** | Private notes never leave by accident, no lost lessons           | A       |
| **E Teaching tools**       | Laser, pen, focus on an object, ghost of the earlier figure      | B       |
| **F Projector**            | A second window for the audience, with a private coach screen    | B, D    |
| **G Lessons and handout**  | Prepared example lessons, a handout made from the views          | A, D    |
| **R Review**               | An independent attempt to break all of it                        | all     |

If work has to stop early, the useful stopping points are **A + B + C + D** (a complete
one-screen release), then E, then G, then F. F is last because it carries the most risk and a
mirrored laptop does not need it. **A and B never ship without D.**

### What changed from Proposal 1

- **No version 3 file and no separate lesson record.** A lesson is the figure's views, in order,
  with two optional text fields. Views are already in `Document`, so undo, rename, layer removal,
  save, recovery and duplicate work on them.
- **No list of permitted objects.** Renaming an object in the Text panel gives it a new id, so
  such a list breaks. Visibility stays by layer. Lane C makes the layers for the user.
- **No "Update step".** The app applies changes at once, with undo (ADR-0047, ADR-0063).
- **One new word: Present.** Do not add "Coach mode", "Coach view", "Prepare lesson", "lesson
  step" or "Present now" to the interface. A **view** is a view everywhere.
- **The question comes before the answer.** Proposal 1 showed "Which angles match?" on a figure
  that already had both angles marked. See section 3.

## 2. Lane 0: a green base

The nightly run fails on `main` in all 11 `mutation-kernel-*` jobs. The first red run is at
`9a75f34`, the last completed green one at `7ede03e`. Reproduce it:

```bash
npx vitest run --config vitest.kernel.config.ts packages/kernel/test/laws/l13-incidence.test.ts
```

`ModPField: exact incidence status…` gives `expected 74 to be greater than 75`. The mutation
configuration uses a quarter of the documents (`GEOMIRA_LAW_SCALE=0.25`), and the test asks for
more incident pairs than documents. A likely cause, to be confirmed: the new `otherwise` tool
changed what the fuzzer draws. Find the cause before changing anything. **Do not lower the
threshold.** The test file is frozen, so a changed line needs an ADR. Making the fuzzer produce
enough incident pairs is the better direction. Check that the ordinary run still passes.

## 3. The model

### Fields

`View` in `packages/kernel/src/document.ts` gains three optional fields:

```ts
export interface View {
  readonly name: string;
  readonly layerVisibility: Readonly<Record<string, boolean>>;
  readonly viewport?: Viewport;
  /** The canvas size `viewport` was saved at, CSS px, so another screen shows the same region. */
  readonly frame?: { readonly width: number; readonly height: number };
  /** The question students see. Absent: the last one stays. Empty: none. */
  readonly ask?: string;
  /** Private to the author. */
  readonly note?: string;
}
```

In the text:

```text
@view marked [layers=main,ring,lower] [viewport=0,3,28] [frame=836,616] [ask="Why?"] [note="Wait."]
```

- `ask` and `note` take the same text as a text box: prose, line breaks and `$$…$$` formulas.
  At most 400 and 4000 characters. `frame` needs two finite sizes > 0 and a `viewport`.
- A file without these fields must print **byte for byte** as it does today, with the same
  `@version`. Strokes (ADR-0084) and commands (ADR-0279) were added the same way.
- New document edits: `updateView` (any subset of the fields and layer visibilities), `moveView`,
  `duplicateView`. Each is one undo step. Typing in a field is one undo step per session, as in
  `live-style.ts`.
- Update the grammar, parser, printer, `docs.ts`, the attribute key tables, `remap.ts`, the
  invariants and the round-trip laws. `docs/language.md` is generated.

### Steps

Step `i` is view `i`. A figure without views has one step: the figure as it is. There is no wrap
from the last step to the first.

- **Visibility.** A layer the view does not list is **hidden** in Present. Today `applyView`
  leaves it as it is (`packages/kernel/src/views.ts`), so a layer added later appears in every
  earlier view. Do not change `applyView`: old files depend on it. Present uses its own function.
- **Question at step `i`:** the `ask` of the last view at or before `i` that has one. It depends
  only on `i`, so Back and Next agree.
- **Ask, then reveal.** A question is asked on the figure where it is still open. The next view
  shows the answer and has no `ask` of its own, so the question stays beside its answer. To ask a
  second question on one figure, duplicate the view. "Ask first" in lane C does that.
- **Never shown:** view names, the file name, notes, claim marks, Discovery results, hover names,
  reasons for undefined objects, the off-screen notice.
- **Saved ink** has no layer, so it would appear at every step. It is hidden, with a **Show saved
  drawing** switch in the board's menu.
- **Text boxes and measurements** follow their layer, as on the canvas.

### Session

Pure code in `packages/editor/src/present/` (no DOM, no timers, no clock):

```ts
interface PresentSession {
  readonly baseline: EditorState; // the author's state, untouched
  readonly live: EditorState; // the copy that is dragged
  readonly step: number;
  readonly camera: Viewport | null; // null: the step's own framing
  readonly ink: readonly InkStroke[];
  readonly tool: 'move' | 'pen' | 'laser' | 'focus';
  readonly focus: readonly number[];
  readonly blank: boolean;
}
```

- `presentAction(session, action, env)` handles every action. Unknown or refused actions return
  the same session.
- Dragging goes through the existing `applyEdit`. Only `dragStart` (not of a label), `dragMove`,
  `dragEnd`, `dragCancel`, `viewport` and `hover` are let through. Everything else is refused.
- **Next, Back and choosing a step** keep moved points and clear the ink, laser and focus.
- **Reset** (the button and `R`) restores the starting positions and the step's framing, and
  clears the ink. The step does not change. It is disabled when there is nothing to restore.
- `Gestures`, `Board`, `useWheelZoom` and `useDrawGesture` take the whole `EditorStore`, which
  always creates an `Autosave`. First extract the small interface they use, as `TextHost` does in
  `text-apply.ts`, in a commit that changes no behaviour. `PresentStore` implements it **without
  an Autosave**.

### Laws (property tests, on random figures and random action sequences)

- **S1** After any sequence and exit, the editor state is the very same object as before, and
  storage received no write.
- **S2** After Reset, every point has its starting value and the step is unchanged.
- **S3** Every drawn object at step `i` has a layer that view `i` lists as shown.
- **S4** Next then Back gives the same visible set, question and points.
- **S5** `parse(print(doc))` keeps `ask`, `note` and `frame`, including quotes, line breaks,
  backslashes and non-Latin text.

## 4. The board

### Entering and leaving

- A **Present** button in the top bar, beside **View** (ADR-0278 group "what to look at"). On a
  phone it is in the View menu. It is not the filled button: that stays Export.
- Present starts at the view the canvas shows, else at the first, and asks for full screen. If
  the browser refuses, it fills the window.
- With an unapplied text draft, Present uses the last valid figure and says so before starting.
  It never applies or discards the draft. Hold the draft's timer with `textDraft.hold()`.
- While presenting, hold back opened links, dropped files and the update prompt.
- **Exit leads to a blank screen** with **Back to the board** and **Return to editor**. On a
  mirrored laptop the editor would show the whole solution. `B` and `.` also blank the board.

### Layout

```text
┌──────────────────────────────────────────────────────────────┐
│  Where does H′ lie?                                          │
│                                                              │
│                     the figure, edge to edge                 │
│                                                              │
│                                                              │
│ ( Move · Pen · Laser · Focus )      ( ↺ Reset ‹ 2 / 6 › ⋯ )  │
└──────────────────────────────────────────────────────────────┘
```

- **One surface.** No header, no borders, no side panel. The question sits on the paper itself,
  top left, in the serif face of the labels, at most two lines, then it shrinks. Use `BoxContent`
  for formulas.
- **Two floating pills**, 44 px targets, icons with tooltips and accessible names, from the
  existing tokens (`--panel`, `--shadow`, `--r-lg`) and icon set. Only **Next** uses the accent
  colour. `⋯` holds Theme, Text size, Show saved drawing, Full screen, Projector and Exit.
- **The controls fade** to 15 % after 3 s without a pointer or key, and return on any movement.
  They never fade while focused or while Reset is the only way back from a moved figure.
- **Phone:** the question on top, one pill of Reset, Back, count and Next, tools under `⋯`.
- The board has its **own Light or Dark choice**, kept under its own key. The page's theme is
  shared by every tab (ADR-0277), and a dark laptop in front of a light projector is normal.

### Scale

A projector needs the whole drawing larger, not only its letters. Do **not** add sizes to the
scene package. Lay the figure out at a smaller logical size and paint it larger:

```text
s = clamp(min(width / 800, height / 450), 1, 3) × textSize      textSize in {0.85, 1, 1.25, 1.5}
layout at { width: width / s, height: height / s }, paint with factor s × devicePixelRatio
```

`drawDisplay` already takes a paint scale and `logicalPoint` already maps the pointer back. At
1280 × 720 this gives s = 1.6: labels go from 15 to 24 px, and lines, points, ticks, arcs and
dashes grow with them. The question is 32 px there.

### Camera

- A view with a `viewport` and `frame` shows that world rectangle, whole, on any screen shape. A
  view with a `viewport` and no `frame` uses it as saved, centred.
- Views without one share **one** framing: the fit of everything any of them shows. Otherwise the
  figure changes size at each reveal. In the sample below it does so today.
- At a step change, if a visible point lies outside the frame, zoom out until it is inside with a
  margin, but not below one third of the size. If that is not enough, show **Fit**. Do this at
  step changes only, never during a drag.

### Label places

Labels are placed around what is drawn, so they jump when a reveal adds lines. In the sample, H′
moves from above its point to below it. Place labels once, against everything that any step
shows, then keep those of the visible objects. A dragged figure is placed again as usual.

### Motion

- New objects fade in over 250 ms and leaving ones fade out over 150 ms. The camera and Reset
  move points in 250 ms with an ease-out. Any key or press finishes the motion at once.
- With `prefers-reduced-motion`, everything is immediate.
- Interpolate the display, never the document. A point that is undefined is not interpolated.

### Keys

| Key                            | Action                                  |
| ------------------------------ | --------------------------------------- |
| Right, Page Down, Space, Enter | Next                                    |
| Left, Page Up, Shift+Space     | Back                                    |
| Home, End                      | First and last step                     |
| R                              | Reset                                   |
| V, P, L, F                     | Move, Pen, Laser, Focus                 |
| B or .                         | Blank or return                         |
| 0                              | The step's framing                      |
| Ctrl+Z                         | Remove the last ink stroke              |
| Escape                         | Cancel the gesture, else return to Move |

- Held-key repeats do not change steps. After a press on a pill, focus returns to the board, so
  Space means Next and not the last button.
- **Do not build on Escape.** In full screen the browser usually takes it to leave full screen
  and the page may not see it. Leaving full screen must keep the board and hide nothing private.
- Some clickers send F5 for "start". Ignore it, so that it does not reload the page.
- Bindings are data in `keymap.ts` style and the help is generated from them.

## 5. The Views panel (lane C)

Stay in **Layers → Views**. Keep the existing names and roles of its controls: frozen tests use
them.

- A row shows its number, a small drawing of the view, its name and the first words of its
  question. Drag it or use its arrow buttons to reorder.
- An opened row has **Question**, **Private note**, a switch for each layer, **Use this framing**,
  **Ask first**, **Duplicate** and **Delete**. Every change applies at once. The canvas shows the
  opened view.
- **Ask first** inserts a view before this one with the previous figure and this question, and
  clears this one's question.
- **Show from view…** in the selection bar: the selected objects appear from that view on. It is
  one edit: make a layer, move the objects to it, list it in every view as hidden before and
  shown after. Reuse a layer that already has exactly that pattern. Refuse with a plain reason
  for an object of a derived layer, and for one on a layer that is the source of a derived layer,
  since moving it would remove its image.
- **Warnings**, one quiet line each, never blocking: a layer that some view does not list, an
  empty view, two neighbouring views that are equal and ask the same, a visible point that slides
  on a hidden line or circle. The last one gives a hidden curve away as soon as it is dragged,
  and no drawing filter can prevent that.
- Empty state: "Save a view for each moment of the lesson. **Present** shows them in order."

## 6. Privacy and recovery (lane D)

The repository is public and debug reports are pasted into its issues. `note` leaves with the
document text, so check **every** way out. Write `withoutNotes(doc)` once, in the kernel, and use
it at each boundary.

| Way out                                       | Today                                                                          | Required                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Share .geo file                               | Prints the document                                                            | No notes. An **Include private notes** checkbox, off, shown only if there are any |
| PNG export                                    | The figure's text is in the file's `iTXt` chunk (`ExportDialog.tsx`, `png.ts`) | No notes                                                                          |
| Debug report                                  | Document text **and** the last 50 edits (`report.ts`)                          | No notes in either                                                                |
| Share link code (`share.ts`)                  | Prints the document                                                            | No notes                                                                          |
| Handout, TikZ, Asymptote, SVG                 | Not the text                                                                   | Keep a test                                                                       |
| Save / Download .geo, Save As, local recovery | Everything                                                                     | Everything, and the File menu says the file contains private notes                |

Test with one distinct marker string per field, searched in the bytes of each output.

**Recovery.** Startup opens recovered text even when some lines have errors, and leaves those
lines out (`openText`). A damaged `@view` line then drops that view, with a notice. From the code,
the original is not deleted: the opened figure becomes a new document, and `retainRevisions`
protects the last revision of each document. So the lesson is set aside, not destroyed. Keep it
that way, prove it, and make it easy to see: say which views were left out, and offer the original
text as a download. Test: damage one `@view` line in storage, start, make 200 edits, reload. The
original can still be restored byte for byte.

## 7. Teaching tools (lane E)

- **Pen:** temporary strokes in figure coordinates, three colours, one width scaled with the
  board. Never written to the document.
- **Laser:** a dot with a short fading tail while pressed. With a mouse it also follows without a
  press. Nothing is stored.
- **Focus:** tap objects to keep them at full strength and dim everything else to 20 %. Tap one
  again to release it. This replaces Proposal 1's round spotlight, which cannot follow a triangle.
- **Ghost:** a switch under `⋯`. The figure from before the drag stays as thin grey lines, so
  students see what moved and what did not. Reset removes it. No labels on the ghost.

## 8. Projector (lane F)

- **Projector** under `⋯` opens a window from the user's click and renders the audience board into
  it from the same page (`window.open` and a React portal). No message channel, no second app and
  no second document. This has to work in the hosted app, the installed app and the single file
  opened from disk, in Chromium, Firefox and WebKit. **Try that first.** If one fails, hide
  Projector there and record it.
- The audience component receives one immutable frame: question, display list, text boxes, ink,
  laser, focus, theme. Its type has **no** field for the document, notes, step names or count.
- Order: the window opens blank with "Move this window to the projector". The coach confirms.
  Only then does the board appear there and the private screen here. Before that, nothing private
  is on either.
- Coach screen: the live board at about 70 %, and beside it the note, the next view as a small
  drawing, the step list, a clock since the start, and the pills. A filled dot and the word
  **Live**, **Frozen** or **Disconnected**, never colour alone.
- **Freeze** keeps the last frame on the projector while the coach drags or reads ahead.
  **Unfreeze** publishes one current frame. Changes in between are not replayed.
- If the window closes or reloads: Disconnected, and this screen **hides the notes** until the
  coach chooses to go on. If the main page closes, the audience window closes or goes blank.
- Lay the frame out for the audience window's own size and pixel ratio. Never send a picture.

## 9. Lessons and handout (lane G)

**Lessons.** Make these from `examples/`: reflection of the orthocentre, nine-point circle, Euler
line, Simson line, Miquel point, radical axes. Keep the existing figures unchanged and add lesson
files. Each has 4 to 8 views, a question at most steps, and notes that say what to drag and what
to expect. Mark them **Lesson** in the example browser, with a **Present** button. Do not invent
contest attributions. Every mathematical sentence in a question or note goes into STATUS under
"Uncertain" for the maintainer to read, unless a test checks it.

The first lesson is the acceptance figure. Use the construction from Proposal 1 with this order:

| View | Figure                                        | Question                                          |
| ---- | --------------------------------------------- | ------------------------------------------------- |
| 1    | Triangle, altitudes, H, H′                    | Where does H′ lie as A moves?                     |
| 2    | and the circumcircle                          | (stays)                                           |
| 3    | same as 2                                     | Why? Which angles does the reflection make equal? |
| 4    | and ∠BHC, ∠BH′C                               | (stays)                                           |
| 5    | same as 4                                     | How is ∠BHC related to ∠BAC?                      |
| 6    | and ∠BAC, the two right angles, **∠BHC kept** | (stays)                                           |

Proposal 1 removed ∠BHC in the last step, exactly when the argument needs it. Its note: the
argument is for an acute triangle. If B or C becomes obtuse, the marked angles change roles.

**Handout.** In **PDF handout**, **Add all views** inserts one diagram per view with its framing
and its question as the caption. Views that only repeat a figure are joined. No notes.

## 10. How to run it

1. **One integration branch**, `present`, from `main`. One branch and worktree per lane. Lanes
   merge into `present`. Do not push to `main` or merge into it: it deploys itself. Never
   force-push.
2. Do **0**, then **A**, alone and reviewed. A fixes the types everyone else uses, so nothing else
   starts before it is merged into `present`.
3. Then **B, C and D** together, then **E, F and G** together.
4. **R** gets a fresh session that did not write any of it, with this file and the diff.

Shared files cause the conflicts, so they have one owner:

| File                                                                    | Owner                        |
| ----------------------------------------------------------------------- | ---------------------------- |
| `document.ts`, grammar, parser, printer, `packages/editor/src/present/` | A                            |
| `Board.tsx`, `gestures.ts`, `DrawTool.tsx`, `App.tsx`, `Header.tsx`     | B, then E                    |
| `ViewsPanel.tsx`, `SelectionBar.tsx`                                    | C                            |
| `ShareDialog.tsx`, `ExportDialog.tsx`, `report.ts`, `store.ts`          | D                            |
| `handout/`, `ExampleBrowser.tsx`, `examples/`                           | G                            |
| `SPEC.md`, `STATUS.md`, `CHANGELOG.md`, `test-count.txt`                | The integrating session only |

Lanes write their STATUS text in their final message. Reserved ADR numbers: **0282** model and
session, **0283** board, **0284** views panel, **0285** notes and recovery, **0286** teaching
tools, **0287** projector, **0288** lessons and handout, **0289** lane 0 if it needs one.

A full CI run on GitHub takes about 60 to 70 minutes and a new push to the same branch cancels
the one before. Run the targeted tests in the lane, and push `present` only at the end of each
round.

## 11. Acceptance

Each row is a browser test on the hosted build. The ones marked * also run on the single file,
and in Firefox and WebKit.

|     | Do                                                                                                        | Expect                                                                         |
| --- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1*  | Open a figure with undo history, a moved viewport and an unapplied draft. Present, drag, draw, step, exit | Editor, draft, viewport, selection and undo are as before. No write to storage |
| 2*  | The six views above: drag A at 1, go to 4, press R                                                        | The point is kept at each step. R restores it at 4                             |
| 3   | At 3, look for the angle marks. At 4, look for them again                                                 | Absent, then present. Same question at both                                    |
| 4   | Add a layer after the views, put a circle on it, Present                                                  | It appears at no step. The panel warns                                         |
| 5   | Drag A far up at 1, press Next                                                                            | A is inside the board                                                          |
| 6   | Read every pixel row, DOM node and accessible name of the board                                           | No view name, note, file name or claim                                         |
| 7   | Marker strings in notes. Make every output of section 6                                                   | Only the allowed ones contain them                                             |
| 8*  | Undo and redo each action of section 5                                                                    | One step each. Exact document after undo                                       |
| 9   | Save, reopen, Save As, reload, open offline                                                               | Questions, notes, framing and order are kept                                   |
| 10  | 1280 × 720, 1024 × 768, 3840 × 2160, 390 × 664, 200 % browser zoom                                        | Nothing cut off. Labels at least 24 px at 1280 × 720                           |
| 11  | Touch, pen, mouse, keyboard alone, clicker keys, held key                                                 | No stuck gesture. One press is one step                                        |
| 12  | Light and dark, reduced motion, screen reader names                                                       | Contrast at least 4.5 : 1 for text. The new question is announced              |
| 13* | Projector: refuse the popup, freeze, step, unfreeze, close it, reload it, exit while frozen               | No note or later step ever reaches the audience window                         |
| 14  | Present the 150-object stress figure and drag                                                             | Frames as in the editor's own budget test                                      |

Add screenshots of the board (light, dark, phone) and of the coach screen to the visual baselines,
taken from CI. Then `pnpm verify`, `pnpm build`, `pnpm e2e` and the internal build's flows, with
their real output in STATUS. A test that was not run is reported as not run.

**R tries to break it.** Give an answer away early. Lose or change an author's file. Show a note
to an audience. Leave the board stuck in front of a class. Report each finding with steps to
reproduce it. A finding needs a failing test before its fix.

## 12. Not now

Accounts, a server, phone remotes, student links, recording, handwriting recognition, branching
lessons, different styles per view, claim checking on the board.

## 13. For the maintainer

- STATUS marks ADR-0279 to ADR-0281 as awaiting your review, and `CLAUDE.md` forbids new work
  before that is settled. Accept them first, or say in the launch message that you do.
- Defaults chosen here that you may want to change: moved points are kept on Next, saved ink is
  hidden, the board starts in the page's theme, sharing leaves the notes out.
- Two checks no agent can do: a rehearsal with a real projector, and one lesson with students.
  Do the first before you merge lane F.
