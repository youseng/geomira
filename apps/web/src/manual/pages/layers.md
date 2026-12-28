# Layers and views

A layer groups objects. A view records which layers the audience sees and how the figure is framed. Move one point in the drawing and every view uses its new position.

[Open a two-view inversion](example:guide/lesson). In **Layers**, choose **predict**, then **reveal**. In the second view the blue circle through O has a straight line as its image. Move B and switch back and forth.

## Build in the right layer

The **dot** marks the active layer. The **checkbox** beside the name controls visibility. Check both before building an auxiliary line.

1. Enter `aux` in the name field and press **New layer**. It becomes active.
2. Build the auxiliary objects. To include an existing object, select it with Move. Use the destination layer’s move control to transfer the selection.
3. Clear the visibility checkbox on `aux`. Its objects still participate in calculations. Select the dot on **main** to resume drawing there.

Rename a layer by editing its name and pressing **Enter** or leaving the field. **Escape** cancels the edit. Lock a layer to prevent accidental changes from the canvas and controls. The file is still editable in Text. Removing an ordinary layer moves its contents to main. Undo restores the layer.

![Layers panel and saved views on an inversion example](../manual/lesson-layers.png 'The dot chooses where new objects go. Visibility and locking are separate switches.')

## Keep an image attached

Choose [Layer from transform](inversion.html) to make the images follow the objects in another layer. Change the source or the transform to change the image. An image can also be an input to a new construction. For example, M in the two-view drawing depends on B* and C*.

![The Layers panel with main and image visible and a note recording the map f](../manual/derived.png 'The image layer records its source and map. M is an extra construction in that layer.')

- Points at the same location on different visible layers share a label in drawing order. With **A/B/C**, hide the middle layer to see **A/C**. Drag B away and its label separates. A single point assigned to several layers appears only once.
- A fixed point and its image can read `A/A*` with one dot. The first visible label sets the color and position. Drag the label to change its offset. Choose individual objects by name in **Objects**. Try [three layers of inversion](inversion.html#read-shared-point-labels).
- Labelled lines, circles, segments, rays, arcs, conics, polygons and marks also share names across visible layers when the whole shapes coincide. Two circles that touch keep separate labels, as do a segment and its full line. Sampled traces must match at every sample and gap.
- To leave an object out of image rules, use **No image** in its properties. To exclude it from just one rule, add `[exclude=X,Y]` to that declaration in Text.
- Use a distinct suffix if another layer already owns a starred name. To apply two maps in stages, use the first image layer as the source of the second. A rule cannot depend on its own result.

To hide the image of Q while keeping a midpoint built from it, use the eye beside `Q*` in **Objects**. **No image** removes the image itself. Moving Q out of the source layer or removing the derived layer can have the same effect. Review the affected objects and claims before confirming. Cancel keeps them all. If you already confirmed, choose **Undo**. Recreating the image alone cannot restore its old style or the missing midpoint.

For finer control in [Text](commands.html), a declaration such as `@layer aux [opacity=0.5] [order=2]` sets the layer’s opacity and drawing order. A definition can specify `[layers=main,aux]`. Use **Layers** to check membership when hiding a layer leaves an object visible.

## Save a reveal

Show the givens, type a name and choose **Save view**. Show the auxiliary layer and save a second view. Open a row to edit it. Drag the row or use its arrows to change the order. Rename, duplicate or delete a view with the controls on its row. Deleting a view keeps the underlying drawing.

To postpone a few objects, select them and choose **Show from view…**. Pick the first view where they should appear. Check earlier views for other objects that give away the result. Newly added layers start hidden in older views.

![View editor showing visibility, framing and question controls](../manual/view-framing.png 'Use this framing records the region you are looking at. A view can have its own question.')

## Frame the question

1. Pan and zoom until all the relevant points and their labels fit. Choose **Use this framing**.
2. Write the **Question**. Use **Keep previous question** when only the drawing changes. Turn it off and leave the field empty to clear the question.
3. If the answer is already on screen, **Ask first** inserts the question on the preceding drawing. **Duplicate** lets you ask another question without changing the visible objects.
4. Add a private note for yourself. Check the preview and any warnings. A moving point can trace a hidden answer circle even when the circle itself is hidden.

Open the view you want to begin with and choose [Present](present.html). To use the same sequence on paper, see [PDF handouts](pdf.html).
