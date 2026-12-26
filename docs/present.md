# Present a figure

Choose **Present** beside **View**. On a phone, open **View → Present**. You can teach
with any figure. A figure without saved views gives you one drawing to explore.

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

## Keep your notes private

Write reminders in **Private note**. The editor, the raw **Text** panel, author
`.geo` saves, draft backups and local recovery can contain those notes. Keep them
off a mirrored screen. **Export → Share .geo file** omits them unless you turn on
**Include private notes**. Links, exported PNGs and debug reports omit the notes.
Sharing the figure still gives the recipient the construction and all its views.

If a damaged file leaves out a view, download the original text from the recovery
notice before editing the partial copy. See [document recovery](persistence.md).
