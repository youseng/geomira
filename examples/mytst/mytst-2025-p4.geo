@version 2
@writeup "## Malaysian IMO TST 2025 P4\n\nLet $ABC$ be a triangle, with incenter $I$ and $A$-excenter $J$. The lines $BI,CI,BJ$ and $CJ$ intersect the circumcircle of $ABC$ at $P,Q,R$ and $S$ respectively. Let $IM,JN$ be diameters in the circumcircles of triangles $IPQ$ and $JRS$ respectively.\n\nProve that $\\angle BAM+\\angle CAN=180^\\circ$.\n"
@title "Malaysian IMO TST 2025 P4"
# Diameters through the incenter and an excenter
# Source: https://artofproblemsolving.com/community/c4305847
# Day 2, March 4, 2025. Proposed by Ivan Chan Kai Chin.

A = (3.5, 12.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circle(A, B, C) [color=gray]
I = incenter(A, B, C) [color=blue]
J = excenter(A, B, C) [color=teal]
P = intersect(ω, line(B, I), other(B)) [color=blue]
Q = intersect(ω, line(C, I), other(C)) [color=blue]
R = intersect(ω, line(B, J), other(B)) [color=teal]
S = intersect(ω, line(C, J), other(C)) [color=teal]
bp = segment(B, P) [color=blue]
cq = segment(C, Q) [color=blue]
rj = segment(R, J) [color=teal]
sj = segment(S, J) [color=teal]
μ = circle(I, P, Q) [color=blue]
ν = circle(J, R, S) [color=teal]
M = reflect(I, center(μ)) [color=blue]
N = reflect(J, center(ν)) [color=teal]
im = segment(I, M) [color=blue, dash=dashed]
jn = segment(J, N) [color=teal, dash=dashed]
am = segment(A, M) [color=purple, width=2]
an = segment(A, N) [color=purple, width=2]

claim ∠BAM + ∠CAN = 180°
