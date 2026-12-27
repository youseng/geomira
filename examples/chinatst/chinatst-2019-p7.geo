@version 2
@writeup "## China TST 2019 P7\n\n$AB$ and $AC$ are tangents to a circle $\\omega$ with center $O$ at $B,C$ respectively. Point $P$ is a variable point on minor arc $BC$. The tangent at $P$ to $\\omega$ meets $AB,AC$ at $D,E$ respectively. $AO$ meets $BP,CP$ at $U,V$ respectively. The line through $P$ perpendicular to $AB$ intersects $DV$ at $M$, and the line through $P$ perpendicular to $AC$ intersects $EU$ at $N$. Prove that as $P$ varies, $MN$ passes through a fixed point.\n"
@title "China TST 2019 P7"
# A tangent moving along the minor arc between two contact points
# Source: https://artofproblemsolving.com/community/c6h1800001p11945476
# Test 2, Day 1, Problem 1.

# Slide P on the minor arc, avoiding the endpoints and the midpoint where M and N coincide.

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = (0, 10.9)
B = tangent_point(A, ω, same_side(rotate(A, O, 90), line(A, O)))
C = reflect(B, line(A, O))
P = on(arc(B, arc_midpoint(ω, B, C), C), 56) [color=teal]
name = text(rotate(B, O, 93), "ω") [color=blue, label_angle=245, label_dist=15]
ab = segment(A, B)
ac = segment(A, C)
ao = segment(A, O)
g = tangent(P, ω) [hidden]
D = intersect(g, line(A, B))
E = intersect(g, line(A, C))
de = segment(D, E) [color=teal, width=2]
U = intersect(line(A, O), line(B, P))
V = intersect(line(A, O), line(C, P))
bp = segment(B, P)
cp = segment(C, P)
pv = segment(P, V) [dash=dashed]
M = intersect(perp(P, line(A, B)), line(D, V)) [color=purple, label_angle=91]
N = intersect(perp(P, line(A, C)), line(E, U)) [color=purple]
pm = segment(P, M) [color=teal]
pn = segment(P, N) [color=teal]
mv = segment(M, V)
eu = segment(E, U)
mn = line(M, N) [color=purple, width=2]
