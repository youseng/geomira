@version 2
@writeup "## IGO 2026 Intermediate P5\n\nLet $ABC$ be an isosceles triangle with $AB = AC$, and let $G$ be its centroid. Points $D$ (distinct from $C$) and $E$ (distinct from $B$) lie on $CG$ and $AB$, respectively, such that\n\n$$GD = GE = GB = GC.$$\n\nLet $H$ be the orthocenter of triangle $ADE$. Point $X$ lies on $AH$ such that $\\angle BCX = 90^\\circ$. Prove that the line joining the centroids of triangles $ACH$ and $BGX$ is tangent to the circumcircle of triangle $BDG$.\n"
@title "IGO 2026 Intermediate P5"
# Two centroids in an isosceles triangle

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 5/4)
abc = polygon(A, B, C)
G = centroid(A, B, C)
D = homothety(C, G, -1)
E = intersect(circle(G, B), line(A, B), other(B))
c = segment(C, D) [color=gray]
d = segment(A, D)
e = segment(D, E)
H = orthocenter(A, D, E)
X = intersect(line(A, H), perp(C, line(B, C)))
a = segment(A, X) [color=gray]
b = segment(C, X) [color=gray]
U = centroid(A, C, H) [label=""]
V = centroid(B, G, X) [label=""]
l = line(U, V) [color=purple]
ω = circumcircle(B, D, G) [color=blue]

claim tangent(l, ω)
