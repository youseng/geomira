@version 2
@writeup "## USA TSTST 2024 P4\n\nLet $ABCD$ be a quadrilateral inscribed in a circle with center $O$ and $E$ be the intersection of segments $AC$ and $BD$. Let $\\omega_1$ be the circumcircle of $ADE$ and $\\omega_2$ be the circumcircle of $BCE$. The tangent to $\\omega_1$ at $A$ and the tangent to $\\omega_2$ at $C$ meet at $P$. The tangent to $\\omega_1$ at $D$ and the tangent to $\\omega_2$ at $B$ meet at $Q$. Show that $OP = OQ$.\n"
@title "USA TSTST 2024 P4"
# Two pairs of tangents in a cyclic quadrilateral
# Source: https://web.evanchen.cc/exams/TSTST-2024.pdf

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 91)
B = on(w, 137)
C = on(w, 213)
D = on(w, 357)
q = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(ac, bd)
ω_1 = circumcircle(A, D, E) [color=blue, label="ω_1"]
ω_2 = circumcircle(B, C, E) [color=teal]
name = text(on(ω_2, 146), "ω_2") [color=teal, label_angle=146, label_dist=18]
P = intersect(tangent(A, ω_1), tangent(C, ω_2))
Q = intersect(tangent(D, ω_1), tangent(B, ω_2))
ap = segment(A, P) [color=blue]
cp = segment(C, P) [color=teal]
dq = segment(D, Q) [color=blue]
bq = segment(B, Q) [color=teal]
op = segment(O, P) [color=purple]
oq = segment(O, Q) [color=purple]

claim OP = OQ
