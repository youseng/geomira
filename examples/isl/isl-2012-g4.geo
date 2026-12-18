@version 2
@writeup "## ISL 2012 G4\n\nLet $ABC$ be a triangle with $AB\\ne AC$ and circumcenter $O$. The bisector of $\\angle BAC$ intersects $BC$ at $D$. Let $E$ be the reflection of $D$ with respect to the midpoint of $BC$. The lines through $D$ and $E$ perpendicular to $BC$ intersect the lines $AO$ and $AD$ at $X$ and $Y$ respectively.\n\nProve that the quadrilateral $BXCY$ is cyclic.\n"
@title "ISL 2012 G4"
# Perpendiculars through reflected base points

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
D = intersect(bisector(B, A, C), line(B, C))
E = reflect(D, midpoint(B, C))
X = intersect(perp(D, line(B, C)), line(A, O))
Y = intersect(perp(E, line(B, C)), line(A, D))
s_1 = segment(A, X) [color=gray]
s_2 = segment(A, O) [color=gray]
s_3 = segment(A, Y) [color=gray]
s_4 = segment(D, X) [color=teal]
s_5 = segment(E, Y) [color=teal]
q = polygon(B, X, C, Y) [color=blue]

claim BXCY cyclic
