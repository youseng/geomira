@version 2
@writeup "## China TST 2022 P4\n\nAs shown, in acute triangle $ABC$, $\\angle ACB>2\\angle ABC$, $I$ is the incenter, and $K$ is the reflection of $I$ across $BC$. The extensions of $BA$ and $KC$ intersect at $D$. The line through $B$ parallel to $CI$ meets the minor arc $BC$ of the circumcircle of $\\triangle ABC$ at $E$ ($E\\ne B$). The line through $A$ parallel to $BC$ meets line $BE$ at $F$. Prove that if $BF=CE$, then $AD=FK$.\n"
@title "China TST 2022 P4"
# The reflection of the incenter and two equal lengths
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=82
# Test 1, Day 2, Problem 4. English translation from Chinese.

B = (-3, 0)
C = (2, 0)
t = param(0.72, 0.985, 0.87)
s = t/2
U = homothety(C, B, sqrt(1-s*s)) [hidden]
V = homothety(rotate(C, B, 90), B, s) [hidden]
W = homothety(B, C, 1-t*t) [hidden]
X = homothety(rotate(B, C, -90), C, 2*t) [hidden]
A = intersect(line(B, translate(U, B, V)), line(C, translate(W, C, X)))
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
O = center(ω) [hidden]
I = incenter(A, B, C) [color=teal, label_angle=167]
K = reflect(I, line(B, C)) [color=teal]
ik = segment(I, K) [color=teal, dash=dashed]
ci = segment(C, I) [color=teal]
D = intersect(line(B, A), line(K, C)) [color=purple]
kd = segment(K, D)
ad = segment(A, D) [color=purple, width=2]
E = intersect(ω, parallel(B, line(C, I)), other(B))
F = intersect(parallel(A, line(B, C)), line(B, E)) [color=purple]
af = segment(A, F)
be = segment(B, E) [color=teal]
bf = segment(B, F) [color=teal]
ce = segment(C, E) [color=teal]
u = mark_segment(B, F) [color=teal]
v = mark_segment(C, E) [color=teal]
fk = segment(F, K) [color=purple, width=2]

claim AD = FK
