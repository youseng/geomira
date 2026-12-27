@version 2
@writeup "## ISL 2025 G3\n\nLet $ABC$ be an acute-angled triangle with $AB<AC$. Let $\\Gamma$ be the circumcircle of triangle $ABC$. The perpendicular from $B$ to $AC$ intersects $\\Gamma$ again at $D\\ne B$. Let $Q$ be the point on $\\Gamma$ such that $Q\\ne B$ and $AB=AQ$. Lines $BQ$ and $AC$ intersect at $R$. Line $DR$ intersects $\\Gamma$ again at $S\\ne D$. Segment $BC$ intersects the circumcircle of triangle $QRS$ at $T$. Lines $TQ$ and $RS$ intersect at $X$.\n\nProve that $CX$ is perpendicular to $AB$.\n"
@title "ISL 2025 G3"
# A chord equal to AB

A = (-2, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
a_0 = line(A, C) [hidden]
D = intersect(perp(B, a_0), Γ, other(B))
Q = intersect(Γ, circle(A, B), other(B))
R = intersect(line(B, Q), a_0)
b_0 = line(D, R) [hidden]
S = intersect(b_0, Γ, other(D))
w = circumcircle(Q, R, S) [color=teal]
T = intersect(segment(B, C), w, near(B))
X = intersect(line(T, Q), b_0)
s_1 = segment(B, D) [color=gray]
s_2 = segment(B, Q) [color=gray]
s_3 = segment(A, Q) [color=gray]
s_4 = segment(D, S) [color=teal]
s_5 = segment(R, X) [color=teal]
s_6 = segment(Q, T) [color=teal]
s_7 = segment(T, X) [color=teal]
s_8 = segment(C, X) [color=purple]

claim CX ⟂ AB
