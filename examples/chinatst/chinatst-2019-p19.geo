@version 2
@writeup "## China TST 2019 P19\n\nCyclic quadrilateral $ABCD$ has circumcircle $(O)$. Points $M$ and $N$ are the midpoints of $BC$ and $CD$, and  $E$ and $F$ lie on $AB$ and $AD$ respectively such that $EF$ passes through $O$ and $EO=OF$.  Let $EN$ meet $FM$ at $P$. Denote $S$ as the circumcenter of $\\triangle PEF$. Line $PO$ intersects $AD$ and $BA$ at $Q$ and $R$ respectively. Suppose $OSPC$ is a parallelogram.  Prove that $AQ=AR$.\n"
@title "China TST 2019 P19"
# A parallelogram involving two circumcenters
# Source: https://artofproblemsolving.com/community/c6h1818480p12139797
# Test 4, Day 1, Problem 1.

# Slide J strictly inside OV in parameter. The parallelogram and midpoint incidences imply BC = CD. Recheck the parallelogram with the independently constructed P and S.

@layer circumcircle
O = (0, 0)
V = (0, 5) [hidden]
ω = circle(O, V) [color=blue]
@layer parameter [visible=false]
J = on(segment(O, V), 0.9756744952161864) [color=purple, layers=parameter]
s = (sqrt(5)-1)*ratio(O, J, O, V)/2
U = homothety(V, O, s*s*s/(1-2*s*s)) [hidden]
F = homothety(rotate(V, O, -90), O, sqrt(1-s*s))
E = reflect(F, O)
A = intersect(ω, perp(U, line(O, V)), same_side(F, line(O, V)))
B = intersect(ω, line(A, E), other(A))
D = intersect(ω, line(A, F), other(A))
C = intersect(ω, perp_bisector(B, D), opposite_side(A, line(B, D)))
abcd = polygon(A, B, C, D)
M = midpoint(B, C)
N = midpoint(C, D)
ef = segment(E, F)
en = segment(E, N)
fm = segment(F, M)
P = intersect(en, fm)
S = circumcenter(P, E, F) [color=teal]
u = circumcircle(P, E, F) [color=teal, dash=dashed, layers=circumcircle]
p = polygon(O, S, P, C) [color=teal]
Q = intersect(line(P, O), line(A, D)) [color=purple]
R = intersect(line(P, O), line(B, A)) [color=purple]
pq = segment(P, Q) [color=purple]
aq = segment(A, Q) [color=purple, width=2]
ar = segment(A, R) [color=purple, width=2]

claim AQ = AR
