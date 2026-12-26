@version 2
@writeup "## Iran TST 2024 P2\n\nIn the triangle $ABC$, $\\angle BAC=90^\\circ$ and $AC=2AB$. $M$ is the midpoint of $BC$, and $I$ is the incenter of $ABC$. The perpendicular line from $M$ to $BI$ intersects $BI$ and $AC$ at the points $H$ and $K$, respectively. The ray $IK$ meets the circumcircle of $ABC$ at $F$. Let $FH$ meet the circumcircle of $ABC$ again at $S$. Prove that $SM$ is tangent to the incircle of $ABC$.\n"
@title "Iran TST 2024 P2"
# A right triangle with one leg twice the other
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 1, day 1, problem 2.

# 2024 Team Selection Test, p. 13.

A = (0, 0)
B = (4, 0)
C = homothety(rotate(B, A, 90), A, 2)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=160, label_dist=10]
I = incenter(A, B, C)
bi = segment(B, I) [color=gray]
H = foot(M, line(B, I)) [label_angle=5, label_dist=11]
ih = segment(I, H) [color=gray]
K = intersect(line(M, H), line(A, C)) [label_angle=130, label_dist=15]
mk = segment(M, K) [color=gray]
w = circumcircle(A, B, C) [color=blue]
F = intersect(ray(I, K), w, near(K))
fi = segment(F, I) [color=blue]
S = intersect(line(F, H), w, other(F))
fs = segment(F, S) [color=blue]
u = circle(I, dist(I, line(A, B))) [color=teal]
sm = line(S, M) [color=purple]

claim tangent(SM, u)
