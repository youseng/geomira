@version 2
@writeup "## Iran TST 2023 P6\n\nTriangle $ABC$ is an acute-angled triangle with orthocenter $H$. Point $P$ is inside triangle $BHC$ such that $3\\angle HBC=\\angle HPC$ and $3\\angle HCB=\\angle HPB$. Denote by $X$ and $Y$, the reflection of $P$ with respect to $BH$ and $CH$, respectively. If $S$ is the circumcenter of triangle $AXY$, prove that $\\angle CAP=\\angle BAS$.\n"
@title "Iran TST 2023 P6"
# Reflections in two altitudes
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep ABC acute, P strictly inside BHC and both ordinary triple-angle equalities.

# Exam 1, problem 6.

# 2023 Team Selection Test, p. 14.

B = (-4, 0)
C = (4, 0)
A = (-2.75, 5)
abc = polygon(A, B, C)

H = orthocenter(A, B, C)
bh = segment(B, H)
ch = segment(C, H)
U = intersect(perp_bisector(H, C), rotate(line(H, C), H, 3 * angle(H, B, C) - 90)) [hidden]
V = intersect(perp_bisector(H, B), rotate(line(H, B), H, 90 - 3 * angle(H, C, B))) [hidden]
P = reflect(H, line(U, V))
ph = segment(P, H) [color=gray]
pb = segment(P, B) [color=blue]
pc = segment(P, C) [color=teal]
X = reflect(P, line(B, H))
Y = reflect(P, line(C, H))
px = segment(P, X) [color=blue, dash=dashed]
py = segment(P, Y) [color=teal, dash=dashed]
S = circumcenter(A, X, Y)
s = circle(S, A) [color=purple]
ap = segment(A, P) [color=teal]
as = segment(A, S) [color=blue]

claim angle(C, A, P) = angle(B, A, S)
