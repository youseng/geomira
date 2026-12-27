@version 2
@writeup "## CMO 2025 P2\n\nLet $ABC$ be a triangle with incenter $I$. Denote the midpoints of $AI$, $AC$ and $CI$ by $L$, $M$ and $N$ respectively. Point $D$ lies on segment $AM$ such that $BC= BD$. Let the incircle of triangle $ABD$ be tangent to $AD$ and $BD$ at $E$ and $F$ respectively. Denote the circumcenter of triangle $AIC$ by $J$, and the circumcircle of triangle $JMD$ by $\\omega$. Lines $MN$ and $JL$ meet $\\omega$ again at $P$ and $Q$ respectively. Prove that $PQ$, $LN$ and $EF$ are concurrent.\n"
@title "CMO 2025 P2"
# Three midpoints and a circle through a circumcenter
# Source: https://sms.math.nus.edu.sg/Simo/CMO/CMO-2024_files/Problems.pdf#page=1
# 40th CMO, held in November 2024.

# Keep D strictly between A and M and both second cuts distinct.

@layer midpoints
A = (0, 5)
B = (8.5, -2.1875)
C = (0, -5)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=0]
L = midpoint(A, I)
M = midpoint(A, C)
N = midpoint(C, I)
ai = segment(A, I) [color=gray, dash=dashed, layers=midpoints]
ci = segment(C, I) [color=gray, dash=dashed, layers=midpoints]
D = intersect(segment(A, M), circle(B, C), near(M)) [label_angle=200, label_dist=17]
bd = segment(B, D)
U = incenter(A, B, D) [hidden]
E = foot(U, A, D) [color=teal]
F = foot(U, B, D) [color=teal]
u = circle(U, E) [color=teal]
J = circumcenter(A, I, C)
ω = circumcircle(J, M, D) [color=blue, label="ω", label_angle=195, label_dist=18]
P = intersect(ω, line(M, N), other(M)) [color=blue, label_angle=92]
Q = intersect(ω, line(J, L), other(J)) [color=blue, label_angle=210, label_dist=24]
pn = segment(P, N) [color=gray]
jl = segment(J, L) [color=gray]
X = intersect(line(P, Q), line(L, N)) [hidden]
px = segment(P, X) [color=purple, width=2]
ln = segment(L, N) [color=purple, width=2]
ex = segment(E, X) [color=purple, width=2]

claim concurrent(line(P, Q), line(L, N), line(E, F))
