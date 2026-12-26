# Make your own tools

Turn a construction you use repeatedly into a tool. You can pick its inputs from the drawing, call it from Text, or send a file that carries the definition with it.

[Open the circle of Apollonius](example:guide/ratio). Move X and compare XA with XB. For a fixed positive k different from 1, the points with XA = k·XB form a circle whose diameter joins the two division points of AB.

## Build from the drawing

1. Make the construction once. Select the object or objects you want the tool to produce. Choose **Make a tool** beside the selection or **+ Make a tool** above the palette.
2. Review **It asks for**. These inputs become the prompts shown when someone uses your tool. Choose **Ask for P instead** to replace a construction step by a user-supplied point. Promote a number to an input if you want to vary it.
3. In **It makes**, mark each output as **Result**. The remaining steps are helpers. Use the preview to check which objects will be visible. Give the tool a name and a short description.
4. Choose **Save tool**. Select it under **My tools** or search for its name. Pick the inputs in order. A number has a field beside the prompt.

![Apollonius tool editor with inputs A, B and k and two division points followed by the result circle](../manual/maker.png 'The default k is 2. P and Q are internal steps. Only c is marked Result.')

## Read or write the definition

Open **⋯ → My tools**, choose **Change** on the example tool and switch between **Form** and **Text**. To start from scratch, choose **Start with an empty form**. A definition can also go at the top of a figure’s Text, before any use.

```geo
command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end
```

- `d = apollonius(A, B, 3)` uses a ratio of 3. `apollonius(A, B)` uses the default 2.
- `R = apollonius.P(A, B, 3)` exposes the internal division point. Selecting a result and choosing **Expand to steps** replaces that use with ordinary construction steps.
- With several results, one name takes the first. For a tool returning D, E and F in that order, use `D, E, F = medial(A, B, C)`. With no explicit **Result**, the last step supplies it.

The short definition above fails for k = 1 because Q divides by zero. Geometrically the locus becomes the perpendicular bisector of AB. Compare the **Circle of Apollonius** under **Examples**, which handles that case. In a fresh drawing use a distinct name if you want to keep both versions.

## Handle exceptions and repeat steps

Choose **If it does not exist…** to supply a fallback. In the short definition, for positive k and distinct endpoints, replace the last step with `result c = otherwise(diameter_circle(P, Q), perp_bisector(A, B))`. If a later step expects a circle, check what it should do when it gets a line instead.

Tick **Repeat** on consecutive steps to run them as a group. In this example, each pass makes a new medial triangle. Each reassignment reads the previous value of its name.

```geo
command nested(A, B, C)
  repeat 3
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

On the [starter triangle](example:manual/triangle), add the definition before the drawing and enter `r, s, t = nested(A, B, C)`. `P = nested.F_2(A, B, C)` exposes F in the second round. A repeat cannot contain another repeat.

## Keep a library

![My tools lists the Apollonius construction in this figure and built-in examples below](../manual/my-tools.png 'Keep in my tools copies a tool from a figure to the library in this browser.')

**My tools** lists tools in the figure and in this browser. **Change** updates the uses in the open drawing. One Undo takes back that drawing edit. Use **Keep in my tools** for a tool received in a file. The **Examples** collection includes the medial and orthic triangles, Simson line, Miquel point and nested triangles. Choose **Add** to keep one. Use **Change** to inspect its steps.

Choose **Save my tools to a file** to back up the library. **Add tools from a file…** also accepts a saved figure. Existing names are skipped and reported. A shared figure carries the tools it uses. A library stays local to the browser until you transfer it.

## Delete a tool

Open **⋯ → My tools**. On the row you want, click the small **×** beside **Change**. The × in the top corner closes the dialog.

![The ratio_circle row with a small × after Change](../manual/delete-tool.png 'Use the × on the same row as the tool name.')

Confirm with **Delete** followed by the tool name. This removes the browser’s copy. Drawings that use the tool keep their own definition, so a row may still say **In this figure only**.

![The confirmation button reads Delete ratio_circle and the figure keeps its copy](../manual/confirm-delete.png 'Check the name on the button before confirming.')

To remove it from the open drawing as well, first select a result in **Objects** and choose **Expand to steps**. Repeat for each use you want to keep. Once no other object or command calls the tool, delete its block from `command` through the matching `end` in **Text**. Check that the figure still matches your drawing.

## Limits

Inputs can be points, lines, circles, conics, polygons and numbers. A step can use built-in tools and earlier commands. Supply draggable points as inputs. A command cannot create free points or gliders, call itself, or use a later definition.

A command has at most 12 inputs, 200 steps and 2,000 constructions after expansion. A figure can contain up to 200 commands. See [Command syntax](language.html#commands) for defaults, helper names and error handling.
