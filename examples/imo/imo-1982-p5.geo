@version 2
@writeup "## IMO 1982 P5\n\nThe diagonals $AC$ and $CE$ of the regular hexagon $ABCDEF$ are divided by the inner points $M$ and $N$, respectively, so that\n\n$$\\frac{AM}{AC}=\\frac{CN}{CE}=r.$$\n\nDetermine $r$ if $B$, $M$, and $N$ are collinear.\n"
@title "IMO 1982 P5"
# Equal division ratios on two diagonals of a regular hexagon
# Choose 0 < r < 1. Compare the two ratios and test collinearity for each trial.

O = (0, 0) [hidden]
B = (0, 4)
A = rotate(B, O, 60)
C = rotate(B, O, -60)
D = rotate(C, O, -60)
E = rotate(D, O, -60)
F = rotate(E, O, -60)
hexagon = polygon(A, B, C, D, E, F)
ac = segment(A, C) [color=blue]
ce = segment(C, E) [color=blue]
# Set 0 < r < 1. The two cuts use the same input, independent of collinearity.
r = param(0, 1, 0.5773502691896258)
M = divide(A, C, r)
N = divide(C, E, r)
bn = segment(B, N) [color=teal]

claim B, M, N collinear
