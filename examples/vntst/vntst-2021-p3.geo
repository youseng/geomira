@version 2
@writeup "## Vietnam TST 2021 P3\n\nLet $ABC$ be a triangle and $N$ be a point that differs from $A,B,C$. Let $A_b$ be the reflection of $A$ through $NB$, and $B_a$ be the reflection of $B$ through $NA$. Similarly, we define $B_c, C_b, A_c, C_a$. Let $m_a$ be the line through $N$ and perpendicular to $B_cC_b$. Define similarly $m_b, m_c$.\n\na) Assume that $N$ is the orthocenter of $\\triangle ABC$, show that the respective reflection of $m_a, m_b, m_c$ through the bisector of angles $\\angle BNC, \\angle CNA, \\angle ANB$ are the same line.\n\nb) Assume that $N$ is the nine-point center of $\\triangle ABC$, show that the respective reflection of $m_a, m_b, m_c$ through $BC, CA, AB$ concur.\n"
@title "Vietnam TST 2021 P3"
# Reflections in three lines through a variable center
# Source: https://artofproblemsolving.com/community/c6h2511194p21256221

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-1.75, 2.875)
abc = polygon(A, B, C)

# Each pair of reflected points shares a color with its perpendicular.
# The purple lines are the reflections of those perpendiculars.
N = orthocenter(A, B, C) [layers=part_a]
O = circumcenter(A, B, C) [hidden]
N' = midpoint(O, N) [label="N", layers=part_b]

B_c = reflect(B, line(N, C)) [label="B_c", color=blue, layers=part_a]
C_b = reflect(C, line(N, B)) [label="C_b", color=blue, layers=part_a]
p_a = segment(B_c, C_b) [color=blue, dash=dashed, layers=part_a]
m_a = perp(N, line(B_c, C_b)) [color=blue, layers=part_a]
r_a = reflect(m_a, bisector(B, N, C)) [color=purple, layers=part_a]

C_a = reflect(C, line(N, A)) [label="C_a", color=teal, layers=part_a]
A_c = reflect(A, line(N, C)) [label="A_c", color=teal, layers=part_a]
p_b = segment(C_a, A_c) [color=teal, dash=dashed, layers=part_a]
m_b = perp(N, line(C_a, A_c)) [color=teal, layers=part_a]
r_b = reflect(m_b, bisector(C, N, A)) [color=purple, layers=part_a]

A_b = reflect(A, line(N, B)) [label="A_b", color=orange, label_angle=135, layers=part_a]
B_a = reflect(B, line(N, A)) [label="B_a", color=orange, layers=part_a]
p_c = segment(A_b, B_a) [color=orange, dash=dashed, layers=part_a]
m_c = perp(N, line(A_b, B_a)) [color=orange, layers=part_a]
r_c = reflect(m_c, bisector(A, N, B)) [color=purple, layers=part_a]

B_c' = reflect(B, line(N', C)) [label="B_c", color=blue, layers=part_b]
C_b' = reflect(C, line(N', B)) [label="C_b", color=blue, layers=part_b]
p_a' = segment(B_c', C_b') [color=blue, dash=dashed, layers=part_b]
m_a' = perp(N', line(B_c', C_b')) [color=blue, layers=part_b]
r_a' = reflect(m_a', line(B, C)) [color=purple, layers=part_b]

C_a' = reflect(C, line(N', A)) [label="C_a", color=teal, label_angle=200, label_dist=10, layers=part_b]
A_c' = reflect(A, line(N', C)) [label="A_c", color=teal, label_angle=130, label_dist=19, layers=part_b]
p_b' = segment(C_a', A_c') [color=teal, dash=dashed, layers=part_b]
m_b' = perp(N', line(C_a', A_c')) [color=teal, layers=part_b]
r_b' = reflect(m_b', line(C, A)) [color=purple, layers=part_b]

A_b' = reflect(A, line(N', B)) [label="A_b", color=orange, label_angle=200, label_dist=15, layers=part_b]
B_a' = reflect(B, line(N', A)) [label="B_a", color=orange, layers=part_b]
p_c' = segment(A_b', B_a') [color=orange, dash=dashed, layers=part_b]
m_c' = perp(N', line(A_b', B_a')) [color=orange, layers=part_b]
r_c' = reflect(m_c', line(A, B)) [color=purple, layers=part_b]

Y = reflect(foot(N, line(B_c, C_b)), bisector(B, N, C)) [hidden]
X = intersect(r_a', r_b') [label="", color=purple, layers=part_b]
