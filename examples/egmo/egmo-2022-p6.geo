@version 2
@writeup "## EGMO 2022 P6\n\nLet $ABCD$ be a cyclic quadrilateral with circumcentre $O$. Let the internal angle bisectors at $A$ and $B$ meet at $X$, the internal angle bisectors at $B$ and $C$ meet at $Y$, the internal angle bisectors at $C$ and $D$ meet at $Z$, and the internal angle bisectors at $D$ and $A$ meet at $W$. Further, let $AC$ and $BD$ meet at $P$. Suppose that the points $X, Y, Z, W, O$ and $P$ are distinct.\n\nProve that $O, X, Y, Z$ and $W$ lie on the same circle if and only if $P, X, Y, Z$ and $W$ lie on the same circle.\n"
@title "EGMO 2022 P6"
# Bisectors inside a cyclic quadrilateral

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = on(ω, 24)
B = on(ω, 191)
C = on(ω, 246)
D = on(ω, 349)
q = polygon(A, B, C, D)
a = bisector(D, A, B) [color=teal]
b = bisector(A, B, C) [color=teal]
c = bisector(B, C, D) [color=teal]
d = bisector(C, D, A) [color=teal]
X = intersect(a, b)
Y = intersect(b, c)
Z = intersect(c, d)
W = intersect(d, a) [label_angle=15]
u = segment(A, C) [color=gray, dash=dashed]
v = segment(B, D) [color=gray, dash=dashed]
P = intersect(u, v)
