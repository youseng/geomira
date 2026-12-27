@version 2
@writeup "## IGO 2023 Advanced P2\n\nLet $ABC$ be a triangle with incenter $I$. The lines $BI,CI$ intersect the sides $AC,AB$ at $X,Y$, respectively. Let $M$ be the midpoint of the arc $BAC$ of the circumcircle of $ABC$. Suppose that the quadrilateral $MXIY$ is cyclic. Prove that the area of the quadrilateral $MBIC$ equals the area of the pentagon $BCXIY$.\n"
@title "IGO 2023 Advanced P2"
# Variable cyclic configuration
# Slide t strictly between −1 and 1. The side lengths follow from cyclicity. Compare the two areas independently.

B = (-4, 0)
C = (4, 0)
# Use -1 < t < 1. Both ends are degenerate.
# In units BC, d = AC - AB and s = AC + AB.
# The cyclicity determinant reduces to s² + (4s + 7)d² = 4.
t = param(-1, 1, 0.575671501604174)
d = t * sqrt(3/11)
s = sqrt(4*d*d*d*d - 7*d*d + 4) - 2*d*d
a = dist(B, C)
A = intersect(circle(B, a*(s-d)/2), circle(C, a*(s+d)/2), orient(+))
abc = polygon(A, B, C)
I = incenter(A, B, C)
X = intersect(line(B, I), segment(A, C))
Y = intersect(line(C, I), segment(A, B))
bx = segment(B, X) [color=blue]
cy = segment(C, Y) [color=blue]
ω = circumcircle(A, B, C) [color=gray]
M = arc_midpoint(B, A, C)
u = circumcircle(X, I, Y) [color=teal]
mb = segment(M, B) [color=purple]
mc = segment(M, C) [color=purple]

claim MXIY cyclic
