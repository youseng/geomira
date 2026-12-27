@version 2
@writeup "## USA TSTST 2021 P6\n\nTriangles $ABC$ and $DEF$ share circumcircle $\\Omega$ and incircle $\\omega$ so that points $A, F$, $B, D, C$, and $E$ occur in this order along $\\Omega$. Let $\\Delta_A$ be the triangle formed by lines $AB, AC$, and $EF$, and define triangles $\\Delta_B, \\Delta_C, \\ldots, \\Delta_F$ similarly. Furthermore, let $\\Omega_A$ and $\\omega_A$ be the circumcircle and incircle of triangle $\\Delta_A$, respectively, and define circles $\\Omega_B, \\omega_B, \\ldots, \\Omega_F, \\omega_F$ similarly.\n\n(a) Prove that the two common external tangents to circles $\\Omega_A$ and $\\Omega_D$ and the two common external tangents to circles $\\omega_A$ and $\\omega_D$ are either concurrent or pairwise parallel.\n\n(b) Suppose that these four lines meet at point $T_A$, and define points $T_B$ and $T_C$ similarly. Prove that points $T_A, T_B$, and $T_C$ are collinear.\n"
@title "USA TSTST 2021 P6"
# Two triangles sharing an incircle and a circumcircle
# Source: https://web.evanchen.cc/exams/TSTST-2021.pdf

# Keep A,F,B,D,C,E in cyclic order. Equal radii give a direction at infinity for part (a), outside the finite-intersection case in (b).

# Toggle the other two pairs of triangles in Layers.
@layer pairB [visible=false]
@layer pairC [visible=false]
A = (-3.25, 3.75) [label_angle=60, label_dist=27]
B = (-4, 0)
C = (4, 0)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
ω = incircle(A, B, C) [color=gray, label="ω", label_angle=90, label_dist=7]
abc = polygon(A, B, C)
D = on(Ω, -98)
E = intersect(Ω, tangent_from(D, ω, orient(-)), other(D))
F = intersect(Ω, tangent_from(D, ω, orient(+)), other(D)) [label_angle=225]
def = polygon(D, E, F)
L = intersect(line(A, B), line(E, F)) [label=""]
M = intersect(line(A, B), line(D, F)) [hidden]
N = intersect(line(B, C), line(D, F)) [label=""]
R = intersect(line(B, C), line(D, E)) [label=""]
S = intersect(line(C, A), line(D, E)) [hidden]
T = intersect(line(C, A), line(E, F)) [label=""]
Ω_A = circumcircle(A, L, T) [color=blue]
Ω_D = circumcircle(D, N, R) [color=blue]
l_A = tangent(Ω_A, Ω_D, along(-), orient(+)) [color=blue]
m_A = tangent(Ω_A, Ω_D, along(-), orient(-)) [color=blue]
ω_A = incircle(A, L, T) [color=teal]
ω_D = incircle(D, N, R) [color=teal]
n_A = tangent(ω_A, ω_D, along(-), orient(+)) [color=teal]
p_A = tangent(ω_A, ω_D, along(-), orient(-)) [color=teal]
T_A = exsimilicenter(Ω_A, Ω_D)
Ω_B = circumcircle(B, M, N) [color=blue, layers=pairB]
Ω_E = circumcircle(E, S, T) [color=blue, layers=pairB]
l_B = tangent(Ω_B, Ω_E, along(-), orient(+)) [color=blue, layers=pairB]
m_B = tangent(Ω_B, Ω_E, along(-), orient(-)) [color=blue, layers=pairB]
ω_B = incircle(B, M, N) [color=teal, layers=pairB]
ω_E = incircle(E, S, T) [color=teal, layers=pairB]
n_B = tangent(ω_B, ω_E, along(-), orient(+)) [color=teal, layers=pairB]
p_B = tangent(ω_B, ω_E, along(-), orient(-)) [color=teal, layers=pairB]
T_B = exsimilicenter(Ω_B, Ω_E)
Ω_C = circumcircle(C, R, S) [color=blue, layers=pairC]
Ω_F = circumcircle(F, L, M) [color=blue, layers=pairC]
l_C = tangent(Ω_C, Ω_F, along(-), orient(+)) [color=blue, layers=pairC]
m_C = tangent(Ω_C, Ω_F, along(-), orient(-)) [color=blue, layers=pairC]
ω_C = incircle(C, R, S) [color=teal, layers=pairC]
ω_F = incircle(F, L, M) [color=teal, layers=pairC]
n_C = tangent(ω_C, ω_F, along(-), orient(+)) [color=teal, layers=pairC]
p_C = tangent(ω_C, ω_F, along(-), orient(-)) [color=teal, layers=pairC]
T_C = exsimilicenter(Ω_C, Ω_F)
g = line(T_A, T_B) [color=purple]
J_A = exsimilicenter(ω_A, ω_D) [hidden]
J_B = exsimilicenter(ω_B, ω_E) [hidden]
J_C = exsimilicenter(ω_C, ω_F) [hidden]

claim T_A, T_B, T_C collinear
