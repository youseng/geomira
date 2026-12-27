@version 2
@writeup "## USA TSTST 2017 P1\n\nLet $ABC$ be a triangle with circumcircle $\\Gamma$, circumcenter $O$, and orthocenter $H$. Assume that $AB \\neq AC$ and $\\angle A \\neq 90^\\circ$. Let $M$ and $N$ be the midpoints of $\\overline{AB}$ and $\\overline{AC}$, respectively, and let $E$ and $F$ be the feet of the altitudes from $B$ and $C$ in $\\triangle ABC$, respectively. Let $P$ be the intersection point of line $MN$ with the tangent line to $\\Gamma$ at $A$. Let $Q$ be the intersection point, other than $A$, of $\\Gamma$ with the circumcircle of $\\triangle AEF$. Let $R$ be the intersection point of lines $AQ$ and $EF$. Prove that $\\overline{PR} \\perp \\overline{OH}$.\n"
@title "USA TSTST 2017 P1"
# A midpoint line, two altitude feet and a tangent
# Source: https://web.evanchen.cc/exams/TSTST-2017.pdf

# Keep AB unequal to AC and angle A different from a right angle.

A = (-2.25, 6.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
O = center(Γ) [label_angle=225]
H = orthocenter(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
E = foot(B, A, C)
F = foot(C, A, B)
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
P = intersect(line(M, N), tangent(A, Γ))
pn = segment(P, N) [color=teal]
pa = segment(P, A) [color=teal]
w = diameter_circle(A, H) [color=blue]
Q = intersect(Γ, w, other(A))
R = intersect(line(A, Q), line(E, F))
ar = segment(A, R)
er = segment(E, R)
pr = segment(P, R) [color=purple]
oh = segment(O, H) [color=purple]

claim PR perpendicular OH
