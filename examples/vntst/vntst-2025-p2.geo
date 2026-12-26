@version 2
@writeup "## Vietnam TST 2025 P2\n\nLet $ABC$ be an acute, non-isosceles triangle with orthocenter $H$ . Let $D, E, F$ be the reflections of $H$ over $BC, CA, AB$ , respectively, and let $A', B', C'$ be the reflections of $A, B, C$ over $BC, CA, AB$ , respectively. Let $S$ be the circumcenter of triangle $A'B'C'$ , and let $H'$ be the orthocenter of triangle $DEF$ . Define $J$ as the center of the circle passing through the three projections of $H$ onto the lines $B'C', C'A', A'B'$ . Prove that $HJ$ is parallel to $H'S$ .\n"
@title "Vietnam TST 2025 P2"
# Two reflected triangles and three projections
# Source: https://artofproblemsolving.com/community/c6h3534826

B = (-4, 0) [label_angle=255, label_dist=6]
C = (4, 0)
A = (-3.375, 4.625)
abc = polygon(A, B, C)

H = orthocenter(A, B, C)
D = reflect(H, line(B, C)) [label_angle=226, label_dist=8]
E = reflect(H, line(C, A)) [label_angle=195, label_dist=10]
F = reflect(H, line(A, B)) [label_angle=225, label_dist=7]
A' = reflect(A, line(B, C))
B' = reflect(B, line(C, A))
C' = reflect(C, line(A, B))
@layer reflections [visible=false]
aa = segment(A, A') [color=gray, dash=dashed, layers=reflections]
bb = segment(B, B') [color=gray, dash=dashed, layers=reflections]
cc = segment(C, C') [color=gray, dash=dashed, layers=reflections]
def = polygon(D, E, F) [color=teal]
image = polygon(A', B', C') [color=blue]
S = circumcenter(A', B', C') [label_angle=115, label_dist=8]
H' = orthocenter(D, E, F)
X = foot(H, line(B', C')) [label="", color=blue]
Y = foot(H, line(C', A')) [label="", color=blue]
Z = foot(H, line(A', B')) [label="", color=blue]
hx = segment(H, X) [color=blue, dash=dashed]
hy = segment(H, Y) [color=blue, dash=dashed]
hz = segment(H, Z) [color=blue, dash=dashed]
J = circumcenter(X, Y, Z) [label_angle=225]
j = circle(J, X) [color=blue]
hj = line(H, J) [color=purple]
hs = line(H', S) [color=purple]

claim parallel(hj, hs)
