@version 2
@writeup "## IGO 2022 Advanced P3\n\nIn triangle $ABC$ $(\\angle A\\neq 90^\\circ)$, let $O$, $H$ be the circumcenter and the foot of the altitude from $A$ respectively. Suppose $M$, $N$ are midpoints of $BC$, $AH$ respectively. Let $D$ be the intersection of $AO$ and $BC$ and let $H'$ be the reflection of $H$ about $M$. Suppose that the circumcircle of $OH'D$ intersects the circumcircle of $BOC$ at $E$. Prove that $NO$ and $AE$ are concurrent on the circumcircle of $BOC$.\n"
@title "IGO 2022 Advanced P3"
# Two circles through the circumcenter and two concurrent lines

B = (-4, 0)
C = (4, 0)
A = (-2.1, 1.8)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
H = foot(A, line(B, C))
ah = segment(A, H) [color=gray]
r = mark_right(A, H, B)
M = midpoint(B, C)
N = midpoint(A, H)
D = intersect(line(A, O), line(B, C)) [label_angle=335, label_dist=16]
ao = segment(A, O) [color=gray]
H' = reflect(H, M)
u = circumcircle(O, H', D) [color=teal]
v = circumcircle(B, O, C) [color=blue]
E = intersect(u, v, other(O))
a = line(A, E) [color=purple]
n = line(N, O) [color=purple]
T = intersect(a, n)

claim on(T, v)
