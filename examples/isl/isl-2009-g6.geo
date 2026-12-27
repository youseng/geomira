@version 2
@writeup "## ISL 2009 G6\n\nLet the sides $AD$ and $BC$ of the quadrilateral $ABCD$ (such that $AB$ is not parallel to $CD$) intersect at point $P$. Points $O_1$ and $O_2$ are the circumcenters and points $H_1$ and $H_2$ are the orthocenters of triangles $ABP$ and $DCP$, respectively. Denote the midpoints of segments $O_1H_1$ and $O_2H_2$ by $E_1$ and $E_2$, respectively.\n\nProve that the perpendicular from $E_1$ on $CD$, the perpendicular from $E_2$ on $AB$ and the line $H_1H_2$ are concurrent.\n"
@title "ISL 2009 G6"
# Two Euler lines and their midpoints
# Use a convex quadrilateral and intersect the extended sides in either order. Require H₁ and H₂ distinct.

A = (-5, 0)
B = (4, -1)
# Keep ABCD convex, AD and BC intersecting, AB and CD nonparallel.
# Use either order of the bases. H_1 = H_2 leaves no joining line.
D = (-3.4, 1.6)
C = (3.45, 3.95)
P = intersect(line(A, D), line(B, C))
q = polygon(A, B, C, D)
ad = segment(A, P) [color=gray, dash=dashed]
bc = segment(B, P) [color=gray, dash=dashed]
dp = segment(D, P) [color=gray, dash=dashed]
cp = segment(C, P) [color=gray, dash=dashed]
O_1 = circumcenter(A, B, P)
O_2 = circumcenter(D, C, P)
H_1 = orthocenter(A, B, P)
H_2 = orthocenter(D, C, P)
E_1 = midpoint(O_1, H_1)
E_2 = midpoint(O_2, H_2)
s_1 = segment(O_1, H_1) [color=gray, dash=dashed]
s_2 = segment(O_2, H_2) [color=gray, dash=dashed]
u = perp(E_1, line(C, D)) [color=blue]
v = perp(E_2, line(A, B)) [color=teal]
l = line(H_1, H_2) [color=purple]

claim u, v, H_1H_2 concurrent
