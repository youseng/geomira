@version 2
@writeup "## Iran TST 2025 P7\n\nGiven is a right triangle $ABC$ with $\\angle A=90^\\circ$. Let $M$ be the midpoint of $BC$ and $P$ be an arbitrary point on $AM$. The reflection of $BP$ with respect to $AB$ intersects the lines $AC$ and $AM$ at $T$ and $Q$, respectively. Let the circumcircles of $BPQ$ and $ABC$ meet for the second time at $F$. Prove that the circumcenter of $CFT$ lies on $BQ$.\n"
@title "Iran TST 2025 P7"
# Full median line
# Slide P on the line through A and M if extensions are allowed, keeping the circles and cuts distinct.
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

A = (0, 0) [label_angle=300, label_dist=12]
B = (6, 0) [label_angle=340, label_dist=12]
C = on(ray(A, rotate(B, A, 90)), 13/6)
abc = polygon(A, B, C)
M = midpoint(B, C)
am = segment(A, M) [color=gray]
P = on(line(A, M), 27/50)
bp = segment(B, P)
R = reflect(P, line(A, B)) [hidden]
bq = line(B, R) [color=teal]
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

claim O on bq
