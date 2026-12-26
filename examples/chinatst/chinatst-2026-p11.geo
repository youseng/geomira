@version 2
@writeup "## China TST 2026 P11\n\nLet $ABCD$ be a convex quadrilateral. The incircle of $\\triangle ABC$ touches $AB$ and $BC$ at $S$ and $T$, respectively; the incircle of $\\triangle BCD$ touches $BC$ and $CD$ at $U$ and $V$, respectively; the incircle of $\\triangle CDA$ touches $CD$ and $DA$ at $X$ and $Y$, respectively; the incircle of $\\triangle DAB$ touches $DA$ and $AB$ at $Z$ and $W$, respectively; the $A$-excircle of $\\triangle DAB$ touches $DA$ and $AB$ at $E$ and $F$, respectively; and the $C$-excircle of $\\triangle BCD$ touches $BC$ and $CD$ at $G$ and $H$, respectively. Prove that if the quadrilateral formed by lines $SY$, $TX$, $UW$ and $VZ$ is cyclic, then $E$, $F$, $G$ and $H$ are concyclic.\n"
@title "China TST 2026 P11"
# Eight incircle contacts, four excircle contacts and a cyclic quadrilateral
# Source: https://artofproblemsolving.com/community/c6h3795164p37494678
# Test 1, Day 4, Problem 11.

@layer incircles
@layer excircles [visible=false]
@layer chords
@layer conclusion
B = (-4, 0)
D = (4, 0)
M = midpoint(B, D) [hidden]
N = rotate(D, M, 90) [hidden]
u = param(1.21, 1.43, 1.34)
v = param(0.035, 0.17, 0.08)
w = param(1.45, 1.8, 1.5)
A = translate(homothety(D, M, u*v), M, homothety(N, M, sqrt((u*u-1)*(1-v*v))))
C = translate(homothety(D, M, w*v), M, homothety(N, M, -sqrt((w*w-1)*(1-v*v))))
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=gray, dash=dashed, opacity=0.6, layers=incircles]
bd = segment(B, D) [color=gray, dash=dashed, opacity=0.6, layers=incircles]
I_1 = incenter(A, B, C) [hidden]
I_2 = incenter(B, C, D) [hidden]
I_3 = incenter(C, D, A) [hidden]
I_4 = incenter(D, A, B) [hidden]
S = foot(I_1, A, B) [color=teal]
T = foot(I_1, B, C) [color=teal]
U = foot(I_2, B, C) [color=teal]
V = foot(I_2, C, D) [color=teal]
X = foot(I_3, C, D) [color=teal, label_angle=337, label_dist=10]
Y = foot(I_3, D, A) [color=teal]
Z = foot(I_4, D, A) [color=teal]
W = foot(I_4, A, B) [color=teal]
ω_1 = circle(I_1, S) [color=teal, opacity=0.45, layers=incircles]
ω_2 = circle(I_2, U) [color=teal, opacity=0.45, layers=incircles]
ω_3 = circle(I_3, X) [color=teal, opacity=0.45, layers=incircles]
ω_4 = circle(I_4, Z) [color=teal, opacity=0.45, layers=incircles]
J_1 = excenter(A, D, B) [hidden]
J_2 = excenter(C, B, D) [hidden]
E = foot(J_1, D, A) [color=purple]
F = foot(J_1, A, B) [color=purple]
G = foot(J_2, B, C) [color=purple]
H = foot(J_2, C, D) [color=purple]
de = segment(D, E)
bf = segment(B, F)
bg = segment(B, G)
dh = segment(D, H)
γ_1 = circle(J_1, E) [color=purple, opacity=0.6, layers=excircles]
γ_2 = circle(J_2, G) [color=purple, opacity=0.6, layers=excircles]
sy = segment(S, Y) [color=blue, layers=chords]
tx = segment(T, X) [color=blue, layers=chords]
uw = segment(U, W) [color=blue, layers=chords]
vz = segment(V, Z) [color=blue, layers=chords]
P = intersect(line(S, Y), line(V, Z)) [color=blue, label="", layers=chords]
Q = intersect(line(V, Z), line(T, X)) [color=blue, label="", layers=chords]
R = intersect(line(T, X), line(U, W)) [color=blue, label="", layers=chords]
L = intersect(line(U, W), line(S, Y)) [color=blue, label="", layers=chords]
p = polygon(P, Q, R, L) [color=blue, width=2, layers=chords]
ν = circle(P, Q, R) [color=blue, layers=chords]
μ = circle(E, F, G) [color=purple, dash=dashed, layers=conclusion]

claim EFGH cyclic
