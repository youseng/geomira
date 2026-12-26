@version 2
@writeup "## Iran TST 2022 P4\n\nCyclic quadrilateral $ABCD$ with circumcenter $O$ is given. Point $P$ is the intersection of diagonals $AC$ and $BD$. Let $M$ and $N$ be midpoints of the sides $AD$ and $BC$, respectively. Suppose that $\\omega_1$, $\\omega_2$ and $\\omega_3$ are circumcircles of triangles $ADP$, $BCP$ and $OMN$, respectively. Let $E$ and $F$ be intersection points of $\\omega_1$ and $\\omega_3$, which is not on the arc $APD$ of $\\omega_1$, and the intersection point of $\\omega_2$ and $\\omega_3$, which is not on the arc $BPC$ of $\\omega_2$, respectively. Prove that $OE=OF$.\n"
@title "Iran TST 2022 P4"
# Three circles through two midpoints and a diagonal intersection
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# 2022 Team Selection Test, p. 13.

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 120)
B = on(w, 258)
C = on(w, 326)
D = on(w, 27)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
M = midpoint(A, D)
N = midpoint(B, C)
w_1 = circumcircle(A, D, P) [color=blue, label="ω_1", label_angle=70, label_dist=12]
w_2 = circumcircle(B, C, P) [color=teal, label="ω_2", label_angle=70, label_dist=7]
w_3 = circumcircle(O, M, N) [color=purple, label="ω_3"]
E = intersect(w_1, w_3, opposite_side(P, line(A, D)))
F = intersect(w_2, w_3, opposite_side(P, line(B, C)))
oe = segment(O, E) [color=blue]
of = segment(O, F) [color=teal]

claim OE = OF
