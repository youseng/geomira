# Find facts and special positions

Use **What is special?** to look for relations that survive small changes in the drawing. Use **Special positions** to explore what becomes true at a particular placement of the free inputs.

[Open the Euler line example](example:manual/euler). The drawing has O, G, H and the midpoint M of BC. No line has been drawn through the three centers. Try predicting which ratios the finder will report.

## Enable the searches

Open **More actions** (⋯) and turn on **Discovery (beta)**. Your browser remembers the setting when it can save preferences. Each search runs on request. Moving points leaves the next search up to you.

![The three-dot menu with Discovery enabled above My tools](../manual/discovery-switch.png 'Open the three dots at the right end of the toolbar. The first switch controls both searches.')

| From Objects → Claims | From the Discover palette or tool search | Command bar          |
| --------------------- | ---------------------------------------- | -------------------- |
| What is special?      | Find facts                               | `find` or `discover` |
| Special positions     | Find positions                           | `hunt`               |

A figure can have an empty claim list. Turning the setting off cancels both searches and closes any preview. Claims you have already saved stay in the file. People opening your link keep their own settings.

## Inspect a finding

1. Enter `find`. In **Objects**, open the group **Standard facts of triangle ABC**. Look for the **Euler line** entry. If you need more room on desktop, drag the panel divider.
2. Hover over or focus the statement. The drawing highlights the objects involved. Open **Derivation** to inspect the steps Geomira found. Use Tab to move among the entries and Enter to open a group or activate a button.
3. Choose **Add as claim** for `collinear(O, H, G)`. Move C and watch its [current result](claims.html). Undo removes the addition if it was the last edit.

![Discovery highlights O, H and G and displays their collinearity under Euler line](../manual/find.png 'The first card links three centers. The next card gives the familiar ratio on the median. Expand Derivation to see a reason.')

The finder puts relations it could not explain near the top. A configuration groups facts such as the nine-point circle, a Miquel point, Reim’s theorem or a radical axis. Expand a class of equal lengths or angles to inspect all its members. Adding a class saves those claims together.

In [ISL 2022 G4](../#examples/isl-2022-g4), O lies on the segment DZ. When the finder confirms this position and the collinearity of O, D and Z, it shows the segment result once. The weaker collinearity appears under that result. O on the extension of DZ would satisfy only collinearity.

For an angle chase, check the direction of the reasoning. A new **Circle from angles** can be useful. Angles that follow directly from an existing circle often appear among the hidden entries. Look under **Filter hidden entries** and expand the group to inspect those steps.

## Positions

Return to the unedited [Euler drawing](example:manual/euler) and enter `hunt`. Look for a position where H coincides with A and O coincides with M. A right angle at A explains both coincidences.

![Preview of a special position with A at H and the circumcenter on the midpoint of BC](../manual/hunt.png 'View temporarily displays a suggested configuration. Close view returns to the original drawing.')

The shortlist counts candidates. Only confirmed positions have cards. Choose **View** to inspect a draft, then **Close view** to return. **Open as new figure** starts a separate drawing. A change to the construction, its claims or assumptions makes old results stale. Styling can change while the results remain available.

While the banner is visible, **Objects** shows the trial measurements and the claim results say **In this draft**. Choose **Fit** if a vertex moved off screen. Closing the view restores the original values. Save and drawing edits still refer to your original construction until you open the position.

## What the finder tries

| Family            | Relations in the automatic search                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Incidence         | Collinear points, concyclic points, six points on a conic with no three collinear, concurrent lines, coincident points and point on curve |
| Lines and curves  | Parallelism, perpendicularity and tangency                                                                                                |
| Lengths           | Equal lengths or one twice the other                                                                                                      |
| Ordinary angles   | Equal angles, a sum of 90° or 180°, or a difference of 90°                                                                                |
| Directed angles   | Equality modulo 180° and directed line angles of 30°, 45°, 60°, 120°, 135° or 150°                                                        |
| Harmonic division | Four points on a line or circle, or four concurrent lines with cross ratio −1                                                             |

For selected base triangles the finder also compares existing points with notable centers through [X(200)](kimberling.html), excenters, midpoints, altitude feet and arc midpoints. It can introduce some auxiliary lines. You can ask for more relations explicitly, including [congruence, similarity, arbitrary ratios and products](claims.html).

## When a relation is missing

Check **Not searched** for omitted kinds and **Search limits** for the bounds of this run. Cancel if you already have the information you need. Geomira requests a stop after 20 seconds. A partial list can be empty. **Ranking incomplete** holds checked relations still awaiting comparison with the construction and earlier findings.

A relation that holds only at the displayed position can disappear in nearby samples. Inspect the [branch choices](intersections.html), verify any [numerical placements](conditions.html) and try the statement as a claim. A sample count describes the trial drawings. A general argument must explain why the relation follows from the givens.
