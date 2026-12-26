@version 2
@writeup "## USAMO 2023 P6\n\nLet $ABC$ be a triangle with incenter $I$ and excenters $I_a$, $I_b$, and $I_c$ opposite $A$, $B$, and $C$, respectively. Let $D$ be an arbitrary point on the circumcircle of $\\triangle{ABC}$ that does not lie on any of the lines $II_a$, $I_bI_c$, or $BC$. Suppose the circumcircles of $\\triangle{DII_a}$ and $\\triangle{DI_bI_c}$ intersect at two distinct points $D$ and $F$. If $E$ is the intersection of lines $DF$ and $BC$, prove that $\\angle{BAD} = \\angle{EAC}$.\n"
@title "USAMO 2023 P6"
# Two circumcircles through the incenter and three excenters
# Source: https://artofproblemsolving.com/community/c5h3038303p27349354

A = (-2.25, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
I_a = excenter(A, B, C)
I_b = excenter(B, C, A)
I_c = excenter(C, A, B)
ia = segment(I, I_a) [color=gray, dash=dashed]
ib = segment(I_b, I_c) [color=gray, dash=dashed]
w = circumcircle(A, B, C) [color=gray]
D = on(w, -127)
u = circumcircle(D, I, I_a) [color=blue]
v = circumcircle(D, I_b, I_c) [color=teal]
F = intersect(u, v, other(D))
df = segment(D, F)
E = intersect(line(D, F), line(B, C))
ad = segment(A, D) [color=purple]
ae = segment(A, E) [color=purple]
a = mark_angle(B, A, D) [color=purple]
b = mark_angle(E, A, C) [color=purple]

claim ∠BAD = ∠EAC
