@version 2
@writeup "## Vietnam TST 2021 P3\n\nLet $ABC$ be a triangle and $N$ be a point that differs from $A,B,C$. Let $A_b$ be the reflection of $A$ through $NB$, and $B_a$ be the reflection of $B$ through $NA$. Similarly, we define $B_c, C_b, A_c, C_a$. Let $m_a$ be the line through $N$ and perpendicular to $B_cC_b$. Define similarly $m_b, m_c$.\n\na) Assume that $N$ is the orthocenter of $\\triangle ABC$, show that the respective reflection of $m_a, m_b, m_c$ through the bisector of angles $\\angle BNC, \\angle CNA, \\angle ANB$ are the same line.\n\nb) Assume that $N$ is the nine-point center of $\\triangle ABC$, show that the respective reflection of $m_a, m_b, m_c$ through $BC, CA, AB$ concur.\n"
@title "Vietnam TST 2021 P3"
# Reflections in three lines through a variable center
# Source: https://artofproblemsolving.com/community/c6h2511194p21256221

# Primes distinguish the points of part (b) from those of part (a). Toggle one part at a time.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-1.75, 2.875)
abc = polygon(A, B, C)

# Each pair of reflected points shares a color with its perpendicular.
# The purple lines are the reflections of those perpendiculars.
command reflectedPair(P, Q, Z)
  result U = reflect(P, line(Z, Q))
  result V = reflect(Q, line(Z, P))
  result e = segment(U, V) [dash=dashed]
  result g = perp(Z, line(U, V))
end

N = orthocenter(A, B, C) [layers=part_a]
N' = ninepoint_center(A, B, C) [label="N", layers=part_b]

B_c, C_b, p_a, m_a = reflectedPair(B, C, N) [color=blue, layers=part_a]
r_a = reflect(m_a, bisector(B, N, C)) [color=purple, layers=part_a]

C_a, A_c, p_b, m_b = reflectedPair(C, A, N) [color=teal, layers=part_a]
r_b = reflect(m_b, bisector(C, N, A)) [color=purple, layers=part_a]

A_b, B_a, p_c, m_c = reflectedPair(A, B, N) [color=orange, layers=part_a]
r_c = reflect(m_c, bisector(A, N, B)) [color=purple, layers=part_a]

B_c', C_b', p_a', m_a' = reflectedPair(B, C, N') [color=blue, layers=part_b]
r_a' = reflect(m_a', line(B, C)) [color=purple, layers=part_b]

C_a', A_c', p_b', m_b' = reflectedPair(C, A, N') [color=teal, layers=part_b]
r_b' = reflect(m_b', line(C, A)) [color=purple, layers=part_b]

A_b', B_a', p_c', m_c' = reflectedPair(A, B, N') [color=orange, layers=part_b]
r_c' = reflect(m_c', line(A, B)) [color=purple, layers=part_b]

Y = reflect(foot(N, line(B_c, C_b)), bisector(B, N, C)) [hidden]
X = intersect(r_a', r_b') [label="", color=purple, layers=part_b]
O = circumcenter(A, B, C) [hidden]
