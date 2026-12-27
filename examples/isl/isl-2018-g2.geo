@version 2
@writeup "## ISL 2018 G2\n\nLet $ABC$ be a triangle with $AB=AC$, and let $M$ be the midpoint of $BC$. Let $P$ be a point such that $PB<PC$ and $PA$ is parallel to $BC$. Let $X$ and $Y$ be points on the lines $PB$ and $PC$, respectively, so that $B$ lies on the segment $PX$, $C$ lies on the segment $PY$, and $\\angle PXM=\\angle PYM$.\n\nProve that the quadrilateral $APXY$ is cyclic.\n"
@title "ISL 2018 G2"
# Equal angles beyond the base of an isosceles triangle

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 4/5)
abc = polygon(A, B, C)
M = midpoint(B, C)
P = on(parallel(A, line(B, C)), -2/5)
X = on(ray(B, reflect(P, B)), 3/2)
j = ray(C, reflect(P, C)) [hidden]
Y on ray j such that angle PYM = angle PXM, closest to C
s_1 = segment(A, P) [color=blue]
s_2 = segment(P, X) [color=blue]
s_3 = segment(P, Y) [color=blue]
s_4 = segment(X, M) [color=teal]
s_5 = segment(Y, M) [color=teal]

claim APXY cyclic
