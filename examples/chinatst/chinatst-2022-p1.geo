@version 2
@writeup "## China TST 2022 P1\n\nAs shown, let convex hexagon $ABCDEF$ be inscribed in a circle. The extensions of $AB$ and $DC$ meet at $G$, and the extensions of $AF$ and $DE$ meet at $H$. Let $M$ and $N$ be the circumcenters of $\\triangle BCG$ and $\\triangle EFH$, respectively. Prove that lines $BE$, $CF$, and $MN$ are concurrent.\n"
@title "China TST 2022 P1"
# A cyclic hexagon with two pairs of sides extended
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=82
# Test 1, Day 1, Problem 1. English translation from Chinese.

@layer circumcircles
O = (0, 0) [hidden]
ω = circle(O, 4) [color=blue]
A = on(ω, 73)
B = on(ω, 133)
C = on(ω, 207) [label_angle=240]
D = on(ω, 246)
E = on(ω, 299) [label_angle=240, label_dist=11]
F = on(ω, 9)
p = polygon(A, B, C, D, E, F)
G = intersect(line(A, B), line(D, C))
H = intersect(line(A, F), line(D, E))
bg = segment(B, G)
cg = segment(C, G)
fh = segment(F, H)
eh = segment(E, H)
M = circumcenter(B, C, G) [color=teal]
N = circumcenter(E, F, H) [color=teal]
u = circle(M, G) [color=teal, dash=dashed, layers=circumcircles]
v = circle(N, H) [color=teal, dash=dashed, layers=circumcircles]
be = segment(B, E)
cf = segment(C, F)
mn = segment(M, N) [color=purple, width=2]
T = intersect(be, cf) [color=purple, label=""]

claim concurrent(line(B, E), line(C, F), line(M, N))
