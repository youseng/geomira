@version 2
@writeup "## IGO 2023 Advanced P2\n\nLet $ABC$ be a triangle with incenter $I$. The lines $BI,CI$ intersect the sides $AC,AB$ at $X,Y$, respectively. Let $M$ be the midpoint of the arc $BAC$ of the circumcircle of $ABC$. Suppose that the quadrilateral $MXIY$ is cyclic. Prove that the area of the quadrilateral $MBIC$ equals the area of the pentagon $BCXIY$.\n"
@title "IGO 2023 Advanced P2"
# Two angle bisectors and a cyclic quadrilateral

B = (-4, 0)
C = (4, 0)
# A is a numerical position. After dragging, M can leave the circle through X, I and Y.
# Move A such that M lies on circle XIY
A = (-2, 5.069822272768111)
abc = polygon(A, B, C)
I = incenter(A, B, C)
X = intersect(line(B, I), segment(A, C))
Y = intersect(line(C, I), segment(A, B))
bx = segment(B, X) [color=blue]
cy = segment(C, Y) [color=blue]
ω = circumcircle(A, B, C) [color=gray]
M = intersect(ω, perp_bisector(B, C), same_side(A, line(B, C)))
u = circumcircle(X, I, Y) [color=teal]
mb = segment(M, B) [color=purple]
mc = segment(M, C) [color=purple]
