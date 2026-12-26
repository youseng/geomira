@version 2
@writeup "## China TST 2016 P7\n\n$P$ is a point in the interior of acute triangle $ABC$. $D,E,F$ are the reflections of $P$ across $BC,CA,AB$ respectively. Rays $AP,BP,CP$ meet the circumcircle of $\\triangle ABC$ at $L,M,N$ respectively. Prove that the circumcircles of $\\triangle PDL,\\triangle PEM,\\triangle PFN$ meet at a point $T$ different from $P$.\n"
@title "China TST 2016 P7"
# Reflections of an interior point and three circumcircles
# Source: https://artofproblemsolving.com/community/c6h1214687p6037745
# Test 2, Day 1, Problem 1.

@layer reflections
A = (2.2, 4.45)
B = (-4, 0)
C = (4, 0)
P = (1.04, 1.05)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
D = reflect(P, line(B, C)) [color=blue, label_angle=331]
E = reflect(P, line(C, A)) [color=teal]
F = reflect(P, line(A, B)) [color=purple, label_angle=120, label_dist=14]
pd = segment(P, D) [color=blue, dash=dashed, layers=reflections]
pe = segment(P, E) [color=teal, dash=dashed, layers=reflections]
pf = segment(P, F) [color=purple, dash=dashed, layers=reflections]
L = intersect(ω, line(A, P), other(A)) [color=blue]
M = intersect(ω, line(B, P), other(B)) [color=teal]
N = intersect(ω, line(C, P), other(C)) [color=purple]
al = segment(A, L)
bm = segment(B, M)
cn = segment(C, N)
u = circumcircle(P, D, L) [color=blue]
v = circumcircle(P, E, M) [color=teal]
w = circumcircle(P, F, N) [color=purple]
T = intersect(u, v, other(P))

claim T on w
