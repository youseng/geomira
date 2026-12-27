@version 2
@writeup "## China TST 2017 P9\n\nLet $ABCD$ be a quadrilateral and let $l$ be a line. Let $l$ intersect the lines $AB,CD,BC,DA,AC,BD$ at points $X,X',Y,Y',Z,Z'$ respectively. Given that these six points on $l$ are in the order $X,Y,Z,X',Y',Z'$, show that the circles with diameter $XX',YY',ZZ'$ are coaxal.\n"
@title "China TST 2017 P9"
# Three diameters on a transversal of a quadrilateral
# Source: https://artofproblemsolving.com/community/c6h1402014p7841502
# Test 2, Day 1, Problem 3.

# Retain the transversal order for two distinct circle intersections.

@layer extensions
A = (-2, 6)
B = (-5, 3.3)
C = (0.1, -4.8)
D = (1.5, 1.8)
p = polygon(A, B, C, D)
E = (-8, 0) [hidden]
F = (8, 0) [hidden]
l = line(E, F) [color=gray, label="l"]
X = intersect(l, line(A, B)) [color=blue]
X' = intersect(l, line(C, D)) [color=blue, label_angle=295]
Y = intersect(l, line(B, C)) [color=teal]
Y' = intersect(l, line(D, A)) [color=teal, label_angle=320]
Z = intersect(l, line(A, C)) [color=purple]
Z' = intersect(l, line(B, D)) [color=purple]
ac = segment(A, C)
bd = segment(B, D)
bx = segment(B, X) [dash=dashed, layers=extensions]
dy = segment(D, Y') [dash=dashed, layers=extensions]
dz = segment(D, Z') [dash=dashed, layers=extensions]
u = diameter_circle(X, X') [color=blue]
v = diameter_circle(Y, Y') [color=teal]
w = diameter_circle(Z, Z') [color=purple]
U = intersect(u, v, same_side(A, l)) [label=""]
V = reflect(U, l) [label=""]

claim U on w
claim V on w
