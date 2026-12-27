@version 2
@writeup "## ISL 2022 G4\n\nLet $ABC$ be an acute-angled triangle with $AC>AB$, let $O$ be its circumcentre, and let $D$ be a point on the segment $BC$. The line through $D$ perpendicular to $BC$ intersects the lines $AO$, $AC$ and $AB$ at $W$, $X$ and $Y$, respectively. The circumcircles of triangles $AXY$ and $ABC$ intersect again at $Z\\ne A$.\n\nProve that if $OW=OD$, then $DZ$ is tangent to the circle $AXY$.\n"
@title "ISL 2022 G4"
# A perpendicular through the base and two equal distances
# Use the distinct points W and D in this construction. The distance equation also allows W = D if coincidence is permitted.

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue]
O = center(w)
W = intersect(line(A, O), reflect(line(B, C), O))
D = foot(W, B, C)
m = perp(D, line(B, C)) [color=gray]
X = intersect(m, line(A, C))
Y = intersect(m, line(A, B))
u = circumcircle(A, X, Y) [color=teal]
Z = intersect(u, w, other(A))
s_1 = segment(A, W) [color=gray]
s_2 = segment(O, D) [color=gray]
s_3 = segment(A, X) [color=gray]
s_4 = segment(A, Y) [color=gray]
s_5 = segment(D, Z) [color=purple]

claim tangent(DZ, u)
