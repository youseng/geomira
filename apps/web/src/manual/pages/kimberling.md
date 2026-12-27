# Kimberling centers X(1) to X(200)

Use a center’s number directly. For a configuration that uses several unusual triangle centers, you can go from the problem statement to a draggable diagram without first constructing all the auxiliary lines.

## Find a center by name or number

[Open triangle ABC](example:manual/triangle). Press **Ctrl+K** or **⌘K** and type `Nagel`, `X(8)` or `x8`. Choose **X(8) Nagel point** in the results. Geomira fills in the number for you. Pick A, B and C, then switch to **Move** and drag a vertex.

![Find a tool returns the Nagel point with the number X(8)](../manual/find-nagel.png 'Search by name when you know it or type x8 when you remember the index.')

For a center without a search name, open **Triangle centers → Kimberling center**, set **Center number (1–200)** and pick the three vertices. The order of A, B and C does not affect a center. Use a different triangle if you want, for example, a center of the medial triangle.

![The Kimberling center tool active with 8 already entered in the number field](../manual/number.png 'Change the integer before you pick the vertices. A number just outside the allowed range is invalid.')

## Construct the Nagel line

Start with [triangle ABC](example:manual/triangle) and enter the following lines in the command bar, one at a time. To paste the block in one go, append it to the construction in [Text](commands.html).

```geo
I = kimberling(A, B, C, 1)
G = kimberling(A, B, C, 2)
N = kimberling(A, B, C, 8)
S = kimberling(A, B, C, 10)
g = line(I, N)
claim collinear(I, G, N)
claim IS = SN
```

[Open the finished construction](example:manual/nagel). In **Objects**, inspect the checks for collinearity and equal lengths. Watch the order of I, G, S and N as you drag A. To check that S lies on the line, add `claim collinear(I, S, N)`. Equal distances alone would put S anywhere on the perpendicular bisector.

![The line through I and N contains G and S. Objects lists the four Kimberling calls and two current checks](../manual/nagel.png 'I is the incenter, G the centroid, N the Nagel point and S the Spieker center.')

Open **Write-up** for the argument. The weights of N give N = 3G − 2I. The homothety about G of ratio −1/2 sends I to S, so S is the midpoint of IN. [Print the construction and solution together](pdf.html).

## When a center disappears

Three distinct noncollinear vertices are required. Some formulas become indeterminate for special triangles. If the center lies at infinity, Geomira returns an [ideal point](projective.html) with a direction. A line through two coincident centers is undefined even when both centers exist. Try dragging to a scalene triangle, then inspect **Objects**.

## Find the Euler direction

[Open X(30)](example:centers/x-30). This center is the point at infinity of the Euler line. Look in **Objects** for X_30. The line through A and X_30 has the same direction as the line through O and H. Drag B. The two lines turn together, and the parallel claim lets you check the direction without needing a dot for X_30.

![A line through A and the ideal point X(30) runs parallel to the Euler line OH](../manual/euler-direction.png 'Objects lists X(30) as a direction at infinity. The parallel claim compares the purple and blue lines.')

## Number index

Select any **X(n)** to open that center on an editable triangle. Most examples use the same triangle. A few move A to keep the center in view and away from a vertex. To compare two centers on one triangle, open the first example, then enter the second row’s command in the bar.

The middle column gives a search term for **Find a tool**. Every index also works as a short code such as `x12`. The first six entries have dedicated tools. The index follows Clark Kimberling’s [Encyclopedia of Triangle Centers](https://faculty.evansville.edu/ck6/encyclopedia/ETC.html).
