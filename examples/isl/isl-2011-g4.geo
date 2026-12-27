@version 2
@writeup "## ISL 2011 G4\n\nLet $ABC$ be an acute triangle with circumcircle $\\Omega$. Let $B_0$ be the midpoint of $AC$ and let $C_0$ be the midpoint of $AB$. Let $D$ be the foot of the altitude from $A$, and let $G$ be the centroid of the triangle $ABC$. Let $\\omega$ be a circle through $B_0$ and $C_0$ that is tangent to the circle $\\Omega$ at a point $X\\ne A$.\n\nProve that the points $D$, $G$, and $X$ are collinear.\n"
@title "ISL 2011 G4"
# A tangent circle through two midpoints
# Keep ABC acute and use the contact different from A.

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
B_0 = midpoint(A, C)
C_0 = midpoint(A, B)
D = foot(A, B, C)
G = centroid(A, B, C)
# The contact chord through A contains the pole of the common midpoint chord.
# This avoids an intersection at infinity for an isosceles triangle.
W = pole(line(B_0, C_0), Ω) [hidden]
X = intersect(line(A, W), Ω, other(A))
ω = circumcircle(B_0, C_0, X) [color=teal, label="ω"]
s_1 = segment(A, D) [color=gray]
s_2 = segment(B_0, C_0) [color=gray]

claim D, G, X collinear
