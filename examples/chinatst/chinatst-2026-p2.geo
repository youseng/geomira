@version 2
@writeup "## China TST 2026 P2\n\nGiven a circle $\\Omega$, two points $A, B$ on $\\Omega$, and a point $C$ inside $\\Omega$ such that $\\angle ACB = 90^\\circ$ and $AC < BC$. Let $M$ be the midpoint of $AB$, and let $P$ be a moving point on the major arc $AB$ such that $\\angle CMP > 90^\\circ$. Define $Q$ by $CQ \\parallel PM$ and $\\angle QPM = \\angle MCP$. Prove that there exists a fixed point $K$ in the plane such that we always have $\\angle PQK = \\angle PCK$.\n"
@title "China TST 2026 P2"
# A moving point on the major arc with two equal angles
# Source: https://artofproblemsolving.com/community/c6h3790832p37427170
# Test 1, Day 1, Problem 2.

# Retain the stated major arc, the interior choice of C and the obtuse angle CMP.

O = (0, 0) [hidden]
Ω = circle(O, 5) [color=blue]
A = on(Ω, 147)
B = on(Ω, 33)
ab = segment(A, B)
M = midpoint(A, B)
C = on(circle(M, A), 223)
ac = segment(A, C)
bc = segment(B, C)
r = mark_right(A, C, B)
cm = segment(C, M)
P = on(Ω, 352) [color=teal]
pm = segment(P, M) [color=teal, width=2]
cp = segment(C, P)
Q = translate(C, apply(inversion(circle(M, A)), P), P) [color=purple]
cq = segment(C, Q) [color=teal, width=2]
pq = segment(P, Q) [color=purple]
u = mark_angle(Q, P, M, 2) [color=purple]
v = mark_angle(M, C, P, 2) [color=purple]
name = text(rotate(B, O, -88), "Ω") [color=blue, label_angle=305, label_dist=16]
