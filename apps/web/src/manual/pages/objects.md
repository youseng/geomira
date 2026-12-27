# Objects, labels and styles

The **Objects** panel doubles as a list of dependencies and a way to pick exactly the object you mean. Try the controls on the [Nagel line](example:manual/nagel), where several points share a short part of the same line.

## Read and select a definition

Each row shows the object’s color, name and definition. A move symbol identifies draggable inputs. Hover a row to locate the object and its inputs on the canvas. In a long list, type in **Find an object** to narrow the results. Claims and measurements appear above the layers.

- In **Move**, click a name or a canvas object to select it. Shift-click or Ctrl-click toggles one member of the selection. Drag a rectangle on empty space to gather objects fully inside it. **Ctrl+A** selects the drawn objects.
- If a tool is waiting, click a name to supply the next input. This also works for a map, a point at infinity or two nearly coincident objects.
- If two dots are close, aim for the center of the one you want. If two movable points coincide, select one by name in **Objects** before dragging. You can drag a vertex away from a coincident foot without hiding the foot first.
- An **Undefined** row gives a reason. A drawable object can also lie outside the frame or be too large for the current zoom. See [Troubleshooting](troubleshooting.html).

![A vertex selected in the drawing with a floating action bar and its highlighted definition in Objects](../manual/style.png 'The bar moves to the edge of the drawing if there is too little room by the selection.')

## Select first and build

Select A, B and C in sequence, then choose **Circumcenter**. The center appears immediately. With only A and B selected, the tool asks for another input. The order matters for tools such as **Ray** and **Excenter**. Use **Build** to preview and create a compatible result in one step, keeping the selection. **Use in…** starts a tool with your selection as its first picks. Press **Escape** to clear an unfinished pick sequence.

## Change the appearance

Open **Properties** from the selection bar, right-click a drawing or row, or long-press it. The options depend on the object. Change the color, point size or line width, opacity and label. **More** contains the line dash, drawing order z, label angle and distance, **No image in derived layers** and the decimal setting for measurements where applicable.

![Expanded properties for A with name, color, opacity, label placement and image settings](../manual/properties.png 'An empty label angle lets Geomira place the label. No image keeps this object out of derived layers.')

Changes appear immediately. One undo reverses a change to one control. Closing the card keeps applied changes. Use **Reset** for the object’s style defaults. The selection bar can apply common changes to several objects in a single undo step.

## Rename or relabel

Change **Name** and confirm **Rename** or press **Enter** to change the identifier used by the construction. The card explains invalid or occupied names. Managed image names follow the source and layer suffix. Use **Label** to show a different caption while keeping the same identifier. Switch **show** off to suppress just the caption.

To move a label by hand, use Move and start the drag on the letters, clear of the point. For precise placement, set **Label angle** in degrees and **Label distance** in pixels. A text equivalent is `P = (2, 3) [color=blue, label_angle=90, label_dist=18]`. See the [attribute list](language.html#attributes).

## Hide, move or delete

Use an eye in **Objects** to toggle that row. **Hide** on the selection bar keeps the definitions, so dependent objects can still use them. If a whole group is missing, check its [layer](layers.html), visibility and opacity. If it cannot be edited, check the lock.

Use the selection bar to transfer objects to a layer or reveal them in a [later view](layers.html). Select constructed results for **Make a tool**. Select a custom tool result for **Expand to steps**.

**Delete** or **Backspace** removes selected objects and the constructions that depend on them. Check the dependent objects first. Use Undo to restore a mistaken removal.
