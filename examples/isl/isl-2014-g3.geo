@version 2
@writeup "## ISL 2014 G3\n\nLet $\\Omega$ and $O$ be the circumcircle and the circumcentre of an acute-angled triangle $ABC$ with $AB>BC$. The angle bisector of $\\angle ABC$ intersects $\\Omega$ at $M\\ne B$. Let $\\Gamma$ be the circle with diameter $BM$. The angle bisectors of $\\angle AOB$ and $\\angle BOC$ intersect $\\Gamma$ at points $P$ and $Q$, respectively. The point $R$ is chosen on the line $PQ$ so that $BR=MR$.\n\nProve that $BR\\parallel AC$. (Here we always assume that an angle bisector is a ray.)\n"
@title "ISL 2014 G3"
# Angle bisectors from the circumcentre

A = (3.3, 10.3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = center(Ω)
M = intersect(bisector(A, B, C), Ω, other(B))
Γ = diameter_circle(B, M) [color=teal, label="Γ"]
P = intersect(ray(O, midpoint(A, B)), Γ, near(B))
Q = intersect(ray(O, midpoint(B, C)), Γ, near(B))
u = line(P, Q) [color=teal]
R = intersect(u, perp_bisector(B, M))
s_1 = segment(B, M) [color=gray]
s_2 = segment(O, A) [color=gray]
s_3 = segment(O, B) [color=gray]
s_4 = segment(O, C) [color=gray]
s_5 = segment(O, P) [color=gray]
s_6 = segment(O, Q) [color=gray]
s_7 = segment(B, R) [color=purple]

claim BR ∥ AC
