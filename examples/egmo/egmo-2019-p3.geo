@version 2
@writeup "## EGMO 2019 P3\n\nLet $ABC$ be a triangle such that $\\angle CAB>\\angle ABC$, and let $I$ be its incentre. Let $D$ be the point on segment $BC$ such that $\\angle CAD=\\angle ABC$. Let $\\omega$ be the circle tangent to $AC$ at $A$ and passing through $I$. Let $X$ be the second point of intersection of $\\omega$ and the circumcircle of $ABC$. Prove that the angle bisectors of $\\angle DAB$ and $\\angle CXB$ intersect at a point on line $BC$.\n"
@title "EGMO 2019 P3"
# An angle transfer and two angle bisectors

A = (1.3, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = intersect(segment(B, C), rotate(ray(A, C), A, -angle(A, B, C)))
a = segment(A, D) [color=gray]
K = intersect(perp(A, line(A, C)), perp_bisector(A, I)) [hidden]
ω = circle(K, A) [color=blue, label="ω", label_angle=180, label_dist=8]
Γ = circumcircle(A, B, C) [color=gray]
X = intersect(ω, Γ, other(A))
s = segment(X, B)
t = segment(X, C)
g = bisector(D, A, B) [color=teal]
h = bisector(C, X, B) [color=purple]
P = intersect(g, h) [label_angle=335, label_dist=10]

claim BPC collinear
