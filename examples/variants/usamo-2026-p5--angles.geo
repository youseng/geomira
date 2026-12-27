@version 2
@writeup "## USAMO 2026 P5\n\nLet $ABC$ be a triangle. Points $D$, $E$, and $F$ lie on sides $BC$, $CA$, and $AB$, respectively, such that\n\n$$\n\\angle AFE = \\angle BDF = \\angle CED.\n$$\n\nLet $O_A$, $O_B$, and $O_C$ be the circumcenters of triangles $AFE$, $BDF$, and $CED$, respectively. Let $M$, $N$, and $O$ be the circumcenters of triangles $ABC$, $DEF$, and $O_AO_BO_C$, respectively. Prove that $OM = ON$.\n"
@title "USAMO 2026 P5"
# All common angles
# Set 0 < t₀ < 1. The common angle is this fraction of the supplement of the largest vertex angle. Check all three interior cuts.
# Source: https://web.evanchen.cc/exams/USAMO-2026-notes.pdf#page=2

A = (-3.25, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
m_1 = angle(B,A,C)
m_2 = angle(C,B,A)
m_3 = angle(A,C,B)
n_1 = (m_1+m_2+sqrt((m_1-m_2)*(m_1-m_2)))/2
n_2 = (n_1+m_3+sqrt((n_1-m_3)*(n_1-m_3)))/2
t_0 = param(0,1,0.3044734283174093)
θ = t_0*(180-n_2)
a = dist(B, C)
b = dist(C, A)
c = dist(A, B)
x = sin(θ)/sin(θ+angle(B, A, C))
y = sin(θ)/sin(θ+angle(C, B, A))
z = sin(θ)/sin(θ+angle(A, C, B))
d = (a-z*b+z*x*c)/(1+z*x*y)
f = c-y*d
e = b-x*f
D = divide(B, C, d/a)
E = divide(C, A, e/b)
F = divide(A, B, f/c)
p = polygon(D, E, F) [color=teal]
u = mark_angle(A, F, E) [color=teal]
v = mark_angle(B, D, F) [color=teal]
w = mark_angle(C, E, D) [color=teal]
O_A = circumcenter(A, F, E)
O_B = circumcenter(B, D, F)
O_C = circumcenter(C, E, D)
q = polygon(O_A, O_B, O_C) [color=blue]
M = circumcenter(A, B, C)
N = circumcenter(D, E, F)
O = circumcenter(O_A, O_B, O_C)
om = segment(O, M) [color=purple]
on = segment(O, N) [color=purple]

claim OM = ON
