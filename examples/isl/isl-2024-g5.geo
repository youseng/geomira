@version 2
@writeup "## ISL 2024 G5\n\nLet $ABC$ be a triangle with incentre $I$, and let $\\Omega$ be the circumcircle of triangle $BIC$. Let $K$ be a point in the interior of segment $BC$ such that $\\angle BAK<\\angle KAC$. The angle bisector of $\\angle BKA$ intersects $\\Omega$ at points $W$ and $X$ such that $A$ and $W$ lie on the same side of $BC$, and the angle bisector of $\\angle CKA$ intersects $\\Omega$ at points $Y$ and $Z$ such that $A$ and $Y$ lie on the same side of $BC$.\n\nProve that $\\angle WAY=\\angle ZAX$.\n"
@title "ISL 2024 G5"
# Four ends of two bisecting chords

A = (1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Ω = circumcircle(B, I, C) [color=blue, label="Ω"]
K = on(segment(B, C), 1/4)
s_1 = segment(A, K) [color=gray]
W = intersect(bisector(B, K, A), Ω, same_side(A, line(B, C)))
X = intersect(bisector(B, K, A), Ω, other(W))
Y = intersect(bisector(C, K, A), Ω, same_side(A, line(B, C)))
Z = intersect(bisector(C, K, A), Ω, other(Y))
s_2 = segment(W, X) [color=teal]
s_3 = segment(Y, Z) [color=teal]
s_4 = segment(A, W) [color=purple]
s_5 = segment(A, Y) [color=purple]
s_6 = segment(A, X) [color=purple]
s_7 = segment(A, Z) [color=purple]

claim ∠WAY = ∠ZAX
