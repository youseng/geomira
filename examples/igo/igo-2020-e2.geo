@version 2
@writeup "## IGO 2020 Elementary P2\n\nA parallelogram $ABCD$ is given ($AB \\neq BC$). Points $E$ and $G$ are chosen on the line $\\overline{CD}$ such that $\\overline{AC}$ is the angle bisector of both angles $\\angle EAD$ and $\\angle BAG$. The line $\\overline{BC}$ intersects $\\overline{AE}$ and $\\overline{AG}$ at $F$ and $H$, respectively. Prove that the line $\\overline{FG}$ passes through the midpoint of $HE$.\n"
@title "IGO 2020 Elementary P2"
# A diagonal bisecting two angles

A = (0, 0)
B = (4, 0)
D = (-1.8, 6.3)
C = translate(B, A, D)
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=teal, width=2]
cd = line(C, D) [hidden]
bc = line(B, C) [hidden]
E = intersect(cd, ray(A, reflect(D, line(A, C))))
G = intersect(cd, ray(A, reflect(B, line(A, C))))
F = intersect(bc, line(A, E))
H = intersect(bc, line(A, G))
ce = segment(C, E) [color=gray]
dg = segment(D, G) [color=gray]
bh = segment(B, H) [color=gray]
ae = segment(A, E) [color=blue]
gh = segment(G, H) [color=blue]
eh = segment(E, H) [color=gray, dash=dashed]
M = midpoint(H, E) [label_angle=115, label_dist=12]
fg = line(F, G) [color=purple]

claim on(M, fg)
