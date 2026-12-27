@version 2
@writeup "## RMM 2017 P6\n\nLet $ABCD$ be any convex quadrilateral and let $P, Q, R, S$ be points on the segments $AB, BC, CD$, and $DA$, respectively. It is given that the segments $PR$ and $QS$ dissect $ABCD$ into four quadrilaterals, each of which has perpendicular diagonals. Show that the points $P, Q, R, S$ are concyclic.\n"
@title "RMM 2017 P6"
# Independent side construction
# Move X, P, Q, R and the point B. Require positive w, interior cuts and both convex orders. The last side is determined by collinearity before checking the circle.

P = (4, 1)
Q = (-1, 4)
R = (-4, -2)
X = on(segment(P, R), 7/16) [label_angle=220, label_dist=13]
# Start at B and C. Two trial cuts for S measure the remaining collinearity.
B = on(perp(X, line(Q, P)), 0.6849479357733443)
C = intersect(line(B, Q), perp(X, line(Q, R)))

m = dist(P,R)*dist(P,R)
S_1 = homothety(Q, X, -1) [hidden]
a_1 = dist(P, B)*dist(P, B) + dist(P, S_1)*dist(P, S_1) - dist(B, S_1)*dist(B, S_1)
h_1 = dist(R, C)*dist(R, C) + dist(R, S_1)*dist(R, S_1) - dist(C, S_1)*dist(C, S_1)
r_1 = dist(X,P)*dist(X,P)+dist(P,S_1)*dist(P,S_1)-dist(X,S_1)*dist(X,S_1)
t_1 = dist(X,R)*dist(X,R)+dist(R,S_1)*dist(R,S_1)-dist(X,S_1)*dist(X,S_1)
A_1 = translate(divide(S_1,P,a_1/m),P,divide(P,B,r_1/m)) [hidden]
D_1 = translate(divide(S_1,R,h_1/m),R,divide(R,C,t_1/m)) [hidden]
J_1 = rotate(A_1, S_1, 90) [hidden]
f_1 = (dist(S_1, A_1)*dist(S_1, A_1) + dist(S_1, D_1)*dist(S_1, D_1) - dist(J_1, D_1)*dist(J_1, D_1)) / 2

S_2 = homothety(Q, X, -2) [hidden]
a_2 = dist(P, B)*dist(P, B) + dist(P, S_2)*dist(P, S_2) - dist(B, S_2)*dist(B, S_2)
h_2 = dist(R, C)*dist(R, C) + dist(R, S_2)*dist(R, S_2) - dist(C, S_2)*dist(C, S_2)
r_2 = dist(X,P)*dist(X,P)+dist(P,S_2)*dist(P,S_2)-dist(X,S_2)*dist(X,S_2)
t_2 = dist(X,R)*dist(X,R)+dist(R,S_2)*dist(R,S_2)-dist(X,S_2)*dist(X,S_2)
A_2 = translate(divide(S_2,P,a_2/m),P,divide(P,B,r_2/m)) [hidden]
D_2 = translate(divide(S_2,R,h_2/m),R,divide(R,C,t_2/m)) [hidden]
J_2 = rotate(A_2, S_2, 90) [hidden]
f_2 = (dist(S_2, A_2)*dist(S_2, A_2) + dist(S_2, D_2)*dist(S_2, D_2) - dist(J_2, D_2)*dist(J_2, D_2)) / 6

w = 1 - f_1/(f_2-f_1)
S = homothety(Q, X, -w)
A = intersect(line(B, P), perp(X, line(P, S)))
D = intersect(line(C, R), perp(X, line(R, S)))
s_1 = segment(P, R)
s_2 = segment(Q, S)
q = polygon(A, B, C, D)
d_1 = segment(A, X) [color=teal, dash=dashed]
d_2 = segment(B, X) [color=teal, dash=dashed]
d_3 = segment(C, X) [color=teal, dash=dashed]
d_4 = segment(D, X) [color=teal, dash=dashed]
v = polygon(P, Q, R, S) [color=blue, dash=dashed]

claim PQRS cyclic
