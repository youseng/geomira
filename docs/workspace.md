# Workspace controls

Open **More actions → Documentation** or follow the link in **Help**. The
[manual](https://youseng.github.io/geomira/docs/) opens in another tab, keeping
your draft in the editor. Press `/` there to find a tool, function, center or contest
code. Try [inverting a whole figure](https://youseng.github.io/geomira/docs/inversion.html)
or [moving a construction from GeoGebra](https://youseng.github.io/geomira/docs/geogebra.html).
The [illustrated walkthroughs](https://youseng.github.io/geomira/guide.html) are also
available. The installed app keeps both offline. The single-file edition links to the website.

Choose **Contest Problems** beside the Geomira logo. It opens the **IMO Shortlist** (2006–2025) first. Use the collection menu to switch to **IMO** (1959–2026), **Lessons**, a regional or national paper, **Others** or **All examples**. Filter by year and number or search for a term like `excentre` or a code like `2025 G3`. Switch between **Diagram** and **Statement** to preview a problem. Click **Open example** or double-click a row. With a keyboard, use the arrows in the list and press Enter. The browser remembers your filters until you reload.

If the preview has a **Construction** menu, choose a different case or size before clicking **Open example**. The statement and source stay the same. Open **Write-up** to read how to move the selected drawing. For example, try **ISL 2015 G4 → Moving parallelogram**. The displayed circle now follows changes of the triangle while the side intersections exist. Reopen the browser to return to the standard drawing.

A **Guided lesson** button opens a separate teaching copy where one exists. Choose **Problem** to return to the paper. To browse teaching copies directly, choose **Lessons** and set the series, year and number. The same code looks up the question in the archive and the walkthrough in Lessons. [Try a contest lesson](present.md#teach-a-contest-problem).

Try `IGO 2025 E1` for the tilework or `EGMO2025P3` for an orthocentre problem. An exact contest code can switch the collection and clear conflicting filters. For IGO use E for Elementary, I for Intermediate or A for Advanced. The Free group uses the Advanced paper. Choose **Balkan MO** for the senior paper, **JBMO** for the junior paper.

Choose [Malaysia contests](https://youseng.github.io/geomira/#examples/malaysia) to browse four series together. Enter `MYTST 2025 P4`, `MSST 2025 P7`, `JOM 2026 P2` or `MAPMO 2025 P3` for a specific question. **APMO** alone opens the international competition.

For a selection test, enter the team year and the position in the complete paper. For example, [China TST 2017 P28](https://youseng.github.io/geomira/#examples/chinatst-2017-p28) is the fourth problem on the second day of Test 5. Its note and source link are in **Write-up**. Search for `USA TST` or `USA TSTST` to separate the two US collections. For CMO, search by the archive year. The row also gives the date of the competition. `CMO 2027` was held in November 2026.

Try [IMO 1960 P7](https://youseng.github.io/geomira/#examples/imo-1960-p7) to compare all three parts of a problem. **Write-up** keeps the wording of the paper. A short note below some questions describes the starting figure, adjustable points or extra layers. Click **Official IMO paper** to open the page where the problem starts.

A link to a [collection](https://youseng.github.io/geomira/#examples/igo-i) or [single question](https://youseng.github.io/geomira/#examples/igo-2025-e1) opens a preview. You can close it without changing your drawing. During **Present**, a new example link waits until you return to the editor.

The question opens in **Write-up**. For [problems with a checkable goal](examples-source.md#claims-in-the-examples), **Objects → Claims** shows the current result and **Text** contains the editable claim. On a phone, tap **Write-up** to read it. Edit the statement, add notes and save them with the construction. The source link opens the corresponding paper or booklet. Look for a warning about solutions before showing it to a class. [Diagrams, sources and notes on dragging](examples-source.md)

In the command bar, `A B C acute` creates an acute scalene triangle near the current figure. On an empty canvas it fits the current view. `A B C right` puts the right angle at A, and `A B C isosceles` makes AB and AC equal. Change the order of the letters to choose another vertex. Existing vertices keep their positions.

You can omit the name of a command-bar construction. For example, after creating triangle ABC, `circle(ABC)` creates `c_ABC`, `on(c_ABC)` creates D, `line AB` creates `l_AB`, and `mark_angle(B, A, C)` creates `angle_BAC`. The Text panel shows the assigned names for later constructions.

Long lines wrap in the script editor. Toggle **View → Settings → Wrap script lines** to switch to horizontal scrolling. Geomira remembers the setting in this browser.

Press Ctrl+K (⌘K on Mac) to focus **Find a tool**. Focus the empty field to see recent tools. Search by tool name, another name, identifier or construction operation
(for example **circumcentre**, **Lemoine point**, **altitude**, **X(8)**, **Nagel point**,
**perp** or **apply map**). A tool named by the query comes first, then other names and
initials, then words in the names. Each result shows the tool's icon, family, key, help and
its text form, such as `P = midpoint(A, B)`. A Kimberling centre found by its number or
name opens the Kimberling tool with that number filled in. A **recipe** (median, altitude,
Euler line, antipode, midline, medial and orthic triangles, Simson line, Miquel point) names
a construction that is not a tool. Choosing it chooses its first tool and shows its numbered
steps in a message until you close it. Arrow keys choose a result; Enter selects it;
Escape closes the list. Selection-first inputs work just as they do in the palette. Recent
tools reuse the same catalog. Turn on **More actions (⋯) → Discovery (beta)** to add
**Find facts** and **Find positions** to the **Discover** group. Search for either action by its full name.

## Present a figure

Open **Layers → Views** to add questions and private notes. Choose **Present** in the top bar or in the phone's **View** menu. Drag a point to try an idea, press **→** for the next view or **R** to restore the prepared drawing. [Try a lesson and see the board controls](present.md).

## Make your own tool

Draw the construction once. Select what the tool should make, then choose **Make a tool** in the bar beside it, or **+ Make a tool** under the palette.

Geomira works out what the tool asks for and lists its steps. Give it a name and check the picture. **Result** marks what appears when you use the tool; the other steps stay hidden. Choose **Ask for P instead** when you want to pick P each time, or choose a number under the steps to ask for that number. Then choose **Save tool**.

Your tool is now under **My tools**. Choose it and pick what it asks for, in order. A number has a field beside the prompt. You can also find it with **Find a tool**, or type it: `c = apollonius(A, B, 3)`.

Choose **My tools**, under the palette or in the **⋯** menu, to change or delete a tool. A change reaches every use in the open figure, and one undo takes it back. A tool saved in this browser is not in your other browsers, but a figure carries the tools it uses. When you open someone's figure, **Keep in my tools** saves its tool. To turn one use into ordinary objects, select it and choose **Expand to steps**.

### Start from an example

**My tools** ends with **Examples**: the circle of Apollonius, the medial and orthic triangles, the Simson line, the Miquel point and nested triangles. Choose **Add** to put one in your tools. **Change** then shows how it is made.

### Repeat steps, or cover a missing object

In the form, tick **Repeat** on a step to make it several times. Steps ticked one after another are repeated together. A name used again means the new object from then on, so `P = midpoint(P, B)` moves P halfway to B each time.

Choose **If it does not exist…** to say what to make instead. For example, `otherwise(diameter_circle(P, Q), l)` gives the line l when there is no circle.

### Share your tools

A shared figure already carries the tools it uses. To pass on tools without a figure, choose **Save my tools to a file** in **My tools**. The other person chooses **Add tools from a file…**, which also reads the tools of any saved figure. A tool with the same name as one of theirs is left out, and Geomira says so.

## Write a tool as text

A command is the text of a tool. Write it in the **Text** panel, above the lines that use it:

```text
command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end
```

The first line lists what the command asks for. The lines after it are ordinary definitions. Put `result` before each object the command gives. Then type `c = apollonius(A, B, 3)`, or `apollonius(A, B)` to use k = 2. The circle follows A and B when you drag them, and claims and exports work on it. `P = apollonius.P(A, B, 3)` shows one of the helper points.

To repeat steps, put them between `repeat 4` and `end`. Each `result` inside gives one object for each round:

```text
command nested(A, B, C)
  repeat 4
    D = midpoint(B, C)
    E = midpoint(C, A)
    F = midpoint(A, B)
    result t = polygon(D, E, F)
    A = D
    B = E
    C = F
  end
end
```

Saved files and shared links carry the commands of a figure. Change a line of the command and every use changes with it. [Every rule for commands](language.md#commands)

## Trace a point or a line

Choose **Conditions → Trace** or press `*`. Pick a dependent point, then the point that moves. If the moving point is free, also choose an independent path. **+ Target** or Shift-click adds another output to the same sweep. Pick a line to draw its envelope. You can also pick the objects in **Move** first, with the moving point last. **Draw trace** creates one named object per target in one undoable edit. Drawing leaves the moving point in place.

For example, open **IMO 2018 P1** and enter this in the command bar.

```text
X=midpoint(F,G); O=circumcenter(A,B,C); k=trace(X,D)
```

Choose **Trace → Explore → k**. The line fitted to the samples of X passes through O and is parallel to the bisector of ∠BAC in this figure. Click **Draw line** to construct the whole line, or **+ Claim** to record a suggested relation on the fit. The traced subset can be shorter than its fitted line. Both the recognition and clues are numerical.

For a line envelope, start in a blank document and try this construction. The red Simson line sweeps out a three-cusped curve and the midpoint follows a circle.

```text
A=(1,4); B=(-2,0); C=(5,0); abc=polygon(A,B,C)
w=circumcircle(A,B,C); P=on(w,3,1)
D=foot(P,B,C); E=foot(P,C,A); s=line(D,E) [color=red]; M=midpoint(A,P)
trace s,M by P
```

- Press `0` to fit the drawing. In **Trace**, choose a saved trace under **Explore**. Drag the slider or choose **Sweep** to preview the full motion. A complete sweep or **Escape** returns to the start. Choose **Pause** to keep a position, then **Undo** to go back. Click a stroke to recover a nearby configuration. If several positions are found, use the numbered buttons to try them.
- Click the **Trace** heading to fold the controls or the arrows to move them. Closing the tool keeps your constructions. In **Move**, select a trace to style, label, hide, delete or explore it again.
- A trace redraws when its inputs change. Use **Point on object** on the stroke or type `Q=on(k,1/4)` to put Q a quarter of the way through the source motion. The parameter follows the moving point, so it can fall in a gap.
- To intersect a fitted line with another line h, choose **Draw line** or type `l=trace_fit(k,"line")`, then use **Intersection** or `Q=intersect(h,l)`. The line can extend beyond the sampled path. It becomes undefined if the shape changes. The other choices are `"point"`, `"circle"`, `"ellipse"`, `"parabola"` and `"hyperbola"`.
- Use `l=trace_fit(k)` to follow any recognized shape. Give a selector such as `Q=intersect(h,l,near(A))` when a later edit could produce multiple intersections.
- A free point can follow an independent path while staying free. Try `trace X by P along segment(A,B)` or the definition `k=trace(X,P,segment(A,B))`.

Segments and arcs include both endpoints. A line spans parameters −2 to 3 in its defining direction and a ray spans four direction vectors. Use a segment to specify a different interval. For a moving segment or ray the envelope uses its full supporting line. A trace is sampled and can miss small components. Undefined positions, abrupt changes and poles may leave gaps. The `.geo` file saves the construction. Figure exports keep the visible strokes.

## Explore a drawing

Open **More actions** (⋯) and check **Discovery (beta)**. It starts off.
This switch enables both searches. They can miss useful relations or suggest routine ones.
The browser remembers your choice if it can save workspace settings. Sharing a drawing leaves
the recipient’s choice alone.

Turn the switch off to cancel both searches and clear their results and any position preview.
Your drawing, undo history, added claims and their current results stay the same.

Open **Objects → Claims**, even in a drawing without claims. Choose **What is special?** or enter `find` in the command bar. `discover` is another spelling. You can also use the palette or tool search. Searches start only when you ask. Moving a point or editing a claim will not start another search. You can cancel while the search runs. Look below the results for any limit the search reached. Expand **Not searched** to see why it skipped certain kinds of relations. **Search limits** gives the scope of the run.

Start at the top for relations the search could not explain. Longer derivations and new circles, alignments or pairs of parallel lines obtained from angles come next. See [what the finder searches for](discovery.md), including all the angle and length values it tries. An equality card can lead with just the new links. Expand its claim count to read the entire class.

Look for **Configuration** beside a recognized point or a name such as **Nine-point circle**, **Reim’s theorem** or **Radical axis**. Expand a group to see the checked statements and their derivations. Routine consequences, such as opposite angles of a cyclic quadrilateral adding to 180°, stay out of the main list. To inspect shorter steps and their reasons, expand the hidden entries or use **Filter hidden entries** when it appears.

Use Tab to reach a result or disclosure. Enter opens a group or activates the focused button. After 20 seconds the app asks the search to stop. Check the limits for a partial search, even if the list is empty. Expand **Ranking incomplete** to see checked facts that still need comparison with the construction and earlier findings. Some can be routine.

Hover over a finding or focus it to highlight the objects. The checks concern this drawing and nearby samples. A change of branch or a different placement can change the result. Use **Add as claim** to keep a finding. A class adds all its claims together. Undo reverses that edit.

Choose **Special positions** or enter `hunt` to look for placements with additional relations. The shortlist counts candidates. Only confirmed positions appear as results. **View** previews a position without changing the original. Close the view to return. Editing the construction, claims or assumptions makes existing results stale. Style edits keep them available.

## Claims and Move

In a contest example with recorded Move commands, open **See conditions** if the
drawing says **Conditions no longer hold**. **Snap back** restores the last valid
positions of the affected inputs in one action. Undo returns to your experiment.
After reopening a moved file, the original example can supply these positions.
Keep the example caption and Move comments in Text to preserve this check. A new
claim you add still reports its own result. The check covers the recorded conditions.
Check the other hypotheses, such as the order of points, against the statement.

Type `claim angle ABC = angle DEF` for matching arcs, `claim ∠ABC = 60°` for a fixed angle, `claim AB = CD` for matching ticks, or `claim ABCD cyclic` for a dashed circle. Entering a claim shows its statement and current result for three seconds. **Objects → Claims** keeps each statement and its **True**, **False** or **Undefined** result available for the current figure. Undefined results include a reason. Each claim has its own timer. Its message returns when its result changes, including during a drag. Opening a saved figure restores its marks quietly. A false claim keeps its marks so you can see how the geometry differs. An undefined result can occur when a needed point or angle degenerates. The marks follow the construction through dragging and reopening and appear in figure exports.

To adjust a free point, choose **Conditions → Move such that** or search for **snap point**. Enter one condition, then use **Add condition** for up to four in total. Use **×** to remove a row. In the command bar, join conditions with `and`. Try this in **IMO 2026 P2** after dragging K a short distance.

```text
Move K such that angle KBA = angle ACL and angle LBK = angle LNC and angle LCK = angle BMK
```

To put a point on a line, set its distance from the line to zero. For example, in **ISL 2007 G4**, drag F a little, then run the following command. Choose the crossing between D and C. The distance condition uses the whole line, including the extensions of the side.

```text
Move F such that dist(F, line(D, C)) = 0 and E on w
```

Choose **Plot conditions** in the dialog. The construction fades while each locus takes the colour and line pattern beside its condition. Minimize the legend if it covers the crossing. A condition that already holds throughout the view may have no curve to draw, as with the first angle above. Geomira still checks it when you snap.

Click or drag near a curve or crossing, then choose **Snap point**. The numerical search covers the visible area and can miss positions. Geomira checks all conditions on the rebuilt figure, reports each error and saves the coordinates as one undoable edit. Dragging the point later can change the measurements.

The palette has twenty buttons, each for a family of related tools: Move, Point, Intersection,
Midpoint, Segment, Line, Perpendicular, Foot, Angle bisector, Circle, Triangle centers, Triangle
circles, Tangent, Transform, Inversion, Conic, Projective, Conditions, Marks and Measure. A button
shows the tool you last used in its family, and a click starts it. For the others, rest
the mouse on the button: its menu opens, and one click takes a tool from it. It opens sooner on the
small arrow at the right edge and closes when the mouse leaves. A click on the arrow, a second
click on the button or a right click keeps the menu open. Hover over a tool there for its card.
On a touch screen tap the button again or hold it. The menu shows each tool's icon, name and key.
The buttons keep their place while you work, and this browser remembers what each one shows.

Tab enters the palette once, at its last focused button. Up/Down move within the desktop toolbar
and Right opens a menu; on a phone Left/Right follow the strip and Up opens it. Home/End go to the
ends. In a menu use Up/Down and Enter, and Escape to leave. Native text-field arrows continue to
edit text.

In **Conic**, use **Ellipse** (`)`) or **Hyperbola** (`>`) with two foci and a through point.
**Parabola** (`<`) takes a focus and the supporting line of its directrix in either order.
**Focus** (`&`) selects the defining points or constructs the finite foci in one edit.
**Arc midpoint** (`|`) is in **Circle**. Pick one circular arc or pick a circle with two endpoints for the
shorter arc. For a diameter or to choose the longer arc, use **Arc (3 points)** first or
enter `arc_midpoint(c,A,B,P)` to specify the arc through P. See the
[curve examples](https://youseng.github.io/geomira/docs/circles.html).

Messages about the figure (a refused pick, information) float over the top of the canvas
and close by themselves after about 3 seconds, longer for a long message. Move the pointer
over one, or focus it, to keep it open. Errors, messages that list lines of text, recipe
steps and a refused name in Properties stay until you close them. Messages that need an
action, such as recovery, an update or an internal error, stay above the workspace.

Rest the pointer on a tool, or move the keyboard focus to it, to see its **tool card**: what
it builds, its key and family, what to pick in order and its text form. In a menu, right-click a
tool, press Shift+F10 or hold it on a touch screen to keep the card open. Move, Midpoint and Foot
have no menu, so do the same on their buttons. **Use tool** chooses it,
and **Pin to quick bar** keeps it in the **Quick bar** above the palette (at the start of
the strip on a phone). The empty **Find a tool** field lists the tools you used recently. Escape or a press elsewhere
closes the card.

While a tool waits for a line, circle, conic or polygon side, the canvas rings the objects
that pick can take, so a wrong tool shows at once. With Move and a selection, the selection
bar offers the tools that build from exactly the selected objects (**Build**). Hover one to
preview its result, and click it to build it in one undoable step; Move and the selection
stay.

With **Move**, the selection bar appears beside what you select. It sets the colour and line
style of every selected object, hides or deletes them, and opens **Properties** for a single one.
**Use in…** starts a tool with the selection as its first picks. On a phone the bar is under the
drawing.

**Objects** lists each object on one line, with its shape and colour. A cross of arrows marks an
object that you can drag. Rest the pointer on a row to ring the object and the ones it is built
from. With eight or more objects, use **Find an object** to search by name, kind or definition.

Choose **Show names** at the bottom of the palette to see each tool's name beside its icon. The tool
card shows where to click on a small example and what appears.

When a new point lands outside the canvas, the drawing is fitted. After you zoom or pan, the view
stays where you put it until you choose **Fit**. If you undo the point, the earlier view comes back.

If your system uses dark mode, the page and the canvas are dark too. To choose yourself, open
**View → Settings → Theme** and pick **Light** or **Dark**. **System** follows your device again.
Geomira remembers the choice in this browser. On the dark canvas colours are lightened so they
stay readable. Files, links and exports keep the original colours.

Use the sidebar icon beside **View** to open or close **Figure panels** on a desktop or tablet. A tablet starts with the panels closed. The button reopens the last-used tab. **Hide panels** and **View → Show panels** also control the sidebar.
Drag its left edge or focus the **Resize panels** separator and use arrow keys, Home or End.
The width is constrained to preserve drawing space. Collapse and resize preserve text drafts
and do not add geometry undo entries.

The top bar goes from your work to its output: the file and its save state, undo and redo, **Find a
tool**, then **Contest Problems**, **View** and the panels, then **Share**, **Export** and more actions.

On phones, a tab opens a panel that slides up under the drawing. **Expand panel** and **Compact
panel** change its editing space. The figure stays above it. Use **Hide panels** to return to drawing. At short heights, **View → Show all tools** reveals
the complete palette. Source and exposed drawing space each retain at least 120 pixels;
**Editor help** expands shortcut/formatting details. Native keyboard behavior depends on
the actual browser/device.

**View → Pan canvas** drags the view, including over points; switch it off to resume construction and Move.
The existing gestures remain: left-drag empty canvas in Move to box-select, right/middle-drag
to pan, touch pan/pinch, wheel zoom, Escape to cancel picks, and 0 to fit. Select one object
and choose **Properties**, or continue using right-click/long-press to edit its style/name.
The status line shows the current tool, picked names and expected next input.

The dismissible **Getting started** guide offers points, a starter triangle, search, Move, text and export.
It never replaces existing geometry or unapplied text. Starting an action clears the guide
from the canvas. The document title opens File. The save status opens Recovery. **View** includes
Pan canvas, Show panels, Getting started and Settings. **More actions** (⋯) contains
help, reference links and diagnostic tools. **Contest Problems** and **Export** open directly from the toolbar.

Panel layout, recent and pinned tools and guide dismissal are best-effort preferences in this browser.
They are separate from saved constructions, downloads and geometry history. If preference
storage is unavailable, the controls still work during the session. Use File actions and
the persistent local save/recovery state for document protection.

Zoom out, Zoom in and Fit are at the right end of the status strip below the drawing. Tool actions
are in the same strip, and so is the selection bar when there is no free place beside the selection. Long warnings and update/recovery actions appear in a
separate page section with their full messages. Header menus open below their trigger or the compact header; use the same menu button to close them. Explicit tool choices and
successful command-bar actions dismiss the first-use guide.
