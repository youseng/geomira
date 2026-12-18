@version 2
@writeup "## ISL 2024 G6\n\nLet $ABC$ be an acute triangle with $AB<AC$, and let $\\Gamma$ be the circumcircle of $ABC$. Points $X$ and $Y$ lie on $\\Gamma$ so that $XY$ and $BC$ intersect on the external angle bisector of $\\angle BAC$. Suppose that the tangents to $\\Gamma$ at $X$ and $Y$ intersect at a point $T$ on the same side of $BC$ as $A$, and that $TX$ and $TY$ intersect $BC$ at $U$ and $V$, respectively. Let $J$ be the centre of the excircle of triangle $TUV$ opposite the vertex $T$.\n\nProve that $AJ$ bisects $\\angle BAC$.\n"
@title "ISL 2024 G6"
# Two tangents through a point above the base

A = (-3.4, 6.3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
L = intersect(ext_bisector(B, A, C), line(B, C))
X = on(Γ, 55)
Y = intersect(line(L, X), Γ, other(X))
T = intersect(tangent(X, Γ), tangent(Y, Γ))
U = intersect(line(T, X), line(B, C))
V = intersect(line(T, Y), line(B, C))
J = excenter(T, U, V)
m = line(B, C) [color=gray]
s_1 = segment(A, L) [color=gray, dash=dashed]
s_2 = segment(L, X) [color=gray, dash=dashed]
s_3 = segment(L, Y) [color=gray, dash=dashed]
x = line(T, X) [color=teal]
y = line(T, Y) [color=teal]
s_4 = segment(A, J) [color=purple]

claim ∠BAJ = ∠JAC
