@version 2
@writeup "## Iran TST 2025 P7\n\nGiven is a right triangle $ABC$ with $\\angle A=90^\\circ$. Let $M$ be the midpoint of $BC$ and $P$ be an arbitrary point on $AM$. The reflection of $BP$ with respect to $AB$ intersects the lines $AC$ and $AM$ at $T$ and $Q$, respectively. Let the circumcircles of $BPQ$ and $ABC$ meet for the second time at $F$. Prove that the circumcenter of $CFT$ lies on $BQ$.\n"
@title "Iran TST 2025 P7"
# The reflection of a line through a vertex
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

# Slide C along the open perpendicular ray. Keep P between A and M and Q finite.

# Exam 2, problem 1.

# 2025 Team Selection Test, p. 17.

A = (0, 0) [label_angle=300, label_dist=12]
B = (6, 0) [label_angle=340, label_dist=12]
C = on(ray(A, rotate(B, A, 90)), 13/6)
abc = polygon(A, B, C)
M = midpoint(B, C)
am = segment(A, M) [color=gray]
P = on(am, 27/50)
bp = segment(B, P)
bq = reflect(line(B, P), line(A, B)) [color=teal]
T = intersect(bq, line(A, C))
Q = intersect(bq, line(A, M))
qa = segment(Q, A) [color=gray]
at = segment(A, T)
w = circumcircle(A, B, C) [color=blue]
u = circumcircle(B, P, Q) [color=teal]
F = intersect(u, w, other(B)) [label_angle=160, label_dist=10]
O = circumcenter(C, F, T) [label="", color=purple]
v = circle(O, C) [color=purple]
cf = segment(C, F) [color=gray]
ft = segment(F, T) [color=gray]
R = reflect(P, line(A, B)) [hidden]

claim O on bq
