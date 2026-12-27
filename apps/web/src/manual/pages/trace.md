# Trace a locus or envelope

Trace samples a construction while one point travels. Choose a point as the target for a locus, or a moving line for an envelope. You can recover the position that drew a particular part of the curve.

[Open the moving chord](example:manual/trace). P is on the circle of center O and radius 4. The perpendicular bisector of FP cuts OP at X. Before fitting the blue curve, predict its foci.

## Follow a point

1. Choose **Conditions → Trace** or press `*`. Pick the output X, then the moving point P. A glider already has a path. For a free point, choose an independent path as well.
2. Choose **+ Target** or Shift-click to track another output. With **Move** you can preselect several targets and the moving point last.
3. Choose **Draw trace**. Each target gets a named trace. P stays where it was. One Undo removes all traces from that sweep.
4. Select the trace under **Explore**. In the example, `k = trace(X, P)` is already in the file, so start here.

![Objects lists the trace beside the blue locus of X for a moving point P](../manual/trace.png 'The source is P. The target is X. O and F stay fixed during this sweep.')

Since X lies on the perpendicular bisector, XF = XP. X is between O and P, so OX + XF = OX + XP = 4. This is an ellipse with foci O and F. Move F beyond the circle to see why the segment restriction matters.

## Recover a configuration

Drag the slider or choose **Sweep**. A full sweep returns to the start. **Escape** cancels. Choose **Pause** to keep a configuration and Undo to go back. Click the trace to recover a nearby position. Numbered choices appear when more than one source position leads there.

To put a point on the traced path use **Point on object** or `Q = on(k, 1/4)`. The fraction measures progress along the source motion. It can land in a gap where the target is undefined. The point need not be a quarter of the way around the drawn curve by distance.

Click the **Trace** heading to fold the controls. Use the arrows to move the panel. Closing the tool leaves the trace in the drawing. Select it with **Move** to style, hide, delete or explore it again.

## Construct the fitted curve

![Explore reports a likely ellipse and offers to draw the fitted curve](../manual/explore.png 'The fit gives a numerical candidate. The equal distances in this example explain its shape.')

Choose **Draw ellipse** for a complete curve, or use `e = trace_fit(k, "ellipse")`. You can intersect the result with a line or use a suggested relation with **+ Claim**. A fitted line or conic may extend well beyond the visible trace.

The available fits are `"point"`, `"line"`, `"circle"`, `"ellipse"`, `"parabola"` and `"hyperbola"`. Specifying a kind makes the fit undefined when the samples no longer match it. `trace_fit(k)` follows the recognized kind. Use a [branch selector](intersections.html) for a later intersection that could acquire a second solution.

## Sweep a line

Start a new document. Paste these lines below any metadata in **Text**. The Simson line sweeps out a three-cusped envelope. M traces a circle in the same sweep.

```geo
A = (1, 4)
B = (-2, 0)
C = (5, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C)
P = on(w, 3, 1)
D = foot(P, B, C)
E = foot(P, C, A)
s = line(D, E) [color=red]
M = midpoint(A, P)
```

Apply the text and enter `trace s,M by P` in the command bar. Press **0** to fit. For a moving ray or segment, the envelope uses the entire supporting line.

## Control the interval

For a free point P, `trace X by P along segment(A,B)` uses an independent segment and leaves P free. Equivalently define `k = trace(X,P,segment(A,B))`. A segment or arc includes both endpoints. A ray runs for four direction vectors. The default line interval is −2 to 3 in its parameter. Choose a segment to control the range precisely.

A trace is sampled. It can miss small components or a narrow break. Compare a fit with the original construction at several recovered positions. For a second calculation, [trace the midpoint in IMO 2018 P1](../guide.html#trace).
