@version 2
@writeup "## Malaysian IMO TST 2022 P6\n\nGiven a triangle $ABC$ with $AB=AC$ and circumcenter $O$. Let $D$ and $E$ be midpoints of $AC$ and $AB$ respectively, and let $DE$ intersect $AO$ at $F$. Denote $\\omega$ to be the circle $(BOE)$. Let $BD$ intersect $\\omega$ again at $X$ and let $AX$ intersect $\\omega$ again at $Y$.\n\nSuppose the line parallel to $AB$ passing through $O$ meets $CY$ at $Z$. Prove that the lines $FX$ and $BZ$ meet at $\\omega$.\n"
@title "Malaysian IMO TST 2022 P6"
# Two secants in an isosceles triangle
# Source: https://artofproblemsolving.com/community/c6h2844364p25201955
# Day 2, April 24, 2022. Proposed by Ivan Chan Kai Chin.

B = (-4, 0)
C = (4, 0)
M = midpoint(B, C) [hidden]
A = on(ray(M, rotate(C, M, 90)), 0.78)
abc = polygon(A, B, C)
ab = mark_segment(A, B)
ac = mark_segment(A, C)
O = circumcenter(A, B, C)
D = midpoint(A, C)
E = midpoint(A, B)
de = segment(D, E)
ao = segment(A, O)
F = intersect(de, ao)
ω = circle(B, O, E) [color=blue]
name = text(rotate(B, center(ω), -32), "ω") [color=blue, label_angle=134, label_dist=14]
bd = segment(B, D) [color=teal]
X = intersect(ω, line(B, D), other(B)) [color=blue, label_angle=211, label_dist=18]
Y = intersect(ω, line(A, X), other(X)) [color=blue, label_angle=320, label_dist=15]
ay = segment(A, Y) [color=teal]
Z = intersect(parallel(O, line(A, B)), line(C, Y)) [color=teal]
cz = segment(C, Z) [color=teal]
oz = segment(O, Z) [color=teal]
T = intersect(line(F, X), line(B, Z)) [color=purple, label=""]
ft = segment(F, T) [color=purple, width=2]
bz = segment(B, Z) [color=purple, width=2]

claim T on ω
