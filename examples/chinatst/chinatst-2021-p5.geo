@version 2
@writeup "## China TST 2021 P5\n\nAs shown, $AB,AC$ are tangent to circle $\\Omega$ at $B,C$, respectively. $D$ is the midpoint of $AC$ and $O$ is the circumcenter of $\\triangle ABC$. Circle $\\Gamma$ passes through $A,C$, meets the minor arc $BC$ of circle $\\Omega$ again at $P$, and meets side $AB$ at $Q$. It is known that the midpoint $R$ of the minor arc $PQ$ satisfies $CR\\perp AB$. Let $L$ be the intersection of rays $PQ$ and $CA$. Let $M$ be the midpoint of $AL$, $N$ the midpoint of $DR$, and $MX\\perp ON$ at $X$. Prove that the circumcircle of $\\triangle DNX$ passes through the center of $\\Gamma$.\n"
@title "China TST 2021 P5"
# A minor arc with its midpoint on a perpendicular
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=77
# Test 1, Day 2, Problem 5. English translation from Chinese.

# Slide J along AB in parameter. Require both stated minor arcs, CR perpendicular to AB and both indicated ray incidences for L.

A = (0, 6) [label_angle=175, label_dist=6]
B = (-4.4, -0.7)
@layer parameter [visible=false]
J = on(segment(A, B), 0.8610932973067824) [color=purple, layers=parameter]
t = sqrt(3/5)*ratio(A, J, A, B)
U = homothety(rotate(A, B, -90), B, t) [hidden]
Ω = circle(U, B) [color=blue]
C = reflect(B, line(A, U)) [label_angle=90]
ab = segment(A, B)
ac = segment(A, C)
D = midpoint(A, C) [label_angle=225]
O = circumcenter(A, B, C)
q = (2-sqrt(1+2*t*t+5*t*t*t*t))/(1+t*t)
Q = divide(A, B, q) [label_angle=156]
Γ = circle(A, C, Q) [color=teal, label="Γ", label_angle=44, label_dist=15]
P = intersect(Γ, Ω, other(C)) [color=teal, label_angle=227]
name = text(reflect(P, U), "Ω") [color=blue, label_angle=322, label_dist=16]
R = arc_midpoint(Γ, P, Q) [color=teal, label_angle=240, label_dist=7]
cr = segment(C, R)
L = intersect(ray(P, Q), ray(C, A)) [label_angle=90]
pl = segment(P, L)
al = segment(A, L)
M = midpoint(A, L)
N = midpoint(D, R)
dr = segment(D, R)
X = foot(M, line(O, N))
ox = segment(O, X)
mx = segment(M, X)
H = center(Γ) [color=purple, label=""]
ω = circle(D, N, X) [color=purple, dash=dashed]

claim H on ω
