@version 2
@writeup "## IGO 2024 Elementary P3\n\nInside a convex quadrilateral $ABCD$ with $BC>AD$, a point $T$ is chosen. $S$ lies on the segment $AT$ such that $DT = BC, \\angle TSD = 90^\\circ$. Prove that if $\\angle DTA + \\angle TAB + \\angle ABC = 180^\\circ$, then $AB + ST \\geqslant CD + AS$.\n"
@title "IGO 2024 Elementary P3"
# An interior point and a perpendicular in a quadrilateral

A = (-4, 0)
B = (4, 0)
D = (-5, 4.5)
T = (2, 3.5)
S = foot(D, A, T)
α = angle(D, T, A) + angle(T, A, B)
C = rotate(divide(B, A, dist(D, T) / dist(A, B)), B, α - 180)
q = polygon(A, B, C, D)
at = segment(A, T) [color=blue]
dt = segment(D, T) [color=teal]
ds = segment(D, S) [color=gray]
s = mark_right(T, S, D)
u = mark_segment(D, T)
v = mark_segment(B, C)
