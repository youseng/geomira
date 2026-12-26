@version 2
@writeup "## Malaysian IMO TST 2023 P5\n\nLet $ABCD$ be a cyclic quadrilateral, with circumcircle $\\omega$ and circumcenter $O$. Let $AB$ intersect $CD$ at $E$, $AD$ intersect $BC$ at $F$, and $AC$ intersect $BD$ at $G$.\n\nThe points $A_1, B_1, C_1, D_1$ are chosen on rays $GA$, $GB$, $GC$, $GD$ such that:\n\n- $\\displaystyle \\frac{GA_1}{GA} = \\frac{GB_1}{GB} = \\frac{GC_1}{GC} = \\frac{GD_1}{GD}$\n\n- The points $A_1, B_1, C_1, D_1, O$ lie on a circle.\n\nLet $A_1B_1$ intersect $C_1D_1$ at $K$, and $A_1D_1$ intersect $B_1C_1$ at $L$. Prove that the image of the circle $(A_1B_1C_1D_1)$ under inversion about $\\omega$ is a line passing through the midpoints of $KE$ and $LF$.\n"
@title "Malaysian IMO TST 2023 P5"
# A scaled cyclic quadrilateral and an inverse line
# Source: https://artofproblemsolving.com/community/c6h3063075p27627525
# Day 2, April 30, 2023. Proposed by Anzo Teh Zhao Yang and Ivan Chan Kai Chin.

O = (0, 0) [label_angle=148, label_dist=7]
ω = circle(O, 5) [color=blue]
name = text(on(ω, 213), "ω") [color=blue, label_angle=213, label_dist=15]
A = on(ω, 133)
B = on(ω, -71) [label_angle=225, label_dist=8]
C = on(ω, -19) [label_angle=335, label_dist=7]
D = on(ω, 46)
E = intersect(line(A, B), line(C, D)) [label_angle=0, label_dist=8]
F = intersect(line(A, D), line(B, C))
G = intersect(line(A, C), line(B, D)) [label_angle=214, label_dist=7]
ae = segment(A, E)
de = segment(D, E)
af = segment(A, F)
bf = segment(B, F)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]

k = dist(O, G) / (radius(ω) + dist(O, G))
A_1 = homothety(A, G, k) [color=teal, label_angle=90, label_dist=8]
B_1 = homothety(B, G, k) [color=teal, label_angle=225, label_dist=10]
C_1 = homothety(C, G, k) [color=teal, label_angle=10, label_dist=7]
D_1 = homothety(D, G, k) [color=teal, label_angle=210, label_dist=7]
υ = circle(A_1, B_1, C_1) [color=teal]
K = intersect(line(A_1, B_1), line(C_1, D_1)) [color=teal, label_angle=0, label_dist=7]
L = intersect(line(A_1, D_1), line(B_1, C_1)) [color=teal, label_angle=70, label_dist=6]
ak = segment(A_1, K) [color=teal]
dk = segment(D_1, K) [color=teal]
al = segment(A_1, L) [color=teal]
bl = segment(B_1, L) [color=teal]
ke = segment(K, E) [dash=dashed, color=gray]
lf = segment(L, F) [dash=dashed, color=gray]
M = midpoint(K, E) [color=purple, label="", label_angle=255, label_dist=9]
N = midpoint(L, F) [color=purple, label=""]
g = apply(inversion(ω), υ) [color=purple, width=2]

claim M on g
claim N on g
