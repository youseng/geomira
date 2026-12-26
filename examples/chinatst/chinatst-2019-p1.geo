@version 2
@writeup "## China TST 2019 P1\n\n$ABCDE$ is a cyclic pentagon, with circumcentre $O$. $AB=AE=CD$. $I$ midpoint of $BC$. $J$ midpoint of $DE$. $F$ is the orthocentre of $\\triangle ABE$, and $G$ the centroid of $\\triangle AIJ$.$CE$ intersects $BD$ at $H$, $OG$ intersects $FH$ at $M$. Show that $AM\\perp CD$.\n"
@title "China TST 2019 P1"
# Two midpoints, an orthocenter and a centroid in a cyclic pentagon
# Source: https://artofproblemsolving.com/community/c6h1804203p11992841
# Test 1, Day 1, Problem 1.

@layer medians
O = (0, 0)
ω = circle(O, 5) [color=blue]
A = on(ω, 90) [label_angle=25, label_dist=12]
B = on(ω, 174)
C = on(ω, 205)
D = rotate(C, O, angle(A, O, B))
E = reflect(B, line(A, O))
p = polygon(A, B, C, D, E)
I = midpoint(B, C) [label_angle=315]
J = midpoint(D, E)
be = segment(B, E) [color=gray]
F = orthocenter(A, B, E) [color=teal]
G = centroid(A, I, J) [color=teal]
ai = segment(A, I) [color=gray, dash=dashed, layers=medians]
aj = segment(A, J) [color=gray, dash=dashed, layers=medians]
ij = segment(I, J) [color=gray, dash=dashed, layers=medians]
ce = segment(C, E)
bd = segment(B, D)
H = intersect(ce, bd)
M = intersect(line(O, G), line(F, H)) [color=purple, label_angle=0]
om = segment(O, M) [color=teal]
fh = segment(F, H) [color=teal]
am = segment(A, M) [color=purple, width=2]

claim AM ⟂ CD
