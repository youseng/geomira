@version 2
@writeup "## China TST 2022 P4\n\nAs shown, in acute triangle $ABC$, $\\angle ACB>2\\angle ABC$, $I$ is the incenter, and $K$ is the reflection of $I$ across $BC$. The extensions of $BA$ and $KC$ intersect at $D$. The line through $B$ parallel to $CI$ meets the minor arc $BC$ of the circumcircle of $\\triangle ABC$ at $E$ ($E\\ne B$). The line through $A$ parallel to $BC$ meets line $BE$ at $F$. Prove that if $BF=CE$, then $AD=FK$.\n"
@title "China TST 2022 P4"
# The reflection of the incenter and two equal lengths
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=82
# Test 1, Day 2, Problem 4. English translation from Chinese.

# Slide J horizontally in parameter. The whole line gives the acute range.
# The lower bound, shown to 14 decimals, is arcsin(t/2) where t(1+t)^2 = 2.

B = (-3, 0)
C = (2, 0)
@layer parameter [visible=false]
J = on(line((-2, -3), (-1, -3)), 0.2564296306991271) [color=blue, label="angle B", label_angle=90, label_dist=12, layers=parameter]
zβ = tan(angle((-3, -2), (-2, -2), J)/2)
β = (20.353446815337414 + 30 * zβ)/(1 + zβ)
W_1 = homothety(rotate(C, B, 90), B, 2*sin(β)) [hidden]
A = intersect(ray(B, rotate(C, B, β)), reflect(ray(C, B), line(C, W_1)))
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

assume acute(A, B, C)
claim BF = CE
# claim parallel(line(B, E), line(C, I))
