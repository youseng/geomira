@version 2
@writeup "## Vietnam TST 2017 P4\n\nTriangle $ABC$ is inscribed in circle $(O)$. $A$ varies on $(O)$ such that $AB>BC$. $M$ is the midpoint of $AC$. The circle with diameter $BM$ intersects $(O)$ at $R$. $RM$ intersects $(O)$ at $Q$ and intersects $BC$ at $P$. The circle with diameter $BP$ intersects $AB$, $BO$ at $K$, $S$ in this order.\n\na. Prove that $SR$ passes through the midpoint of $KP$.\n\nb. Let $N$ be the midpoint of $BC$. The radical axis of circles with diameters $AN$, $BM$ intersects $SR$ at $E$. Prove that $ME$ always passes through a fixed point.\n"
@title "Vietnam TST 2017 P4"
# Circles on three diameters and a moving vertex
# Source: https://artofproblemsolving.com/community/c6h1411386p7930359

# Keep K and S distinct from B and vary A alone when checking the fixed point of ME.

# Day 2, problem 1.

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 1/4)
w = circle(O, B) [color=gray]
A = on(w, 47)
abc = polygon(A, B, C)
M = midpoint(A, C)
u = diameter_circle(B, M) [color=blue]
bm = segment(B, M) [color=blue, dash=dashed]
R = intersect(u, w, other(B))
Q = intersect(line(R, M), w, other(R))
P = intersect(line(R, M), line(B, C))
rq = segment(R, Q) [color=gray]
v = diameter_circle(B, P) [color=teal]
K = foot(P, A, B)
S = foot(P, B, O) [label_angle=125]
bs = segment(B, S) [color=teal]
kp = segment(K, P) [color=teal]
T = midpoint(K, P) [color=teal, label=""]
sr = line(S, R) [color=purple]
N = midpoint(B, C)
s = diameter_circle(A, N) [color=blue]
an = segment(A, N) [color=blue, dash=dashed]
r = radical_axis(s, u) [color=blue]
E = intersect(r, sr)
me = line(M, E) [color=purple]

claim T on sr
