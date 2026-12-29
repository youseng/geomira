# Present a figure

Choose **Present** beside **View**. On a phone, open **View → Present**. You can teach
with any figure. A figure without saved views gives you one drawing to explore.

## Teach a ready-made lesson

1. Open **Contest Problems**. Under **Collection**, choose **Lessons**. Select
   **Reflection of the orthocentre** and choose **Present**. Your work stays open in the editor.
2. Invite a prediction about H′. Move A a little, then press **→** to show the circumcircle.
   Keep moving A as the class checks its prediction.
3. Go forward again. The question changes and the figure stays still. Pause for an answer
   before revealing the angles. Continue through the last two views with the triangle acute.
4. To finish, choose **⋯ → Exit**. After you stop sharing the screen, choose **Return to editor**.

You can also teach the nine-point circle, Euler line, Simson line, Miquel point
or radical axes. To edit or print a lesson, use **Open example** instead of **Present**.

## Teach a contest problem

1. Open [IMO 2022 P4](https://youseng.github.io/geomira/#examples/imo-2022-p4).
   Read the statement and leave time for a first idea.
2. Choose **Guided lesson** and **Present**. Invite the class to find two triangles
   with equal sides. Ask someone else to name the vertices in corresponding order.
3. Press **→** to use that congruence. Ask which rays point in opposite directions
   before revealing the next step. The board shows the question and diagram.
4. To rehearse, use **Open example** and inspect **Layers → Views**. Each step has a
   private note with the argument, a check or a follow-up question. For homework,
   use **Problem** to get the original question. A lesson file includes its notes.

[Browse Lessons](https://youseng.github.io/geomira/#examples/lesson) by series, year
and problem number. The six introductory files are under **Foundations**. The
[problem sources](examples-source.md#teaching-copies) list coverage and conventions.

To plan a warm-up, [open the Isfahan mosaic](https://youseng.github.io/geomira/#examples/walk-igo-2025-e1).
Let the class point out the two unknown angles before isolating the tiles
around them. Use **Problem** to return to the original panel. In the
[IGO series](https://youseng.github.io/geomira/#examples/lesson-igo), the
letters **E**, **I** and **A** distinguish three papers with overlapping numbers.

For a short exercise in choosing an auxiliary line, open
[IGO 2026 Advanced P1](https://youseng.github.io/geomira/#examples/walk-igo-2026-a1).
Pause at the equality BK = BC. Let the class predict the foot of a
perpendicular before showing the next view. The series menu follows
the contest order. **Problem** returns to the same level and year.

To practise checking assumptions, preview the
[examples with exceptional configurations](regional-lesson-notes.md)
privately. Decide whether to give the class a hint about symmetry,
parallel lines or coincident circles before it sees the special case.

In [Vietnam TST 2018 P1](https://youseng.github.io/geomira/#examples/walk-vntst-2018-p1),
ask half the class to double the Euler circle from A and the other half
to find its centre after doubling. Have the groups compare the two ways
of locating the image of D. For part (b), ask which steps still need
the condition from part (a). The [coach notes](asia-lesson-notes.md)
include an allowed position of P where three requested intersections
disappear. Try that position after the class has handled the general case.

## Try a two-view lesson

Open a new drawing, paste this into **Text** and apply it. The first view asks the
question while the segment is still unmarked.

```text
@version 1
@layer answer [visible=false]
@view predict [layers=main,-answer] [ask="Which point on AB is equally far from A and B?"] [note="Ask for a prediction, then drag B."]
@view reveal [layers=main,answer]
A = (-3, 0)
B = (3, 0)
s = segment(A, B)
M = midpoint(A, B) [layers=answer]
```

1. Choose **Present**. Ask a student to point to their prediction.
2. Drag B with **Move**. Press **→** to reveal M. The question stays on screen and
   B stays where you moved it.
3. Press **R** to restore B. You are still on the second view.
4. Choose **⋯ → Exit**. The screen goes blank. Stop mirroring before choosing
   **Return to editor**. Choose **Back to the board** to continue instead.

The saved drawing, text draft, selection and undo history stay in the editor. If
there is an unapplied draft, Geomira asks before using the last valid drawing.
You can keep teaching in the window if the browser declines full screen.

## Prepare your own sequence

- In **Layers → Views**, use **Save view** for each drawing you want to show. Click
  a row to see that view. Drag a row or use its up and down buttons to reorder it.
  Changes apply immediately. Undo takes back one action or one visit to a text field.
- Type the prompt in **Question**. **Keep previous question** carries the prompt
  across a reveal. To remove it, turn that switch off and leave the field empty.
  Use **Duplicate** to ask a different question on the same drawing.
- Already wrote a question on the answer view? **Ask first** puts it on a copy of
  the preceding drawing and leaves the answer just after it.
- Select the objects that give the answer away. Choose **Show from view…** and the
  first view where they belong. You can also switch individual layers on or off
  in a view. New layers stay hidden in older views until you include them.
- Check the warnings. For instance, dragging a point on a hidden circle can reveal
  the circle. Hide that point too if its path would spoil the question.
- Pan and zoom, then choose **Use this framing** to save the region you want on
  screen. Open the starting view before choosing **Present**.

## At the board

| What you want                                | Key or control               |
| -------------------------------------------- | ---------------------------- |
| Next view                                    | →, Page Down, Space or Enter |
| Previous view                                | ←, Page Up or Shift+Space    |
| First or last view                           | Home or End                  |
| Jump to a view                               | Click the view count         |
| Restore the view's framing                   | 0                            |
| Restore the original points and framing here | R                            |
| Blank or resume                              | B or .                       |
| Cancel a gesture or return to Move           | Escape                       |

**⋯** also has **Theme**, **Text size**, **Show saved drawing** and **Full screen**.
The board remembers its own theme. Saved drawing starts hidden because it would
otherwise appear over every view. Leaving browser full screen keeps the board up.

## Try an idea on the board

- Open **⋯ → Parameters** to change a free number on a visible layer. Drag its
  slider or type a decimal or fraction and press **Enter**. Each reset arrow
  restores the value from the start of Present. Moving between views keeps
  the new value. Leaving Present discards it.
- In [EGMO 2017 P1](https://youseng.github.io/geomira/#examples/walk-egmo-2017-p1),
  try 45° for θ. The line misses both segments, so Q, R and N disappear.
  A value can be inside the parameter range and still make the construction
  impossible. Reset θ to 15° to bring the points back. **Layers → Views**
  warns about missing objects in the editor. When using a projector, the
  private screen explains which objects are missing from the current view.

- **Move** (V) drags points. Switch on **⋯ → Ghost** to compare positions before and
  after a drag. The previous figure appears in thin grey lines without labels.
- **Pen** (P) draws in red, blue or green. A tap leaves a dot. **Undo drawing**
  or Ctrl+Z removes the last stroke. Ink follows the figure when you pan or zoom.
- **Laser** (L) points as you move the mouse or hold a finger or stylus down.
- **Focus** (F) keeps the objects you tap at full strength. Tap one again to release it.
  The rest of the drawing fades to 20% until you release the last object.

On a small screen, open **⋯** for the tools. A new view clears the pen, pointer
and focus. **Reset** also clears the comparison. To keep marks in the file, use
**Draw** in the editor before the lesson and turn on **Show saved drawing**.

## Use a second screen

1. Set the computer to **extend** the desktop and verify the class cannot see your laptop.
   If the screens are mirrored, stay on the ordinary board.
2. In **⋯**, choose **Projector**. Allow pop-ups for Geomira if necessary. Move the new
   window to the audience display. It should show only a placement instruction.
   Double-click inside it to request full screen.
3. Check the displays again before you choose **Show on projector** on the laptop.
   The class gets the drawing and question. Your private screen adds a note, the next
   drawing, the view list and elapsed time.
4. Use **Freeze** before testing a construction or reading ahead. **Frozen** means the
   audience still sees the earlier view. **Unfreeze** sends only the current frame.
   **B** blanks the audience even when frozen. Returning restores the held view.
5. If the audience window closes or reloads, **Disconnected** hides the private panel.
   Use **Reconnect** and check the displays again, or **Continue on this screen**.
   **⋯ → Stop projector** returns to a single board.

## Print the views

Open the drawing in the editor. Choose **Export → PDF handout… → Add all views**.
Review the pages before printing. Consecutive matching diagrams share a caption with
their distinct questions in order, so the six reflection views make four diagrams.
The handout includes the reveals. Private notes stay out of the handout.

## Keep your notes private

Write reminders in **Private note**. The editor, the raw **Text** panel, author
`.geo` saves, draft backups and local recovery can contain those notes. Keep them
off a mirrored screen. **Export → Share .geo file** omits them unless you turn on
**Include private notes**. Links, exported PNGs and debug reports omit the notes.
Sharing the figure still gives the recipient the construction and all its views.

If a damaged file leaves out a view, download the original text from the recovery
notice before editing the partial copy. See [document recovery](persistence.md).
